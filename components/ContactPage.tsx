
import React, { useState } from 'react';
import { useLang, useConfig } from '../App';

const ContactPage: React.FC = () => {
  const { t, lang } = useLang();
  const { config } = useConfig();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: '', email: '', message: '' });
    // Here you would handle sending the email
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-900 mb-4">{t('contactTitle')}</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{t('contactSubtitle')}</p>
          <div className="w-24 h-1 bg-accent-500 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-fit">
            <h3 className="text-2xl font-bold text-brand-800 mb-8 border-b pb-4">Informations</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-500/10 text-accent-500 rounded-full flex items-center justify-center text-2xl shrink-0">
                  📍
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Adresse</h4>
                  <p className="text-gray-600 leading-relaxed">{config.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-500/10 text-accent-500 rounded-full flex items-center justify-center text-2xl shrink-0">
                  📞
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{t('phoneLabel')}</h4>
                  <p className="text-gray-600 font-mono text-lg">{config.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-500/10 text-accent-500 rounded-full flex items-center justify-center text-2xl shrink-0">
                  ✉️
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600">{config.contact.email}</p>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="mt-8 rounded-xl overflow-hidden h-64 bg-gray-200 relative border border-gray-300 shadow-inner">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3192.128795556276!2d10.2822342!3d36.8590751!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e2b5eaf8f4b8fd%3A0x2ebd5a5fc028ea38!2sDar%20Socrate!5e0!3m2!1sen!2stn!4v1700000000000!5m2!1sen!2stn" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location - Dar Socrate"
               ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
             <h3 className="text-2xl font-bold text-brand-800 mb-8 border-b pb-4">{t('sendMessage')}</h3>
             
             {success ? (
               <div className="bg-green-50 text-green-700 p-6 rounded-xl border border-green-200 text-center animate-fade-in-down">
                 <span className="text-4xl block mb-2">✅</span>
                 <p className="font-bold">{t('formSuccess')}</p>
                 <button onClick={() => setSuccess(false)} className="mt-4 text-sm underline hover:text-green-900">Nouveau message</button>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">{t('nameLabel')}</label>
                   <input 
                     type="text" 
                     required
                     className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition bg-gray-50 focus:bg-white"
                     value={form.name}
                     onChange={e => setForm({...form, name: e.target.value})}
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                   <input 
                     type="email" 
                     required
                     className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition bg-gray-50 focus:bg-white"
                     value={form.email}
                     onChange={e => setForm({...form, email: e.target.value})}
                   />
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">{t('messageLabel')}</label>
                   <textarea 
                     rows={5}
                     required
                     className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition bg-gray-50 focus:bg-white resize-none"
                     value={form.message}
                     onChange={e => setForm({...form, message: e.target.value})}
                   />
                 </div>

                 <button 
                   type="submit" 
                   className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
                 >
                   {t('sendMessage')}
                 </button>
               </form>
             )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
