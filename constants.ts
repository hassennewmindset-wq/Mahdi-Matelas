
import { Product, Order, SiteConfig } from './types';

export const TRANSLATIONS = {
  fr: {
    home: "Accueil",
    shop: "Boutique",
    contact: "Contact",
    links: "Liens Utiles",
    privacyPolicy: "Politique de Confidentialité",
    termsConditions: "Conditions Générales",
    heroCTA: "Découvrir la Collection",
    heroVoiceBtn: "Parler à Emna (IA)",
    whyChooseUs: "Pourquoi Super Siesta ?",
    feature1Title: "Livraison Gratuite",
    feature1Desc: "Sur tout le territoire tunisien",
    feature2Title: "Garantie Longue Durée",
    feature2Desc: "Jusqu'à 10 ans de tranquillité",
    feature3Title: "Paiement à la Livraison",
    feature3Desc: "Payez à la réception de votre matelas",
    catPillowTop: "Pillow Top",
    catErgonomique: "Ergonomique",
    catOrthoMedical: "Ortho Médical",
    catOrthopedique: "Orthopédique",
    filterAll: "Tout",
    viewDetails: "Voir Détails",
    currency: "DT",
    loading: "Chargement...",
    featuresTitle: "Caractéristiques",
    orderTitle: "Commander Maintenant",
    successOrder: "Commande reçue avec succès !",
    size: "Dimension",
    quantity: "Quantité",
    total: "Total",
    nameLabel: "Nom et Prénom",
    phoneLabel: "Téléphone",
    addressLabel: "Adresse Complète",
    buyNow: "Commander",
    contactTitle: "Contactez-nous",
    contactSubtitle: "Une question ? Besoin d'un conseil ? Nous sommes là pour vous aider.",
    sendMessage: "Envoyer un message",
    formSuccess: "Message envoyé avec succès !",
    messageLabel: "Message",
    adminLogin: "Connexion Admin",
    admin: "Administration",
    tabOrders: "Commandes",
    tabProducts: "Produits",
    tabContent: "Contenu",
    manageOrders: "Gestion des Commandes",
    statusPending: "En attente",
    statusConfirmed: "Confirmée",
    statusDelivered: "Livrée",
    statusCancelled: "Annulée",
    manageProducts: "Gestion des Produits",
    addProduct: "Ajouter Produit",
    manageContent: "Gestion du Contenu",
    voiceWidgetTitle: "Assistant Vocal (Emna)",
    voiceSpeaking: "Je vous écoute...",
    chatPlaceholder: "Écrivez votre message..."
  },
  ar: {
    home: "الرئيسية",
    shop: "المتجر",
    contact: "اتصل بنا",
    links: "روابط مفيدة",
    privacyPolicy: "سياسة الخصوصية",
    termsConditions: "الشروط والأحكام",
    heroCTA: "اكتشف المجموعة",
    heroVoiceBtn: "تحدث مع آمنة (ذكاء اصطناعي)",
    whyChooseUs: "لماذا سوبر سيستا؟",
    feature1Title: "توصيل مجاني",
    feature1Desc: "في كامل تراب الجمهورية",
    feature2Title: "ضمان طويل المدى",
    feature2Desc: "تصل إلى 10 سنوات من راحة البال",
    feature3Title: "الدفع عند الاستلام",
    feature3Desc: "ادفع عند استلام المرتبة",
    catPillowTop: "بيلو توب",
    catErgonomique: "مريحة (Ergonomique)",
    catOrthoMedical: "طبية (Ortho Médical)",
    catOrthopedique: "لتقويم العظام (Orthopédique)",
    filterAll: "الكل",
    viewDetails: "التفاصيل",
    currency: "د.ت",
    loading: "جاري التحميل...",
    featuresTitle: "المميزات",
    orderTitle: "اطلب الآن",
    successOrder: "تم استلام الطلب بنجاح!",
    size: "القياس",
    quantity: "الكمية",
    total: "المجموع",
    nameLabel: "الاسم واللقب",
    phoneLabel: "الهاتف",
    addressLabel: "العنوان الكامل",
    buyNow: "اطلب الآن",
    contactTitle: "اتصل بنا",
    contactSubtitle: "لديك سؤال؟ تحتاج إلى نصيحة؟ نحن هنا لمساعدتك.",
    sendMessage: "أرسل رسالة",
    formSuccess: "تم إرسال الرسالة بنجاح!",
    messageLabel: "الرسالة",
    adminLogin: "دخول المسؤول",
    admin: "الإدارة",
    tabOrders: "الطلبات",
    tabProducts: "المنتجات",
    tabContent: "المحتوى",
    manageOrders: "إدارة الطلبات",
    statusPending: "قيد الانتظار",
    statusConfirmed: "مؤكدة",
    statusDelivered: "تم التوصيل",
    statusCancelled: "ملغاة",
    manageProducts: "إدارة المنتجات",
    addProduct: "إضافة منتج",
    manageContent: "إدارة المحتوى",
    voiceWidgetTitle: "المساعد الصوتي (آمنة)",
    voiceSpeaking: "أنا أستمع إليك...",
    chatPlaceholder: "اكتب رسالتك..."
  }
};

