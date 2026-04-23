
import React, { useState, useRef, useEffect } from 'react';
import { useLang, useVoice } from '../App';
import { streamChatResponse, connectLiveSession, float32ToInt16, analyzeTranscriptForOrder } from '../services/geminiService';
import { ChatMessage, Product } from '../types';
import { AUDIO_SAMPLE_RATE_INPUT, AUDIO_SAMPLE_RATE_OUTPUT } from '../constants';
import { useData } from '../contexts/DataContext';

const calculateRMS = (data: Float32Array) => {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i] * data[i];
  }
  return Math.sqrt(sum / data.length);
};

const VAD_THRESHOLD = 0.015;
const SILENCE_HANGOVER_MS = 800;

const VoiceWidget: React.FC = () => {
    const { t, lang, dir } = useLang();
    const { isOpen, setIsOpen, voiceTriggerCount } = useVoice();
    const { products, placeOrder } = useData();
    const [mode, setMode] = useState<'text' | 'voice'>('text');
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [orderProcessing, setOrderProcessing] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const productsRef = useRef<Product[]>([]);
    useEffect(() => { productsRef.current = products; }, [products]);

    // Voice State
    const [isListening, setIsListening] = useState(false);
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const processorRef = useRef<ScriptProcessorNode | null>(null);
    const liveSessionRef = useRef<Promise<any> | null>(null); 
    
    // Shadow Extraction State
    const transcriptBufferRef = useRef<string>("");
    const lastOrderCheckTimeRef = useRef<number>(0);
    const shadowLockoutUntilRef = useRef<number>(0); // Timestamp for 429 backoff
    
    // Audio Playback State
    const nextStartTimeRef = useRef<number>(0);
    const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
    const vadStateRef = useRef<{ lastSpeechTime: number }>({ lastSpeechTime: 0 });

    const handleOrderProcessing = async (orderArgs: any) => {
        console.log("Processing Order Request:", orderArgs);
        
        // --- STRICT VALIDATION ---
        // Prevent incomplete orders. The AI must collect ALL details.
        // We reject if fields are missing, empty, or look like placeholders.
        const isInvalid = (val: any) => !val || typeof val !== 'string' || val.trim().length < 2 || val.toLowerCase().includes('inconnu');
        
        if (isInvalid(orderArgs.fullName) || isInvalid(orderArgs.phone) || isInvalid(orderArgs.address)) {
            console.warn("Order Rejected: Incomplete details.", orderArgs);
            // We do NOT set an error message here because this might be triggered by the 
            // shadow extractor in the background while the user is still talking.
            // Returning error stops the process silently.
            return { result: "error", message: "Details incomplete. User must provide Name, Phone, and Address." };
        }

        setOrderProcessing("Création de la commande...");
        setErrorMessage(null);
        
        const currentProducts = productsRef.current;
        const normalize = (str: string) => (str || '').toLowerCase().replace(/\+/g, 'plus').replace(/[^a-z0-9\u0600-\u06FF]/g, '');
        const targetName = normalize(orderArgs.productName);

        // Prioritize exact ID match (since LLM is now instructed to return ID)
        let product = currentProducts.find(p => p.id === orderArgs.productName || p.id === targetName);

        // Fallback to name matching if ID not found
        if (!product) {
            product = currentProducts.find(p => 
                normalize(p.title.fr).includes(targetName) ||
                normalize(p.title.ar).includes(targetName) ||
                targetName.includes(normalize(p.title.fr))
            );
        }

        // Deep fallback for Arabic transliteration (approximate matching)
        if (!product) {
            if (targetName.includes('relax')) product = currentProducts.find(p => normalize(p.title.fr).includes('relax'));
            else if (targetName.includes('medico')) product = currentProducts.find(p => normalize(p.title.fr).includes('medico'));
            else if (targetName.includes('soft')) product = currentProducts.find(p => normalize(p.title.fr).includes('soft'));
            else if (targetName.includes('venise')) product = currentProducts.find(p => normalize(p.title.fr).includes('venise'));
            else if (targetName.includes('tendresse')) product = currentProducts.find(p => normalize(p.title.fr).includes('tendresse'));
        }

        let calculatedPrice = 0;
        let finalProductId = 'unknown';
        let unitPrice = 0;
        const quantity = Number(orderArgs.quantity) || 1; 

        if (product) {
            finalProductId = product.id;
            const cleanSize = (orderArgs.size || '').replace(/\s/g, '');
            let sizePrice = product.sizePrices[orderArgs.size];
            if (sizePrice === undefined) {
                const matchingSizeKey = Object.keys(product.sizePrices).find(k => k.replace(/\s/g, '') === cleanSize);
                if (matchingSizeKey) {
                    sizePrice = product.sizePrices[matchingSizeKey];
                }
            }
            unitPrice = sizePrice !== undefined ? sizePrice : product.price;
            calculatedPrice = unitPrice * quantity;
        } else {
            console.warn("Product not found via matching. Args:", orderArgs);
            finalProductId = orderArgs.productName || 'unknown-product';
        }

        const newOrder = {
            id: `ORD-${Date.now()}`,
            fullName: orderArgs.fullName, // Strict: No fallback
            address: orderArgs.address,   // Strict: No fallback
            phone: orderArgs.phone,       // Strict: No fallback
            productId: finalProductId,
            size: orderArgs.size || 'Standard',
            quantity: quantity,
            totalPrice: calculatedPrice > 0 ? calculatedPrice : 0,
            status: 'pending' as const,
            createdAt: Date.now()
        };
        
        try {
            await placeOrder(newOrder);
            setOrderProcessing("Commande validée ! ✅");
            setTimeout(() => setOrderProcessing(null), 3000);
            // Clear transcript buffer after successful order to prevent double submission
            transcriptBufferRef.current = "";
            return { result: "success", orderId: newOrder.id };
        } catch (err) {
            console.error("DB Save failed:", err);
            setOrderProcessing(null);
            setErrorMessage("Erreur: Impossible de sauvegarder la commande (Serveur inaccessible).");
            return { result: "error" };
        }
    };

    useEffect(() => {
        if (voiceTriggerCount > 0 && isOpen) {
            setMode('voice');
            setTimeout(() => {
                if (!isListening) {
                    startVoiceSession();
                }
            }, 200);
        }
    }, [voiceTriggerCount]);

    const handleSendText = async () => {
        if (!input.trim()) return;
        const userMsg = input;
        setInput('');
        setErrorMessage(null);
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setMessages(prev => [...prev, { role: 'model', text: '' }]);
        setIsLoading(true);

        try {
            let fullText = "";
            await streamChatResponse(
                messages, 
                userMsg, 
                products, 
                (chunk) => {
                    fullText += chunk;
                    setMessages(prev => {
                        const newMsgs = [...prev];
                        const lastMsg = newMsgs[newMsgs.length - 1];
                        if (lastMsg.role === 'model') lastMsg.text = fullText;
                        return newMsgs;
                    });
                },
                async (toolCall) => {
                    if (toolCall.name === 'placeOrder') {
                        const res = await handleOrderProcessing(toolCall.args);
                        if (res.result === "success") {
                            setMessages(prev => [...prev, { role: 'model', text: "\n✅ [Système] Votre commande a été enregistrée avec succès." }]);
                        } else {
                            // If order failed validation in Text Mode, we should let the user know
                            setMessages(prev => [...prev, { role: 'model', text: "\n⚠️ [Système] Informations manquantes (Nom, Tél ou Adresse). Veuillez compléter." }]);
                        }
                    }
                }
            );
        } catch (e) {
            console.error(e);
            setErrorMessage("Erreur de connexion. Veuillez réessayer.");
        } finally {
            setIsLoading(false);
        }
    };

    const stopAudio = () => {
        if (processorRef.current) {
            processorRef.current.disconnect();
            processorRef.current = null;
        }
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (inputAudioContextRef.current) {
            if(inputAudioContextRef.current.state !== 'closed') inputAudioContextRef.current.close();
            inputAudioContextRef.current = null;
        }
        if (outputAudioContextRef.current) {
            if(outputAudioContextRef.current.state !== 'closed') outputAudioContextRef.current.close();
            outputAudioContextRef.current = null;
        }
        sourcesRef.current.forEach(source => { try { source.stop(); } catch(e) {} });
        sourcesRef.current.clear();
        nextStartTimeRef.current = 0;
        setIsListening(false);
        liveSessionRef.current = null;
        setOrderProcessing(null);
        transcriptBufferRef.current = "";
    };

    const startVoiceSession = async () => {
        try {
            if (isListening) return;
            setErrorMessage(null);
            setIsListening(true);
            transcriptBufferRef.current = "";
            shadowLockoutUntilRef.current = 0; // Reset lockout on new session
            
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            const inputCtx = new AudioContext({ sampleRate: AUDIO_SAMPLE_RATE_INPUT });
            inputAudioContextRef.current = inputCtx;
            const actualInputSampleRate = inputCtx.sampleRate;
            const outputCtx = new AudioContext({ sampleRate: AUDIO_SAMPLE_RATE_OUTPUT });
            outputAudioContextRef.current = outputCtx;
            nextStartTimeRef.current = 0;

            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            streamRef.current = stream;

            const sessionPromise = connectLiveSession(
                async (pcmData: ArrayBuffer) => {
                    if (!outputAudioContextRef.current) return;
                    const ctx = outputAudioContextRef.current;
                    const audioData = new Int16Array(pcmData);
                    const buffer = ctx.createBuffer(1, audioData.length, AUDIO_SAMPLE_RATE_OUTPUT);
                    const channelData = buffer.getChannelData(0);
                    for(let i=0; i<audioData.length; i++) channelData[i] = audioData[i] / 32768.0;
                    
                    const source = ctx.createBufferSource();
                    source.buffer = buffer;
                    source.connect(ctx.destination);
                    const currentTime = ctx.currentTime;
                    if (nextStartTimeRef.current < currentTime) nextStartTimeRef.current = currentTime;
                    source.start(nextStartTimeRef.current);
                    nextStartTimeRef.current += buffer.duration;
                    sourcesRef.current.add(source);
                    source.onended = () => { sourcesRef.current.delete(source); };
                },
                () => {
                    stopAudio();
                    if (isListening) setErrorMessage(prev => prev || "Session terminée."); 
                },
                (msg: string) => setErrorMessage(msg),
                actualInputSampleRate,
                productsRef.current,
                handleOrderProcessing,
                () => {
                    console.log("Interruption: Stopping audio playback.");
                    sourcesRef.current.forEach(source => { try { source.stop(); } catch(e) {} });
                    sourcesRef.current.clear();
                    if (outputAudioContextRef.current) nextStartTimeRef.current = outputAudioContextRef.current.currentTime;
                },
                // On Input Transcription (Shadow Logic)
                async (text) => {
                    if (!text.trim()) return;
                    transcriptBufferRef.current += " User: " + text;
                    
                    const now = Date.now();
                    
                    // Check Lockout (Cool-down from 429)
                    if (shadowLockoutUntilRef.current > now) {
                        return; 
                    }

                    // SMART TRIGGER: Only analyze if user says confirmation words or sufficient time has passed
                    // This reduces API calls to prevent Quota Exhaustion
                    const lowText = text.toLowerCase();
                    const confirmationKeywords = ['ey', 'oui', 'ok', 'd\'accord', 'behi', 'mriguel', 'c\'est bon', 'confirm', 'sahit', 'merci', 'y3aychek'];
                    const hasKeyword = confirmationKeywords.some(k => lowText.includes(k));
                    
                    const timeSinceLast = now - lastOrderCheckTimeRef.current;
                    
                    // Trigger if: (Keyword detected AND >5s since last) OR (>15s since last fallback)
                    if ((hasKeyword && timeSinceLast > 5000) || timeSinceLast > 15000) {
                        lastOrderCheckTimeRef.current = now;
                        console.log("Analyzing transcript for order (Smart Trigger)...");
                        
                        try {
                            const orderArgs = await analyzeTranscriptForOrder(transcriptBufferRef.current, productsRef.current);
                            if (orderArgs) {
                                console.log("Shadow order detected!", orderArgs);
                                const res = await handleOrderProcessing(orderArgs);
                                if (res.result === "success") {
                                     // Reset buffer to avoid reprocessing
                                     transcriptBufferRef.current = ""; 
                                }
                            }
                        } catch (err: any) {
                            if (err.message?.includes('429') || err.status === 'RESOURCE_EXHAUSTED' || err.code === 429) {
                                console.warn("Shadow Extractor 429 hit. Backing off for 60s.");
                                shadowLockoutUntilRef.current = now + 60000; 
                            }
                        }
                    }
                },
                // On Output Transcription (Agent Speech) <--- Capture Agent speech
                (text) => {
                    if (!text.trim()) return;
                    transcriptBufferRef.current += " Agent: " + text;
                }
            );
            
            liveSessionRef.current = sessionPromise;

            sessionPromise.then(async (session) => {
                setTimeout(() => {
                    try {
                        console.log("Triggering initial Greeting with sendRealtimeInput...");
                        session.sendRealtimeInput({ text: "Bonjour" });
                    } catch(e) {
                        console.error("Error sending initial greeting:", e);
                    }
                }, 500); 

                setTimeout(() => {
                    if (!inputAudioContextRef.current || !streamRef.current) return;
                    const source = inputCtx.createMediaStreamSource(stream);
                    const processor = inputCtx.createScriptProcessor(2048, 1, 1);
                    processorRef.current = processor;
                    vadStateRef.current = { lastSpeechTime: 0 };

                    processor.onaudioprocess = (e) => {
                        if (!inputAudioContextRef.current) return;
                        const inputData = e.inputBuffer.getChannelData(0);
                        const rms = calculateRMS(inputData);
                        const now = Date.now();
                        if (rms > VAD_THRESHOLD) vadStateRef.current.lastSpeechTime = now;
                        const isSpeaking = (now - vadStateRef.current.lastSpeechTime) < SILENCE_HANGOVER_MS;

                        if (isSpeaking) {
                            const pcm16 = float32ToInt16(inputData);
                            let binary = '';
                            const len = pcm16.byteLength;
                            const bytes = new Uint8Array(pcm16.buffer);
                            for (let i = 0; i < len; i++) binary += String.fromCharCode(bytes[i]);
                            session.sendRealtimeInput({
                                audio: { mimeType: 'audio/pcm;rate=16000', data: btoa(binary) }
                            });
                        }
                    };
                    source.connect(processor);
                    processor.connect(inputCtx.destination);
                }, 50);
            }).catch(err => {
                console.error("Failed to connect to Live API:", err);
                setErrorMessage("Impossible de se connecter au service vocal.");
                stopAudio();
            });

        } catch (err: any) {
            console.error("Microphone error:", err);
            setErrorMessage("Erreur d'accès au microphone.");
        }
    };

    const toggleVoice = () => isListening ? stopAudio() : startVoiceSession();
    
    useEffect(() => { return () => stopAudio(); }, []);
    useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isOpen, errorMessage]);
    const chatEndRef = useRef<HTMLDivElement>(null);

    return (
        <>
        <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`fixed bottom-6 ${dir === 'rtl' ? 'left-6' : 'right-6'} z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 ${isOpen ? 'bg-gray-800 rotate-45' : 'bg-brand-600 animate-bounce'}`}
        >
            {isOpen ? <span className="text-white text-2xl">+</span> : <span className="text-white text-2xl">💬</span>}
        </button>

        {isOpen && (
            <div className={`fixed bottom-24 ${dir === 'rtl' ? 'left-6' : 'right-6'} z-40 w-[90vw] md:w-96 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100 ring-1 ring-black/5 h-[500px]`}>
            <div className="bg-brand-600 p-4 text-white flex justify-between items-center">
                <h3 className="font-bold">{t('voiceWidgetTitle')}</h3>
                <div className="flex gap-2">
                    <button onClick={() => { if(isListening) stopAudio(); setMode('text'); }} className={`p-1 rounded ${mode === 'text' ? 'bg-white/20' : ''}`} title="Text Mode">⌨️</button>
                    <button onClick={() => { setMode('voice'); if (!isListening) startVoiceSession(); }} className={`p-1 rounded ${mode === 'voice' ? 'bg-white/20' : ''}`} title="Voice Mode">🎙️</button>
                </div>
            </div>
            <div className="flex-1 bg-gray-50 p-4 overflow-y-auto custom-scrollbar relative">
                {mode === 'text' ? (
                    <>
                        {messages.length === 0 && (
                            <div className="text-center text-gray-500 mt-10 text-sm p-4 bg-gray-100 rounded-lg mx-4">
                                <p className="font-bold text-brand-700 mb-1">Emna (Super Siesta)</p>
                                <p>3aslema mar7bebik Ena Emna min Super Siesta Kifech Najem n3awnek ?</p>
                            </div>
                        )}
                        {messages.map((m, i) => (
                            <div key={i} className={`mb-3 flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                                    m.role === 'user' ? 'bg-brand-600 text-white rounded-br-none' : 'bg-white text-gray-800 shadow-sm rounded-bl-none border border-gray-100'
                                }`}>{m.text}</div>
                            </div>
                        ))}
                        {isLoading && messages[messages.length - 1]?.role !== 'model' && (
                            <div className="flex justify-start mb-3"><div className="bg-white px-4 py-2 rounded-2xl rounded-bl-none shadow-sm flex gap-1 items-center"><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div></div></div>
                        )}
                        {errorMessage && <div className="mt-2 p-2 bg-red-100 text-red-700 text-xs rounded text-center">{errorMessage}</div>}
                        <div ref={chatEndRef} />
                    </>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                        <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${isListening ? 'bg-red-50 ring-4 ring-red-100' : 'bg-gray-100'}`}>
                            <div className={`w-24 h-24 rounded-full bg-brand-500 flex items-center justify-center transition-all duration-300 ${isListening ? 'animate-pulse scale-110' : ''}`}>
                                <span className="text-4xl">🎙️</span>
                            </div>
                        </div>
                        <p className="mt-8 font-bold text-gray-700">{isListening ? t('voiceSpeaking') : "Appuyez pour parler"}</p>
                        {orderProcessing && <div className="mt-4 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-bold animate-pulse shadow-sm border border-green-200">{orderProcessing}</div>}
                        {errorMessage && <div className="mt-4 p-3 bg-red-100 border border-red-200 text-red-700 text-xs rounded-lg max-w-[90%] mx-auto shadow-sm"><span className="font-bold block mb-1">Erreur :</span>{errorMessage}</div>}
                        <p className="text-xs text-gray-400 mt-2 max-w-xs">Powered by Gemini Live (Emna - Tunisian AI)</p>
                        <button onClick={toggleVoice} className={`mt-6 px-6 py-2 rounded-full font-bold text-white transition-colors ${isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-brand-600 hover:bg-brand-700'}`}>{isListening ? "Arrêter" : "Démarrer la conversation"}</button>
                    </div>
                )}
            </div>
            {mode === 'text' && (
                <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
                    <button onClick={() => { setMode('voice'); if (!isListening) startVoiceSession(); }} className="text-gray-400 hover:text-brand-600 p-2 transition flex items-center justify-center" title="Voice Mode"><span className="text-xl">🎙️</span></button>
                    <input type="text" className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition" placeholder={t('chatPlaceholder')} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendText()} disabled={isLoading}/>
                    <button onClick={handleSendText} disabled={!input.trim() || isLoading} className="bg-brand-600 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition">➤</button>
                </div>
            )}
            </div>
        )}
        </>
    );
};

export default VoiceWidget;
