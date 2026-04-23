
-- SQL Script to Seed Super Siesta Products
-- Run this in your Supabase SQL Editor to FIX DATABASE ISSUES

-- 0. Reset Schema (Optional but recommended if structure changed)
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS site_config;

-- 1. Create table if it doesn't exist
CREATE TABLE products (
    id TEXT PRIMARY KEY,
    category TEXT,
    title JSONB,
    description JSONB,
    price NUMERIC,
    size_prices JSONB,
    image_url TEXT,
    features JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE orders (
    id TEXT PRIMARY KEY,
    full_name TEXT,
    address TEXT,
    phone TEXT,
    product_id TEXT,
    size TEXT,
    quantity INTEGER,
    total_price NUMERIC,
    status TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE site_config (
    id INTEGER PRIMARY KEY,
    config JSONB
);

-- 2. Insert Products (The exact catalog requested)
INSERT INTO products (id, category, title, description, price, size_prices, image_url, features)
VALUES 
(
    'soft-plus', 
    'orthopedique', 
    '{"fr": "Matelas SOFT+ (7 Étoiles)", "ar": "مرتبة سوفت بلس (7 نجوم)"}', 
    '{"fr": "Le modèle standard orthopédique 7 étoiles pour un soutien ferme et durable. Technologie à ressorts biconiques traités contre l''affaissement. Tissu coton hygiénique.", "ar": "النموذج الطبي القياسي 7 نجوم لدعم قوي ودائم. تقنية النوابض المزدوجة المعالجة ضد الترهل. قماش قطني صحي."}', 
    440, 
    '{"120x60": 190, "190x80": 250, "190x90": 280, "190x140": 390, "190x160": 440, "200x160": 500, "200x180": 600, "190x100": 420, "190x110": 460, "200x90": 390, "200x100": 440, "200x120": 520, "190x150": 520}', 
    'https://images.unsplash.com/photo-1505693416388-b0346d09e432?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Hauteur 25 cm", "Ressorts Biconiques", "Garantie 10 ans"], "ar": ["الارتفاع 25 سم", "نوابض بونيل", "ضمان 10 سنوات"]}'
),
(
    'venise-plus', 
    'orthopedique', 
    '{"fr": "Matelas VENISE+ (9 Étoiles)", "ar": "مرتبة فينيس بلس (9 نجوم)"}', 
    '{"fr": "Matelas orthopédique robuste 9 étoiles offrant un excellent rapport qualité/prix. Renforts latéraux et mousse haute densité pour une longévité accrue.", "ar": "مرتبة طبية قوية 9 نجوم توفر قيمة ممتازة مقابل السعر. دعامات جانبية وإسفنج عالي الكثافة لطول العمر."}', 
    520, 
    '{"120x60": 230, "190x80": 300, "190x90": 330, "190x140": 460, "190x160": 520, "200x160": 590, "200x180": 700, "190x100": 470, "190x110": 510, "200x90": 470, "200x100": 510, "200x120": 610, "190x150": 610}', 
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Hauteur 25 cm", "Mousse HD 7cm", "Tissu Jacquard"], "ar": ["الارتفاع 25 سم", "إسفنج 7 سم", "قماش جاكار"]}'
),
(
    'venise-plus-pt', 
    'pillow_top', 
    '{"fr": "Matelas VENISE+ Pillow Top", "ar": "مرتبة فينيس بلس بيلو توب"}', 
    '{"fr": "L''entrée de gamme Pillow Top offrant le confort de la mémoire de forme sur une base orthopédique solide. Équilibre parfait entre fermeté et accueil moelleux.", "ar": "بداية مجموعة بيلو توب توفر راحة رغوة الذاكرة على قاعدة طبية صلبة. توازن مثالي بين الصلابة والاستقبال الناعم."}', 
    960, 
    '{"120x60": 430, "190x80": 600, "190x90": 630, "190x140": 900, "190x160": 960, "200x160": 1000, "200x180": 1350, "190x100": 870, "190x110": 910, "200x90": 870, "200x100": 910, "200x120": 1060, "190x150": 1060}', 
    'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Mémoire 7cm", "Hauteur 30 cm", "Garantie 5 ans"], "ar": ["ذاكرة 7 سم", "الارتفاع 30 سم", "ضمان 5 سنوات"]}'
),
(
    'medico-plus', 
    'ortho_medical', 
    '{"fr": "Matelas MEDICO+ (13 Étoiles)", "ar": "مرتبة ميديكو بلس (13 نجمة)"}', 
    '{"fr": "Spécialement conçu pour le dos, le Medico+ (13 étoiles) offre une surface ferme qui aligne la colonne vertébrale. Recommandé par les spécialistes.", "ar": "صممت خصيصاً للظهر، توفر ميديكو بلس (13 نجمة) سطحاً صلباً يحاذي العمود الفقري. ينصح بها الأخصائيون."}', 
    800, 
    '{"120x60": 330, "190x80": 420, "190x90": 470, "190x140": 690, "190x160": 800, "200x160": 880, "200x180": 1050, "190x100": 650, "190x110": 750, "200x90": 650, "200x100": 720, "200x120": 850, "190x150": 880}', 
    'https://images.unsplash.com/photo-1512918760513-95f19297d7c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Soutien Dos 110Kg", "Hauteur 26 cm", "Surface Ferme"], "ar": ["دعم الظهر 110 كغ", "الارتفاع 26 سم", "سطح صلب"]}'
),
(
    'medico-plus-pt', 
    'pillow_top', 
    '{"fr": "Matelas MEDICO+ Pillow Top", "ar": "مرتبة ميديكو بلس بيلو توب"}', 
    '{"fr": "L''alliance du confort médical et de l''accueil souple. Le surmatelas intégré soulage les points de pression tout en maintenant le dos droit.", "ar": "تحالف الراحة الطبية والاستقبال الناعم. الطبقة العلوية المدمجة تخفف نقاط الضغط مع الحفاظ على استقامة الظهر."}', 
    1270, 
    '{"120x60": 530, "190x80": 720, "190x90": 770, "190x140": 1140, "190x160": 1270, "200x160": 1430, "200x180": 1750, "190x100": 1050, "190x110": 1150, "200x90": 1050, "200x100": 1120, "200x120": 1300, "190x150": 1400}', 
    'https://images.unsplash.com/photo-1618377383827-c100222a76f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Mémoire 8cm", "Hauteur 32 cm", "Garantie 9 ans"], "ar": ["ذاكرة 8 سم", "الارتفاع 32 سم", "ضمان 9 سنوات"]}'
),
(
    'relax-plus', 
    'ergonomique', 
    '{"fr": "Matelas RELAX+ (13 Étoiles)", "ar": "مرتبة ريلاكس بلس (13 نجمة)"}', 
    '{"fr": "Matelas ergonomique 13 étoiles à ressorts ensachés s''adaptant à la morphologie du dormeur. Indépendance de couchage garantie.", "ar": "مرتبة مريحة 13 نجمة بنوابض مغلفة تتكيف مع شكل جسم النائم. ضمان استقلالية النوم."}', 
    960, 
    '{"120x60": 400, "190x80": 510, "190x90": 570, "190x140": 830, "190x160": 960, "200x160": 1100, "200x180": 1300, "190x100": 820, "190x110": 900, "200x90": 750, "200x100": 830, "200x120": 1040, "190x150": 1060}', 
    'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Ressorts Ensachés", "Hauteur 27 cm", "Soutien 130Kg"], "ar": ["نوابض مغلفة", "الارتفاع 27 سم", "دعم 130 كغ"]}'
),
(
    'relax-plus-pt', 
    'pillow_top', 
    '{"fr": "Matelas RELAX+ Pillow Top", "ar": "مرتبة ريلاكس بلس بيلو توب"}', 
    '{"fr": "Matelas ergonomique haut de gamme offrant une excellente indépendance de couchage. Le Pillow Top ajoute une couche de luxe et de douceur.", "ar": "مرتبة مريحة راقية توفر استقلالية نوم ممتازة. يضيف بيلو توب طبقة من الفخامة والنعومة."}', 
    1500, 
    '{"120x60": 600, "190x80": 850, "190x90": 920, "190x140": 1350, "190x160": 1500, "200x160": 1670, "200x180": 1970, "190x100": 1220, "190x110": 1300, "200x90": 1150, "200x100": 1230, "200x120": 1500, "190x150": 1500}', 
    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Ressorts Ensachés", "Hauteur 33 cm", "100% Coton"], "ar": ["نوابض مغلفة", "الارتفاع 33 سم", "قطن 100%"]}'
),
(
    'tendresse', 
    'ergonomique', 
    '{"fr": "Matelas TENDRESSE (15 Étoiles)", "ar": "مرتبة تندرس (15 نجمة)"}', 
    '{"fr": "Modèle Très Haut de Gamme (15 étoiles) à ressorts ensachés. Finitions de luxe, aération optimale et support point par point.", "ar": "نموذج راقٍ جداً (15 نجمة) بنوابض مغلفة. تشطيبات فاخرة، تهوية مثالية ودعم نقطة بنقطة."}', 
    1330, 
    '{"120x60": 550, "190x80": 700, "190x90": 770, "190x140": 1150, "190x160": 1330, "200x160": 1470, "200x180": 1750, "190x100": 1130, "190x110": 1250, "200x90": 1030, "200x100": 1150, "200x120": 1430, "190x150": 1450}', 
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Ressorts Ensachés", "Hauteur ~30 cm", "Indépendance Totale"], "ar": ["نوابض مغلفة", "الارتفاع ~30 سم", "استقلالية تامة"]}'
),
(
    'tendresse-pt', 
    'pillow_top', 
    '{"fr": "Matelas TENDRESSE Pillow Top", "ar": "مرتبة تندرس بيلو توب"}', 
    '{"fr": "Le summum du confort Super Siesta. Combine la technologie des ressorts ensachés et un surmatelas épais pour une sensation d''apesanteur.", "ar": "قمة راحة سوبر سيستا. تجمع بين تقنية النوابض المغلفة وطبقة علوية سميكة لشعور بانعدام الوزن."}', 
    2020, 
    '{"120x60": 750, "190x80": 1050, "190x90": 1120, "190x140": 1730, "190x160": 2020, "200x160": 2180, "200x180": 2550, "190x100": 1800, "190x110": 1650, "200x90": 1430, "200x100": 1550, "200x120": 1880, "190x150": 2100}', 
    'https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    '{"fr": ["Hauteur 35 cm", "Soutien 150Kg", "Garantie 11 ans"], "ar": ["الارتفاع 35 سم", "دعم 150 كغ", "ضمان 11 سنة"]}'
);