// Default configuration with editable fields
export const DEFAULT_SITE_CONFIG: SiteConfig = {
  hero: {
    collectionYear: "2026",
    title: {
      fr: "L'Excellence du Sommeil",
      ar: "امتياز النوم"
    },
    subtitle: {
      fr: "Découvrez nos gammes exclusives SOFT+, VENISE, MEDICO, RELAX et TENDRESSE.",
      ar: "اكتشف مجموعاتنا الحصرية SOFT+، VENISE، MEDICO، RELAX و TENDRESSE."
    },
    imageUrl: "https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  contact: {
    phone: "(+216) 28 400 102",
    email: "contact@supersiesta.tn",
    address: "Tunis , Ain Zaghouan nord a coté l'ecole primaire mongi slim et derrière l'usine Nestlé (grain d'or) Tunis, Tunisia"
  },
  footer: {
    description: {
      fr: "Votre partenaire pour un sommeil réparateur. Qualité premium, fabriquée avec amour en Tunisie.",
      ar: "شريكك لنوم مريح. جودة ممتازة، مصنوعة بكل حب في تونس."
    }
  },
  pages: {
    privacyPolicy: {
      fr: `
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">1. Collecte de l'information</h2>
            <p>Nous recueillons des informations lorsque vous passez une commande ou remplissez un formulaire sur notre site. Les informations recueillies incluent votre nom, votre adresse e-mail, votre numéro de téléphone et votre adresse de livraison.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">2. Utilisation des informations</h2>
            <p>Toutes les informations que nous recueillons auprès de vous peuvent être utilisées pour :</p>
            <ul class="list-disc list-inside ml-4 mt-2">
                <li>Personnaliser votre expérience et répondre à vos besoins individuels</li>
                <li>Améliorer notre site Web</li>
                <li>Améliorer le service client et vos besoins de prise en charge</li>
                <li>Vous contacter par e-mail ou téléphone pour le suivi de votre commande</li>
            </ul>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">3. Confidentialité du commerce en ligne</h2>
            <p>Nous sommes les seuls propriétaires des informations recueillies sur ce site. Vos informations personnelles ne seront pas vendues, échangées, transférées, ou données à une autre société pour n'importe quelle raison, sans votre consentement, en dehors de ce qui est nécessaire pour répondre à une demande et / ou une transaction, comme par exemple pour expédier une commande.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">4. Consentement</h2>
            <p>En utilisant notre site, vous consentez à notre politique de confidentialité.</p>
        </section>
      `,
      ar: `
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">1. جمع المعلومات</h2>
            <p>نقوم بجمع المعلومات عندما تقوم بطلب طلبية أو ملء نموذج على موقعنا. تشمل المعلومات التي نجمعها اسمك، عنوان بريدك الإلكتروني، رقم هاتفك وعنوان التوصيل.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">2. استخدام المعلومات</h2>
            <p>أي من المعلومات التي نجمعها منك قد تستخدم في أحد الأمور التالية:</p>
            <ul class="list-disc list-inside ml-4 mt-2">
                <li>تخصيص تجربتك والاستجابة لاحتياجاتك الفردية</li>
                <li>تحسين موقعنا على الويب</li>
                <li>تحسين خدمة العملاء واحتياجات الدعم الخاصة بك</li>
                <li>الاتصال بك عبر البريد الإلكتروني أو الهاتف لمتابعة طلبيتك</li>
            </ul>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">3. سرية التجارة الإلكترونية</h2>
            <p>نحن المالك الوحيد للمعلومات التي تم جمعها على هذا الموقع. لن يتم بيع معلوماتك الشخصية أو تبادلها أو نقلها أو إعطاؤها لأي شركة أخرى لأي سبب من الأسباب، دون موافقتك، بخلاف ما هو ضروري لتلبية طلب و / أو معاملة، مثل شحن طلبية.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">4. الموافقة</h2>
            <p>باستخدام موقعنا، فإنك توافق على سياسة الخصوصية الخاصة بنا.</p>
        </section>
      `
    },
    termsConditions: {
      fr: `
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">1. Commandes</h2>
            <p>Toute commande passée sur le site Super Siesta implique l'acceptation intégrale et sans réserve des présentes conditions générales de vente. Les commandes peuvent être passées en ligne ou par téléphone.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">2. Prix et Paiement</h2>
            <p>Les prix de nos produits sont indiqués en Dinars Tunisiens (TND) toutes taxes comprises. Le paiement s'effectue généralement à la livraison en espèces ou par chèque certifié, sauf accord contraire.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">3. Livraison</h2>
            <p>La livraison est gratuite sur tout le territoire tunisien. Les délais de livraison sont donnés à titre indicatif et peuvent varier en fonction de la disponibilité des produits et de la destination.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">4. Garantie</h2>
            <p>Nos matelas bénéficient d'une garantie allant de 5 à 11 ans selon le modèle, couvrant tout défaut de fabrication ou d'affaissement anormal, dans des conditions normales d'utilisation.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">5. Retour et Échange</h2>
            <p>En cas de défaut visible à la livraison, le client doit refuser le produit. Tout retour ou échange doit être signalé dans les 48 heures suivant la réception. Le produit doit être dans son emballage d'origine.</p>
        </section>
      `,
      ar: `
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">1. الطلبات</h2>
            <p>أي طلب يتم تقديمه على موقع سوبر سيستا يعني القبول الكامل وغير المشروط لشروط البيع العامة هذه. يمكن تقديم الطلبات عبر الإنترنت أو عبر الهاتف.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">2. السعر والدفع</h2>
            <p>أسعار منتجاتنا مبينة بالدينار التونسي (TND) شاملة لجميع الضرائب. يتم الدفع عادة عند الاستلام نقداً أو بشيك مصدق، ما لم يتم الاتفاق على خلاف ذلك.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">3. التوصيل</h2>
            <p>التوصيل مجاني في جميع أنحاء التراب التونسي. يتم إعطاء مواعيد التسليم كدليل وقد تختلف حسب توفر المنتجات والوجهة.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">4. الضمان</h2>
            <p>تتمتع مراتبنا بضمان يتراوح من 5 إلى 11 سنة حسب الموديل، يغطي أي عيب في التصنيع أو ترهل غير طبيعي، في ظل ظروف الاستخدام العادية.</p>
        </section>
        <section class="mb-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-3">5. الإرجاع والاستبدال</h2>
            <p>في حالة وجود عيب مرئي عند التسليم، يجب على العميل رفض المنتج. يجب الإبلاغ عن أي إرجاع أو استبدال في غضون 48 ساعة من الاستلام. يجب أن يكون المنتج في عبوته الأصلية.</p>
        </section>
      `
    }
  },
  logoUrl: "https://i.ibb.co/rKfBR67Z/super-siesta-logo.png"
};

// Updated Product Data based on PDF Price List with RESTORED DETAILED DESCRIPTIONS
export const MOCK_PRODUCTS: Product[] = [
  // --- ORTHOPEDIQUE (SOFT+, VENISE+) ---
  {
    id: 'soft-plus',
    category: 'orthopedique',
    title: {
      fr: "Matelas SOFT+ (7 Étoiles)",
      ar: "مرتبة سوفت بلس (7 نجوم)"
    },
    description: {
      fr: "Le modèle standard orthopédique 7 étoiles pour un soutien ferme et durable. Technologie à ressorts biconiques traités contre l'affaissement. Tissu coton hygiénique.",
      ar: "النموذج الطبي القياسي 7 نجوم لدعم قوي ودائم. تقنية النوابض المزدوجة المعالجة ضد الترهل. قماش قطني صحي."
    },
    price: 440, // Base 190x160
    sizePrices: {
      '120x60': 190,
      '190x80': 250,
      '190x90': 280,
      '190x140': 390,
      '190x160': 440,
      '200x160': 500,
      '200x180': 600,
      '190x100': 420,
      '190x110': 460,
      '200x90': 390,
      '200x100': 440,
      '200x120': 520,
      '190x150': 520
    },
    imageUrl: "https://images.unsplash.com/photo-1505693416388-b0346d09e432?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
      fr: ["Hauteur 25 cm", "Ressorts Biconiques", "Garantie 10 ans"],
      ar: ["الارتفاع 25 سم", "نوابض بونيل", "ضمان 10 سنوات"]
    }
  },
  {
    id: 'venise-plus',
    category: 'orthopedique',
    title: {
      fr: "Matelas VENISE+ (9 Étoiles)",
      ar: "مرتبة فينيس بلس (9 نجوم)"
    },
    description: {
      fr: "Matelas orthopédique robuste 9 étoiles offrant un excellent rapport qualité/prix. Renforts latéraux et mousse haute densité pour une longévité accrue.",
      ar: "مرتبة طبية قوية 9 نجوم توفر قيمة ممتازة مقابل السعر. دعامات جانبية وإسفنج عالي الكثافة لطول العمر."
    },
    price: 520, // Base 190x160
    sizePrices: {
      '120x60': 230,
      '190x80': 300,
      '190x90': 330,
      '190x140': 460,
      '190x160': 520,
      '200x160': 590,
      '200x180': 700,
      '190x100': 470,
      '190x110': 510,
      '200x90': 470,
      '200x100': 510,
      '200x120': 610,
      '190x150': 610
    },
    imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
       fr: ["Hauteur 25 cm", "Mousse HD 7cm", "Tissu Jacquard"],
       ar: ["الارتفاع 25 سم", "إسفنج 7 سم", "قماش جاكار"]
    }
  },

  // --- PILLOW TOP (VENISE+, MEDICO+, RELAX+, TENDRESSE+) ---
  {
    id: 'venise-plus-pt',
    category: 'pillow_top',
    title: {
      fr: "Matelas VENISE+ Pillow Top",
      ar: "مرتبة فينيس بلس بيلو توب"
    },
    description: {
      fr: "L'entrée de gamme Pillow Top offrant le confort de la mémoire de forme sur une base orthopédique solide. Équilibre parfait entre fermeté et accueil moelleux.",
      ar: "بداية مجموعة بيلو توب توفر راحة رغوة الذاكرة على قاعدة طبية صلبة. توازن مثالي بين الصلابة والاستقبال الناعم."
    },
    price: 960, // Base 190x160
    sizePrices: {
      '120x60': 430,
      '190x80': 600,
      '190x90': 630,
      '190x140': 900,
      '190x160': 960,
      '200x160': 1000,
      '200x180': 1350,
      '190x100': 870,
      '190x110': 910,
      '200x90': 870,
      '200x100': 910,
      '200x120': 1060,
      '190x150': 1060
    },
    imageUrl: "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
      fr: ["Mémoire 7cm", "Hauteur 30 cm", "Garantie 5 ans"],
      ar: ["ذاكرة 7 سم", "الارتفاع 30 سم", "ضمان 5 سنوات"]
    }
  },
  
  // --- ORTHO-MEDICAL (MEDICO+) ---
  {
    id: 'medico-plus',
    category: 'ortho_medical',
    title: {
      fr: "Matelas MEDICO+ (13 Étoiles)",
      ar: "مرتبة ميديكو بلس (13 نجمة)"
    },
    description: {
      fr: "Spécialement conçu pour le dos, le Medico+ (13 étoiles) offre une surface ferme qui aligne la colonne vertébrale. Recommandé par les spécialistes.",
      ar: "صممت خصيصاً للظهر، توفر ميديكو بلس (13 نجمة) سطحاً صلباً يحاذي العمود الفقري. ينصح بها الأخصائيون."
    },
    price: 800, // Base 190x160
    sizePrices: {
      '120x60': 330,
      '190x80': 420,
      '190x90': 470,
      '190x140': 690,
      '190x160': 800,
      '200x160': 880,
      '200x180': 1050,
      '190x100': 650,
      '190x110': 750,
      '200x90': 650,
      '200x100': 720,
      '200x120': 850,
      '190x150': 880
    },
    imageUrl: "https://images.unsplash.com/photo-1512918760513-95f19297d7c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
      fr: ["Soutien Dos 110Kg", "Hauteur 26 cm", "Surface Ferme"],
      ar: ["دعم الظهر 110 كغ", "الارتفاع 26 سم", "سطح صلب"]
    }
  },
  {
    id: 'medico-plus-pt',
    category: 'pillow_top',
    title: {
      fr: "Matelas MEDICO+ Pillow Top",
      ar: "مرتبة ميديكو بلس بيلو توب"
    },
    description: {
      fr: "L'alliance du confort médical et de l'accueil souple. Le surmatelas intégré soulage les points de pression tout en maintenant le dos droit.",
      ar: "تحالف الراحة الطبية والاستقبال الناعم. الطبقة العلوية المدمجة تخفف نقاط الضغط مع الحفاظ على استقامة الظهر."
    },
    price: 1270, // Base 190x160
    sizePrices: {
      '120x60': 530,
      '190x80': 720,
      '190x90': 770,
      '190x140': 1140,
      '190x160': 1270,
      '200x160': 1430,
      '200x180': 1750,
      '190x100': 1050,
      '190x110': 1150,
      '200x90': 1050,
      '200x100': 1120,
      '200x120': 1300,
      '190x150': 1400
    },
    imageUrl: "https://images.unsplash.com/photo-1618377383827-c100222a76f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
      fr: ["Mémoire 8cm", "Hauteur 32 cm", "Garantie 9 ans"],
      ar: ["ذاكرة 8 سم", "الارتفاع 32 سم", "ضمان 9 سنوات"]
    }
  },

  // --- ERGONOMIQUE (RELAX+, TENDRESSE) ---
  {
    id: 'relax-plus',
    category: 'ergonomique',
    title: {
      fr: "Matelas RELAX+ (13 Étoiles)",
      ar: "مرتبة ريلاكس بلس (13 نجمة)"
    },
    description: {
      fr: "Matelas ergonomique 13 étoiles à ressorts ensachés s'adaptant à la morphologie du dormeur. Indépendance de couchage garantie.",
      ar: "مرتبة مريحة 13 نجمة بنوابض مغلفة تتكيف مع شكل جسم النائم. ضمان استقلالية النوم."
    },
    price: 960, // Base 190x160
    sizePrices: {
      '120x60': 400,
      '190x80': 510,
      '190x90': 570,
      '190x140': 830,
      '190x160': 960,
      '200x160': 1100,
      '200x180': 1300,
      '190x100': 820,
      '190x110': 900,
      '200x90': 750,
      '200x100': 830,
      '200x120': 1040,
      '190x150': 1060
    },
    imageUrl: "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
      fr: ["Ressorts Ensachés", "Hauteur 27 cm", "Soutien 130Kg"],
      ar: ["نوابض مغلفة", "الارتفاع 27 سم", "دعم 130 كغ"]
    }
  },
  {
    id: 'relax-plus-pt',
    category: 'pillow_top',
    title: {
      fr: "Matelas RELAX+ Pillow Top",
      ar: "مرتبة ريلاكس بلس بيلو توب"
    },
    description: {
      fr: "Matelas ergonomique haut de gamme offrant une excellente indépendance de couchage. Le Pillow Top ajoute une couche de luxe et de douceur.",
      ar: "مرتبة مريحة راقية توفر استقلالية نوم ممتازة. يضيف بيلو توب طبقة من الفخامة والنعومة."
    },
    price: 1500, // Base 190x160
    sizePrices: {
      '120x60': 600,
      '190x80': 850,
      '190x90': 920,
      '190x140': 1350,
      '190x160': 1500,
      '200x160': 1670,
      '200x180': 1970,
      '190x100': 1220,
      '190x110': 1300,
      '200x90': 1150,
      '200x100': 1230,
      '200x120': 1500,
      '190x150': 1500
    },
    imageUrl: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
      fr: ["Ressorts Ensachés", "Hauteur 33 cm", "100% Coton"],
      ar: ["نوابض مغلفة", "الارتفاع 33 سم", "قطن 100%"]
    }
  },
  {
    id: 'tendresse',
    category: 'ergonomique',
    title: {
      fr: "Matelas TENDRESSE (15 Étoiles)",
      ar: "مرتبة تندرس (15 نجمة)"
    },
    description: {
      fr: "Modèle Très Haut de Gamme (15 étoiles) à ressorts ensachés. Finitions de luxe, aération optimale et support point par point.",
      ar: "نموذج راقٍ جداً (15 نجمة) بنوابض مغلفة. تشطيبات فاخرة، تهوية مثالية ودعم نقطة بنقطة."
    },
    price: 1330, // Base 190x160
    sizePrices: {
      '120x60': 550,
      '190x80': 700,
      '190x90': 770,
      '190x140': 1150,
      '190x160': 1330,
      '200x160': 1470,
      '200x180': 1750,
      '190x100': 1130,
      '190x110': 1250,
      '200x90': 1030,
      '200x100': 1150,
      '200x120': 1430,
      '190x150': 1450
    },
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
      fr: ["Ressorts Ensachés", "Hauteur ~30 cm", "Indépendance Totale"],
      ar: ["نوابض مغلفة", "الارتفاع ~30 سم", "استقلالية تامة"]
    }
  },
  {
    id: 'tendresse-pt',
    category: 'pillow_top',
    title: {
      fr: "Matelas TENDRESSE Pillow Top",
      ar: "مرتبة تندرس بيلو توب"
    },
    description: {
      fr: "Le summum du confort Super Siesta. Combine la technologie des ressorts ensachés et un surmatelas épais pour une sensation d'apesanteur.",
      ar: "قمة راحة سوبر سيستا. تجمع بين تقنية النوابض المغلفة وطبقة علوية سميكة لشعور بانعدام الوزن."
    },
    price: 2020, // Base 190x160
    sizePrices: {
      '120x60': 750,
      '190x80': 1050,
      '190x90': 1120,
      '190x140': 1730,
      '190x160': 2020,
      '200x160': 2180,
      '200x180': 2550,
      '190x100': 1800,
      '190x110': 1650,
      '200x90': 1430,
      '200x100': 1550,
      '200x120': 1880,
      '190x150': 2100
    },
    imageUrl: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: {
      fr: ["Hauteur 35 cm", "Soutien 150Kg", "Garantie 11 ans"],
      ar: ["الارتفاع 35 سم", "دعم 150 كغ", "ضمان 11 سنة"]
    }
  }
];

// Mock Orders for Admin Dashboard
export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    fullName: 'Ahmed Ben Ali',
    phone: '55 123 456',
    address: '15 Rue de Carthage, Tunis',
    productId: 'tendresse-pt',
    size: '190x160',
    quantity: 1,
    totalPrice: 2020,
    status: 'pending',
    createdAt: Date.now() - 86400000 // 1 day ago
  },
  {
    id: 'ORD-002',
    fullName: 'Sarra Mansour',
    phone: '22 987 654',
    address: 'Résidence Ennassim, Ariana',
    productId: 'soft-plus',
    size: '190x90',
    quantity: 2,
    totalPrice: 560,
    status: 'delivered',
    createdAt: Date.now() - 172800000 // 2 days ago
  },
    {
    id: 'ORD-003',
    fullName: 'Karim Jaziri',
    phone: '98 111 222',
    address: 'Sousse, Khezama Est',
    productId: 'medico-plus',
    size: '200x180',
    quantity: 1,
    totalPrice: 1050,
    status: 'confirmed',
    createdAt: Date.now() - 3600000 // 1 hour ago
  }
];

// Audio Utils for Live API
export const AUDIO_SAMPLE_RATE_INPUT = 16000;
export const AUDIO_SAMPLE_RATE_OUTPUT = 24000;
