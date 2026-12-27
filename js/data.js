/* www.nanxingdz.com — Base de données V4.2 (108 fiches PDF individuelles + Capture Prospects · sans prix) */
const SITE_CONFIG = {
  domain: 'www.nanxingdz.com',
  email: 'contact@nanxingdz.com',
  whatsappDisplay: '+1 438 816 3232',
  whatsappDigits: '14388163232',
  // Remplacez l'URL ci-dessous par l'URL de votre Application Web Google Apps Script (https://script.google.com/macros/s/.../exec)
  formEndpoint: 'https://script.google.com/macros/s/AKfycbxZXkQxvog4JXdO25rMWoOCfq1lVwzEqFRSlsEoMWG2pxUKtz1gZ1zzjrBrqor9odKR2A/exec'
};

const I18N = {
  "fr": {
    "brandSub": "Portail Officiel Algérie · SISC",
    "navHome": "Accueil",
    "navCatalog": "Équipements",
    "navSolutions": "Solutions & Lignes",
    "navService": "Service & Pièces",
    "navCompany": "Nanxing & SISC",
    "navContact": "Contact & PPI",
    "btnPpiShort": "Facture Proforma / PPI",
    "btnPpiFull": "Demander une Facture Proforma (PPI)",
    "btnExplore": "Explorer le catalogue",
    "btnDownloadPdf": "Télécharger Fiche PDF",
    "btnPrintPdf": "Imprimer / Enregistrer PDF",
    "btnWhatsapp": "WhatsApp Direct",
    "btnCompare": "Comparer",
    "btnCompared": "Comparé ✓",
    "btnViewDetails": "Voir fiche & photos",
    "btnBack": "← Retour au catalogue",
    "searchPlaceholder": "Code actuel ou ancien (ex: NB7PCGM-PC)...",
    "productsHdr": "Catalogue Produits",
    "allModels": "Tous les modèles",
    "filterGenAll": "Toutes générations",
    "filterGen2026": "Catalogue 2026 uniquement",
    "viewCards": "Cartes",
    "viewList": "Liste",
    "noPriceNotice": "Tarification confidentielle : offre et facture proforma PPI uniquement sur demande",
    "featuredTitle": "Aperçu défilant des machines Nanxing (photos officielles)",
    "familiesTitle": "Familles d'équipements Nanxing",
    "ppiTitle": "Dossier d'Importation & Facture Proforma (PPI) — Algérie",
    "ppiSub": "Un portail conçu pour accompagner les industriels algériens du bois et de l'ameublement : fiches techniques conformes, dimensionnement d'atelier et factures proforma prêtes pour votre Programme Prévisionnel d'Importation (PPI).",
    "ppiStep1T": "1. Sélectionnez vos machines",
    "ppiStep1D": "Parcourez les 6 familles, comparez jusqu'à 3 modèles côte à côte et téléchargez les fiches techniques PDF officielles.",
    "ppiStep2T": "2. Demandez votre Proforma PPI",
    "ppiStep2D": "Cliquez sur « Demander une Facture Proforma (PPI) » : aucun tarif n'est publié en ligne, chaque offre est personnalisée.",
    "ppiStep3T": "3. Étude, Livraison & SAV Algérie",
    "ppiStep3D": "SISC vous accompagne sur la configuration technique, la mise en service, la formation opérateurs et les pièces de rechange.",
    "highlightsHdr": "Points forts & avantages industriels",
    "specsHdr": "Caractéristiques techniques principales",
    "paramCol": "Paramètre",
    "specCol": "Spécification",
    "prevCodeLabel": "Ancien code :",
    "cat2026Badge": "Catalogue 2026",
    "photosLabel": "photos",
    "photoLabel": "photo",
    "autoPlayOn": "⏸ Défilement auto : ON",
    "autoPlayOff": "▶ Défilement auto : OFF",
    "zoomHint": "Cliquer sur l'image pour agrandir",
    "compareBarTitle": "Comparateur (max 3) :",
    "compareOpen": "Comparer maintenant",
    "comparePpi": "Proforma PPI du lot",
    "compareClear": "Vider",
    "modalPpiTitle": "Demande de Facture Proforma / Dossier PPI",
    "modalPpiHint": "Aucun prix n'est affiché sur le site. Complétez ces informations pour générer immédiatement votre demande vers contact@nanxingdz.com ou WhatsApp +1 438 816 3232.",
    "fCompany": "Raison sociale / Entreprise",
    "fWilaya": "Wilaya (Algérie)",
    "fProjectType": "Type de demande",
    "fProjectOpts": [
      "Facture Proforma — Dossier PPI",
      "Devis machine individuelle",
      "Étude ligne complète / Usine",
      "Pièces de rechange & SAV"
    ],
    "fMachines": "Machine(s) concernée(s)",
    "fNotes": "Précisions techniques (capacité, dimensions panneaux, options souhaitées...)",
    "sendWa": "Envoyer sur WhatsApp (+1 438 816 3232)",
    "sendMail": "Ouvrir l'email (contact@nanxingdz.com)",
    "modelsFound": "modèles affichés",
    "resetFilters": "Réinitialiser les filtres",
    "noResults": "Aucun modèle ne correspond à ce filtre pour le moment. Contactez-nous pour toute référence spécifique du catalogue Nanxing 2026.",
    "sidePpiTitle": "Besoin d'une Proforma PPI ?",
    "sidePpiDesc": "Recevez votre facture proforma et vos fiches techniques sans prix sous 24–48h.",
    "solutionsTitle": "Lignes de Production Automatisées & Usine 4.0",
    "serviceTitle": "Service Après-Vente, Installation & Pièces de Rechange",
    "companyTitle": "Nanxing Machinery (depuis 1996) & Représentation Algérie",
    "contactTitle": "Contact Commercial, Devis & Dossiers PPI",
    "footerDesc": "Portail technique des équipements industriels Nanxing Machinery pour le marché algérien. Fiches techniques officielles, comparateur et factures proforma PPI sur demande.",
    "footerQuick": "Navigation rapide",
    "footerContact": "Coordonnées officielles",
    "footerRight": "© 2026 www.nanxingdz.com · SISC × Nanxing Machinery · Aucun tarif public affiché.",
    "ticker": [
      "Catalogue Nanxing 2026 — Fiches techniques officielles & Factures Proforma PPI disponibles",
      "Scies CNC séries NPC / NPL · Plaqueuses V-belt & PUR · Centres 6 faces ND612 · Nesting NC5714LP",
      "Étude de dossiers PPI & lignes complètes pour industriels en Algérie — contact@nanxingdz.com",
      "Support WhatsApp dédié : +1 438 816 3232"
    ],
    "cmpPhoto": "Photo",
    "cmpFamily": "Famille",
    "cmpDesc": "Désignation",
    "cmpKey1": "Point clé 1",
    "cmpKey2": "Point clé 2",
    "cmpKey3": "Point clé 3",
    "cmpPricing": "Tarification",
    "cmpPricingVal": "Sur devis / Proforma PPI",
    "footerLinkCat": "Catalogue Équipements (108 modèles)",
    "footerLinkSol": "Solutions & Lignes Automatisées",
    "footerLinkSrv": "Service Après-Vente & Pièces",
    "footerLinkPpi": "Demander une Facture Proforma (PPI)",
    "sol1T": "1. Pack Atelier Industriel Sur-Mesure (4 machines)",
    "sol1D": "Scie CNC NPC380 / NPC380S + Plaqueuse V-belt PUR NB771DE / NB771M + Centre 6 faces ND612DT / ND612DCT + Cellule Nesting NC5714LP.",
    "sol2T": "2. Cellules Nesting & Débit Robotisé",
    "sol2D": "Alimentation par robot 4 axes, étiquetage rotatif en temps masqué, double portique NC6714LP PLUS et interconnexion MES / ERP.",
    "sol3T": "3. Lignes de Plaquage Flexibles & Retourneurs",
    "sol3D": "Lignes simple ou double face jusqu'à 45–50 m/min avec retourneurs automatiques, stations PUR bi-couleur et contrôle qualité en ligne.",
    "sol4T": "4. Emballage Carton Intelligent (Série NKP / JCP)",
    "sol4D": "Mesure dimensionnelle automatique, découpe carton CNC sur mesure sans stock de formats multiples et fermeture automatique.",
    "srvSub": "Installation, Mise en Service & Formation",
    "srvLi1": "Étude d'implantation atelier (énergie, aspiration poussières, air comprimé 0,6–0,7 MPa).",
    "srvLi2": "Installation mécanique, mise à niveau, calibration et tests de coupe / perçage.",
    "srvLi3": "Formation des opérateurs sur SYNTEC, NXCutSaw, FCC et maintenance préventive.",
    "srvLi4": "Assistance technique à distance et suivi de garantie constructeur 12 mois pièces.",
    "srvPartsT": "Demande de Pièces de Rechange d'Origine",
    "srvPartsD": "Pour identifier rapidement toute pièce d'origine Nanxing, préparez la plaque signalétique, le numéro de série et une photo de la pièce.",
    "srvPartsBtn": "🛠️ Commander / Identifier une pièce",
    "srvPartsWa": "💬 Envoyer la photo par WhatsApp",
    "cmpText": "Fondée en 1996 à Dongguan et cotée à la Bourse de Shenzhen (code 002757), Nanxing Machinery Co., Ltd. est l'un des leaders mondiaux des équipements intelligents pour l'industrie du bois et de l'ameublement. En Algérie, SISC assure la représentation technique, l'accompagnement des dossiers d'importation (PPI), l'émission de factures proforma officielles et le suivi technique.",
    "kpi1": "Année de création",
    "kpi2": "Bases de production",
    "kpi3": "Centres de service mondiaux",
    "kpi4": "Certification qualité",
    "contactCardT": "Coordonnées officielles — www.nanxingdz.com",
    "lblEmail": "Email :",
    "lblWa": "WhatsApp Commercial & PPI :",
    "lblPolicy": "Politique tarifaire :",
    "pdfGateTitle": "Accès Fiche Technique PDF",
    "pdfGateNotice": "Pour télécharger la fiche technique PDF individuelle de cette machine, veuillez compléter cette fiche de renseignement. Vos coordonnées seront transmises à notre équipe et un message de remerciement vous sera envoyé automatiquement par email.",
    "fFullName": "Nom et prénom *",
    "fCompanyReq": "Entreprise / Atelier *",
    "fWilayaReq": "Wilaya / Ville *",
    "fEmailReq": "Adresse email *",
    "fPhoneReq": "Téléphone / WhatsApp *",
    "fNeedReq": "Votre besoin",
    "fNeedOpts": [
      "Demande de Facture Proforma (PPI)",
      "Projet d'achat à court terme",
      "Étude de ligne / Extension d'atelier",
      "Documentation technique uniquement"
    ],
    "pdfSubmitBtn": "Valider et télécharger la fiche PDF",
    "pdfSending": "Enregistrement et préparation du PDF...",
    "pdfErrRequired": "Veuillez remplir tous les champs obligatoires (*) pour débloquer le téléchargement.",
    "pdfErrEmail": "Veuillez saisir une adresse email valide (ex. contact@entreprise.dz).",
    "pdfErrPhone": "Veuillez saisir un numéro de téléphone ou WhatsApp valide (au moins 8 chiffres).",
    "pdfSuccessTitle": "Merci pour votre intérêt !",
    "pdfSuccessMsg": "Vos renseignements ont bien été transmis à contact@nanxingdz.com et un email de remerciement vient de vous être envoyé. Le téléchargement de la fiche individuelle démarre automatiquement.",
    "pdfManualLink": "⬇ Télécharger la fiche PDF (si le téléchargement n'a pas démarré)",
    "pdfErrNetwork": "Impossible de joindre le service d'envoi pour le moment. Vérifiez votre connexion Internet et réessayez.",
    "pdfActivationNotice": "Activation initiale requise : un email d'activation vient d'être envoyé sur contact@nanxingdz.com. Ouvrez cette boîte mail et cliquez une fois sur « Activate Form », puis réessayez.",
    "pdfLocalNotice": "Mode aperçu local détecté : sur le site en ligne (https://), vos coordonnées sont envoyées automatiquement à contact@nanxingdz.com avec email de remerciement. Téléchargement local autorisé pour votre test.",
    "autoReplyBody": "Bonjour,\n\nMerci d'avoir visité notre portail officiel www.nanxingdz.com et pour l'intérêt que vous portez aux équipements industriels Nanxing Machinery.\n\nVotre téléchargement de la fiche technique PDF demandée a bien été enregistré. Notre équipe technique SISC reste à votre entière disposition pour toute étude d'atelier, configuration sur mesure ou émission de Facture Proforma (dossier PPI Algérie).\n\nCordialement,\nL'équipe Nanxing Algérie — SISC\nSite web : www.nanxingdz.com\nEmail : contact@nanxingdz.com\nWhatsApp : +1 438 816 3232",
    "ppiDirectSent": "Votre demande a bien été transmise à contact@nanxingdz.com et un accusé de réception vous a été envoyé par email.",
    "fEmailOpt": "Votre adresse email (pour recevoir l'accusé de réception)",
    "fPhoneOpt": "Téléphone / WhatsApp",
    "sendDirectMail": "Envoyer directement à contact@nanxingdz.com"
  },
  "ar": {
    "brandSub": "البوابة الرسمية للجزائر · SISC",
    "navHome": "الرئيسية",
    "navCatalog": "الماكينات",
    "navSolutions": "الحلول وخطوط الإنتاج",
    "navService": "الخدمة وقطع الغيار",
    "navCompany": "نانشينغ و SISC",
    "navContact": "اتصل بنا و PPI",
    "btnPpiShort": "فاتورة أولية / PPI",
    "btnPpiFull": "طلب فاتورة أولية (ملف PPI)",
    "btnExplore": "تصفح الكتالوج",
    "btnDownloadPdf": "تحميل البطاقة PDF",
    "btnPrintPdf": "طباعة / حفظ PDF",
    "btnWhatsapp": "واتساب مباشر",
    "btnCompare": "مقارنة",
    "btnCompared": "في المقارنة ✓",
    "btnViewDetails": "عرض البطاقة والصور",
    "btnBack": "→ العودة إلى الكتالوج",
    "searchPlaceholder": "ابحث بالرمز الحالي أو القديم (مثل NB7PCGM-PC)...",
    "productsHdr": "كتالوج المنتجات",
    "allModels": "جميع الموديلات",
    "filterGenAll": "كل الأجيال",
    "filterGen2026": "كتالوج 2026 فقط",
    "viewCards": "بطاقات",
    "viewList": "قائمة",
    "noPriceNotice": "الأسعار سرية: العروض والفواتير الأولية (PPI) تُقدَّم حصرياً عند الطلب",
    "featuredTitle": "معرض صور متحرك لماكينات Nanxing (صور رسمية)",
    "familiesTitle": "عائلات ماكينات Nanxing الصناعية",
    "ppiTitle": "ملفات الاستيراد والفاتورة الأولية (PPI) — الجزائر",
    "ppiSub": "بوابة تقنية مخصصة لمصنّعي الأثاث والنجارة الصناعية في الجزائر: بطاقات تقنية رسمية، استشارة هندسية وفواتير أولية مطابقة لملفات البرنامج التقديري للاستيراد (PPI).",
    "ppiStep1T": "1. اختر الماكينات المناسبة",
    "ppiStep1D": "تصفح العائلات الست، قارن حتى 3 موديلات جنباً إلى جنب وحمّل البطاقات التقنية PDF الرسمية.",
    "ppiStep2T": "2. اطلب فاتورتك الأولية (PPI)",
    "ppiStep2D": "اضغط على «طلب فاتورة أولية (PPI)»: لا تُنشر أي أسعار على الموقع، وكل عرض يُعد خصيصاً لمشروعك.",
    "ppiStep3T": "3. الدراسة، التركيب وخدمة ما بعد البيع",
    "ppiStep3D": "ترافقك SISC في اختيار التكوين الأمثل، التشغيل، تكوين العمال وتوفير قطع الغيار الأصلية.",
    "highlightsHdr": "المزايا ونقاط القوة الصناعية",
    "specsHdr": "المواصفات التقنية الرئيسية",
    "paramCol": "المعيار",
    "specCol": "المواصفة",
    "prevCodeLabel": "الرمز السابق:",
    "cat2026Badge": "كتالوج 2026",
    "photosLabel": "صور",
    "photoLabel": "صورة",
    "autoPlayOn": "⏸ العرض التلقائي: مفعّل",
    "autoPlayOff": "▶ العرض التلقائي: متوقف",
    "zoomHint": "انقر على الصورة للتكبير",
    "compareBarTitle": "المقارنة (حتى 3):",
    "compareOpen": "قارن الآن",
    "comparePpi": "فاتورة أولية للمجموعة",
    "compareClear": "مسح",
    "modalPpiTitle": "طلب فاتورة أولية / ملف PPI",
    "modalPpiHint": "لا تُعرض أي أسعار على الموقع. املأ المعلومات التالية لإرسال طلبك مباشرة إلى contact@nanxingdz.com أو واتساب +1 438 816 3232.",
    "fCompany": "اسم الشركة / المصنع",
    "fWilaya": "الولاية (الجزائر)",
    "fProjectType": "نوع الطلب",
    "fProjectOpts": [
      "فاتورة أولية — ملف PPI",
      "عرض سعر لماكينة واحدة",
      "دراسة خط إنتاج كامل",
      "قطع غيار وخدمة ما بعد البيع"
    ],
    "fMachines": "الماكينة (أو الماكينات) المطلوبة",
    "fNotes": "تفاصيل تقنية إضافية (الطاقة الإنتاجية، أبعاد الألواح، الخيارات...)",
    "sendWa": "إرسال عبر واتساب (+1 438 816 3232)",
    "sendMail": "إرسال عبر البريد الإلكتروني (contact@nanxingdz.com)",
    "modelsFound": "موديل معروض",
    "resetFilters": "إعادة تعيين الفلاتر",
    "noResults": "لا توجد موديلات مطابقة حالياً في هذا القسم. تواصل معنا لأي مرجع من كتالوج Nanxing 2026.",
    "sidePpiTitle": "تحتاج فاتورة أولية PPI؟",
    "sidePpiDesc": "احصل على الفاتورة الأولية والبطاقات التقنية الرسمية خلال 24–48 ساعة.",
    "solutionsTitle": "خطوط الإنتاج المؤتمتة والمصنع الذكي 4.0",
    "serviceTitle": "خدمة ما بعد البيع، التركيب وقطع الغيار",
    "companyTitle": "شركة Nanxing Machinery (منذ 1996) والتمثيل في الجزائر",
    "contactTitle": "التواصل التجاري وطلبات الفواتير الأولية PPI",
    "footerDesc": "البوابة التقنية الرسمية لمعدات Nanxing Machinery في الجزائر. بطاقات تقنية مفصلة، أداة مقارنة وفواتير أولية لملفات PPI عند الطلب.",
    "footerQuick": "روابط سريعة",
    "footerContact": "بيانات التواصل الرسمية",
    "footerRight": "© 2026 www.nanxingdz.com · SISC × Nanxing Machinery · لا تُعرض أي أسعار علنية.",
    "ticker": [
      "كتالوج Nanxing 2026 — البطاقات التقنية الرسمية والفواتير الأولية PPI متوفرة عند الطلب",
      "مناشير CNC · ماكينات لصق الحواف V-belt و PUR · مراكز التثقيب سداسية الأوجه ND612 · خلايا Nesting",
      "مرافقة كاملة لملفات PPI وخطوط الإنتاج الصناعية في الجزائر — contact@nanxingdz.com",
      "واتساب مخصص للاستشارات والعروض: +1 438 816 3232"
    ],
    "cmpPhoto": "الصورة",
    "cmpFamily": "العائلة",
    "cmpDesc": "الوصف",
    "cmpKey1": "الميزة الرئيسية 1",
    "cmpKey2": "الميزة الرئيسية 2",
    "cmpKey3": "الميزة الرئيسية 3",
    "cmpPricing": "التسعير",
    "cmpPricingVal": "عرض سعر / فاتورة أولية PPI",
    "footerLinkCat": "كتالوج الماكينات (108 موديل)",
    "footerLinkSol": "الحلول وخطوط الإنتاج المؤتمتة",
    "footerLinkSrv": "خدمة ما بعد البيع وقطع الغيار",
    "footerLinkPpi": "طلب فاتورة أولية (ملف PPI)",
    "sol1T": "1. باقة الورشة الصناعية المتكاملة (4 ماكينات)",
    "sol1D": "منشار CNC NPC380 / NPC380S + ماكينة لصق حواف PUR NB771DE / NB771M + مركز تثقيب سداسي الأوجه ND612DT / ND612DCT + خلية Nesting NC5714LP.",
    "sol2T": "2. خلايا Nesting والتقطيع الروبوتي",
    "sol2D": "تغذية بروبوت 4 محاور بدون حفرة، لصق ملصقات دوّار، جسر مزدوج NC6714LP PLUS وربط كامل مع MES / ERP.",
    "sol3T": "3. خطوط لصق الحواف المرنة ووحدات التدوير",
    "sol3D": "خطوط أحادية أو ثنائية الجانب بسرعة تصل إلى 45–50 م/دقيقة مع مرجعات آلية ومحطات غراء PUR ثنائية اللون.",
    "sol4T": "4. التغليف وتقطيع الكرتون الذكي (سلسلة NKP / JCP)",
    "sol4D": "قياس تلقائي لأبعاد الطرود، تقطيع كرتون CNC حسب المقاس بدون تخزين مقاسات متعددة وإغلاق آلي.",
    "srvSub": "التركيب، التشغيل وتكوين العمال",
    "srvLi1": "دراسة تخطيط المصنع (الكهرباء، شفط الغبار، الهواء المضغوط 0.6–0.7 MPa).",
    "srvLi2": "التركيب الميكانيكي، الضبط والمعايرة واختبارات القص والتثقيب.",
    "srvLi3": "تكوين المشغّلين على أنظمة SYNTEC و NXCutSaw و FCC والصيانة الوقائية.",
    "srvLi4": "دعم تقني عن بُعد ومتابعة ضمان المصنع لمدة 12 شهراً لقطع الغيار.",
    "srvPartsT": "طلب قطع الغيار الأصلية",
    "srvPartsD": "لتحديد أي قطعة غيار أصلية من Nanxing بسرعة، يرجى تجهيز اللوحة التعريفية للماكينة، الرقم التسلسلي وصورة واضحة للقطعة.",
    "srvPartsBtn": "🛠️ طلب / تحديد قطعة غيار",
    "srvPartsWa": "💬 إرسال الصورة عبر واتساب",
    "cmpText": "تأسست شركة Nanxing Machinery Co., Ltd. عام 1996 في دونغقوان وهي مدرجة في بورصة شنتشن (002757)، وتُعد من الرواد العالميين في معدات صناعة الأثاث الذكية. في الجزائر، تتولى SISC التمثيل التقني ومرافقة ملفات الاستيراد (PPI) وإصدار الفواتير الأولية الرسمية والمتابعة التقنية.",
    "kpi1": "سنة التأسيس",
    "kpi2": "قواعد الإنتاج",
    "kpi3": "مركز خدمة عالمياً",
    "kpi4": "شهادة الجودة",
    "contactCardT": "بيانات التواصل الرسمية — www.nanxingdz.com",
    "lblEmail": "البريد الإلكتروني:",
    "lblWa": "واتساب المبيعات و PPI:",
    "lblPolicy": "سياسة الأسعار:",
    "pdfGateTitle": "تحميل البطاقة التقنية PDF",
    "pdfGateNotice": "لتحميل البطاقة التقنية الخاصة بهذه الماكينة مجاناً، يرجى ملء استمارة المعلومات الإلزامية أدناه. سيتم إرسال بياناتك إلى فريقنا وإرسال رسالة شكر تلقائية إلى بريدك الإلكتروني.",
    "fFullName": "الاسم واللقب *",
    "fCompanyReq": "اسم الشركة / المصنع *",
    "fWilayaReq": "الولاية / المدينة *",
    "fEmailReq": "البريد الإلكتروني *",
    "fPhoneReq": "رقم الهاتف / واتساب *",
    "fNeedReq": "طبيعة المشروع",
    "fNeedOpts": [
      "طلب فاتورة أولية (ملف PPI)",
      "مشروع شراء قريب",
      "دراسة خط إنتاج / توسيع مصنع",
      "معلومات تقنية فقط"
    ],
    "pdfSubmitBtn": "تأكيد وتحميل البطاقة التقنية PDF",
    "pdfSending": "جاري تسجيل البيانات وتجهيز ملف PDF...",
    "pdfErrRequired": "يرجى ملء جميع الحقول الإلزامية (*) لتفعيل التحميل.",
    "pdfErrEmail": "يرجى إدخال بريد إلكتروني صحيح (مثال: name@company.dz).",
    "pdfErrPhone": "يرجى إدخال رقم هاتف أو واتساب صحيح (8 أرقام على الأقل).",
    "pdfSuccessTitle": "شكراً لزيارتكم واهتمامكم!",
    "pdfSuccessMsg": "تم إرسال بياناتك بنجاح إلى contact@nanxingdz.com وتم إرسال رسالة شكر تلقائية إلى بريدك الإلكتروني. يبدأ تحميل البطاقة التقنية لهذه الماكينة الآن.",
    "pdfManualLink": "⬇ تحميل البطاقة التقنية PDF (في حال لم يبدأ التحميل تلقائياً)",
    "pdfErrNetwork": "تعذر الاتصال بخدمة الإرسال حالياً. يرجى التحقق من اتصال الإنترنت والمحاولة مجدداً.",
    "pdfActivationNotice": "مطلوب تفعيل أولي لمرة واحدة: تم إرسال رسالة تفعيل إلى contact@nanxingdz.com. اضغط على Activate Form داخل البريد ثم أعد المحاولة.",
    "pdfLocalNotice": "وضع المعاينة المحلية: عند فتح الموقع عبر https:// يتم إرسال البيانات تلقائياً إلى contact@nanxingdz.com مع رسالة شكر تلقائية للزائر.",
    "autoReplyBody": "السلام عليكم،\n\nشكراً لزيارتكم بوابتنا الرسمية www.nanxingdz.com ولاهتمامكم بمعدات Nanxing Machinery الصناعية.\n\nلقد تم تسجيل طلبكم لتحميل البطاقة التقنية PDF بنجاح. يبقى فريقنا التقني في خدمتكم لأي استفسار، دراسة مشروع أو إعداد فاتورة أولية مطابقة لملف PPI في الجزائر.\n\nمع خالص التحية،\nفريق Nanxing الجزائر — SISC\nالموقع: www.nanxingdz.com\nالبريد الإلكتروني: contact@nanxingdz.com\nواتساب: +1 438 816 3232",
    "ppiDirectSent": "تم إرسال طلبك بنجاح إلى contact@nanxingdz.com وتم إرسال رسالة تأكيد إلى بريدك الإلكتروني.",
    "fEmailOpt": "بريدك الإلكتروني (لتلقي رسالة التأكيد)",
    "fPhoneOpt": "رقم الهاتف / واتساب",
    "sendDirectMail": "إرسال مباشر إلى contact@nanxingdz.com"
  },
  "en": {
    "brandSub": "Official Algeria Portal · SISC",
    "navHome": "Home",
    "navCatalog": "Equipment",
    "navSolutions": "Solutions & Lines",
    "navService": "Service & Parts",
    "navCompany": "Nanxing & SISC",
    "navContact": "Contact & PPI",
    "btnPpiShort": "Proforma / PPI",
    "btnPpiFull": "Request Proforma Invoice (PPI)",
    "btnExplore": "Browse Catalogue",
    "btnDownloadPdf": "Download PDF Datasheet",
    "btnPrintPdf": "Print / Save PDF",
    "btnWhatsapp": "Direct WhatsApp",
    "btnCompare": "Compare",
    "btnCompared": "Comparing ✓",
    "btnViewDetails": "Specs & Gallery",
    "btnBack": "← Back to catalogue",
    "searchPlaceholder": "Current or previous code (e.g. NB7PCGM-PC)...",
    "productsHdr": "Products Catalogue",
    "allModels": "All Models",
    "filterGenAll": "All generations",
    "filterGen2026": "2026 Catalogue only",
    "viewCards": "Cards",
    "viewList": "List",
    "noPriceNotice": "No public pricing: quotations and PPI proforma invoices are issued exclusively on request",
    "featuredTitle": "Scrolling Showcase of Nanxing Machines (Official Photos)",
    "familiesTitle": "Nanxing Industrial Equipment Families",
    "ppiTitle": "Import Dossier & Proforma Invoice (PPI) — Algeria",
    "ppiSub": "Built for Algerian woodworking and furniture manufacturers: compliant technical datasheets, workshop sizing, and proforma invoices tailored to your Provisional Import Program (PPI).",
    "ppiStep1T": "1. Select Your Equipment",
    "ppiStep1D": "Explore all 6 official families, compare up to 3 models side-by-side, and download official PDF datasheets.",
    "ppiStep2T": "2. Request Your PPI Proforma",
    "ppiStep2D": "Click 'Request Proforma Invoice (PPI)': zero prices are displayed online; every proposal is tailored to your project.",
    "ppiStep3T": "3. Engineering, Commissioning & Parts",
    "ppiStep3D": "SISC supports technical configuration, installation, operator training, and genuine spare parts supply in Algeria.",
    "highlightsHdr": "Key Highlights & Industrial Advantages",
    "specsHdr": "Main Technical Specifications",
    "paramCol": "Parameter",
    "specCol": "Specification",
    "prevCodeLabel": "Previous code:",
    "cat2026Badge": "2026 Catalogue",
    "photosLabel": "photos",
    "photoLabel": "photo",
    "autoPlayOn": "⏸ Auto-slide: ON",
    "autoPlayOff": "▶ Auto-slide: OFF",
    "zoomHint": "Click image to zoom fullscreen",
    "compareBarTitle": "Compare (max 3):",
    "compareOpen": "Compare now",
    "comparePpi": "Request Batch PPI",
    "compareClear": "Clear",
    "modalPpiTitle": "Proforma Invoice / PPI Request",
    "modalPpiHint": "No pricing is published online. Fill in these details to generate your request directly to contact@nanxingdz.com or WhatsApp +1 438 816 3232.",
    "fCompany": "Company / Factory Name",
    "fWilaya": "Wilaya / City (Algeria)",
    "fProjectType": "Request Type",
    "fProjectOpts": [
      "Proforma Invoice — PPI Dossier",
      "Single Machine Quotation",
      "Complete Production Line Study",
      "Spare Parts & Technical Service"
    ],
    "fMachines": "Selected Machine(s)",
    "fNotes": "Technical notes (panel sizes, daily output, requested options...)",
    "sendWa": "Send via WhatsApp (+1 438 816 3232)",
    "sendMail": "Open Email (contact@nanxingdz.com)",
    "modelsFound": "models shown",
    "resetFilters": "Reset filters",
    "noResults": "No models loaded under this sub-category yet. Contact us for any model from the 2026 Nanxing catalogue.",
    "sidePpiTitle": "Need a PPI Proforma?",
    "sidePpiDesc": "Receive official technical datasheets and a compliant Proforma Invoice within 24–48h.",
    "solutionsTitle": "Automated Production Lines & Smart Factory 4.0",
    "serviceTitle": "After-Sales Service, Installation & Spare Parts",
    "companyTitle": "Nanxing Machinery (Since 1996) & Algeria Representation",
    "contactTitle": "Sales Contact, Quotations & PPI Dossiers",
    "footerDesc": "Official technical portal for Nanxing Machinery industrial equipment in Algeria. Detailed datasheets, comparator, and PPI proforma invoices on request.",
    "footerQuick": "Quick Links",
    "footerContact": "Official Contacts",
    "footerRight": "© 2026 www.nanxingdz.com · SISC × Nanxing Machinery · No public prices displayed.",
    "ticker": [
      "Nanxing 2026 Catalogue — Official Technical Datasheets & PPI Proforma Invoices on request",
      "CNC Beam Saws · V-belt & PUR Edge Banders · 6-Sided Drilling ND612 · CNC Nesting NC5714LP",
      "Dedicated PPI import dossier support for Algerian manufacturers — contact@nanxingdz.com",
      "Direct WhatsApp Desk: +1 438 816 3232"
    ],
    "cmpPhoto": "Photo",
    "cmpFamily": "Family",
    "cmpDesc": "Description",
    "cmpKey1": "Key spec 1",
    "cmpKey2": "Key spec 2",
    "cmpKey3": "Key spec 3",
    "cmpPricing": "Pricing",
    "cmpPricingVal": "On request / PPI Proforma",
    "footerLinkCat": "Equipment Catalogue (108 models)",
    "footerLinkSol": "Automated Solutions & Lines",
    "footerLinkSrv": "After-Sales Service & Spare Parts",
    "footerLinkPpi": "Request Proforma Invoice (PPI)",
    "sol1T": "1. Complete Custom Workshop Pack (4 Machines)",
    "sol1D": "NPC380 / NPC380S CNC beam saw + NB771DE / NB771M V-belt PUR edge bander + ND612DT / ND612DCT 6-sided drill + NC5714LP nesting cell.",
    "sol2T": "2. Robotic Nesting & Sizing Cells",
    "sol2D": "Pit-free 4-axis robotic feeding, masked-time rotary labeling, NC6714LP PLUS dual gantry, and MES / ERP connectivity.",
    "sol3T": "3. Flexible Edge Banding & Return Lines",
    "sol3D": "Single or double-sided lines up to 45–50 m/min with automatic panel returners, dual-color PUR stations, and inline quality control.",
    "sol4T": "4. Smart Cardboard Packaging (NKP / JCP Series)",
    "sol4D": "Automatic 3D package measurement, custom CNC cardboard box cutting without box inventory, and automated sealing.",
    "srvSub": "Installation, Commissioning & Operator Training",
    "srvLi1": "Workshop layout study (electrical power, dust extraction, compressed air 0.6–0.7 MPa).",
    "srvLi2": "Mechanical installation, leveling, calibration, and cutting/drilling acceptance tests.",
    "srvLi3": "Operator training on SYNTEC, NXCutSaw, FCC software, and preventive maintenance.",
    "srvLi4": "Remote technical support and 12-month manufacturer spare-parts warranty follow-up.",
    "srvPartsT": "Genuine Spare Parts Request",
    "srvPartsD": "To quickly identify any original Nanxing spare part, please prepare the machine nameplate, serial number, and a clear photo of the part.",
    "srvPartsBtn": "🛠️ Order / Identify a Spare Part",
    "srvPartsWa": "💬 Send Photo via WhatsApp",
    "cmpText": "Founded in 1996 in Dongguan and listed on the Shenzhen Stock Exchange (002757), Nanxing Machinery Co., Ltd. is a global leader in intelligent woodworking and furniture machinery. In Algeria, SISC provides technical representation, PPI import dossier support, official proforma invoices, and after-sales coordination.",
    "kpi1": "Founded",
    "kpi2": "Manufacturing bases",
    "kpi3": "Global service centers",
    "kpi4": "Quality certification",
    "contactCardT": "Official Contacts — www.nanxingdz.com",
    "lblEmail": "Email:",
    "lblWa": "Sales & PPI WhatsApp:",
    "lblPolicy": "Pricing policy:",
    "pdfGateTitle": "PDF Technical Datasheet Access",
    "pdfGateNotice": "To download the individual PDF datasheet for this specific machine, please complete this short contact form. Your inquiry will be sent to our team and an automatic thank-you email will be delivered to your inbox.",
    "fFullName": "Full Name *",
    "fCompanyReq": "Company / Factory *",
    "fWilayaReq": "Wilaya / City *",
    "fEmailReq": "Email Address *",
    "fPhoneReq": "Phone / WhatsApp *",
    "fNeedReq": "Project / Need",
    "fNeedOpts": [
      "Proforma Invoice Request (PPI)",
      "Short-term purchase project",
      "Production line / Workshop expansion",
      "Technical information only"
    ],
    "pdfSubmitBtn": "Submit & Download PDF Datasheet",
    "pdfSending": "Submitting your details & preparing PDF...",
    "pdfErrRequired": "Please fill in all required fields (*) to unlock the PDF download.",
    "pdfErrEmail": "Please enter a valid email address (e.g. name@company.com).",
    "pdfErrPhone": "Please enter a valid phone or WhatsApp number (at least 8 digits).",
    "pdfSuccessTitle": "Thank you for your interest!",
    "pdfSuccessMsg": "Your details have been sent to contact@nanxingdz.com and an automatic thank-you email has been sent to your address. Your individual machine PDF is now downloading.",
    "pdfManualLink": "⬇ Download PDF Datasheet (if download didn't start)",
    "pdfErrNetwork": "Could not reach the submission service right now. Please check your internet connection and try again.",
    "pdfActivationNotice": "One-time activation required: an activation email has been sent to contact@nanxingdz.com. Click 'Activate Form' once in that inbox, then try again.",
    "pdfLocalNotice": "Local preview mode detected: once hosted on https://, leads are automatically emailed to contact@nanxingdz.com with an automatic thank-you reply.",
    "autoReplyBody": "Hello,\n\nThank you for visiting our official portal www.nanxingdz.com and for your interest in Nanxing Machinery industrial equipment.\n\nYour PDF technical datasheet download has been recorded. Our SISC technical team remains at your disposal for any technical details, workshop layout study, or official PPI Proforma Invoice in Algeria.\n\nBest regards,\nNanxing Algeria Team — SISC\nWebsite: www.nanxingdz.com\nEmail: contact@nanxingdz.com\nWhatsApp: +1 438 816 3232",
    "ppiDirectSent": "Your request has been sent to contact@nanxingdz.com and a confirmation email has been sent to your inbox.",
    "fEmailOpt": "Your Email Address (to receive confirmation)",
    "fPhoneOpt": "Phone / WhatsApp",
    "sendDirectMail": "Send directly to contact@nanxingdz.com"
  }
};

const TAXONOMY = [
  {
    "id": "edge-bander",
    "label": {
      "fr": "Plaqueuses de chants",
      "ar": "ماكينات لصق الحواف",
      "en": "Edge Bander"
    },
    "banner": "assets/images/banners/edge_bander_general.jpg",
    "desc": {
      "fr": "Plaqueuses simple et double face à courroie V-belt, PUR bi-couleur sans nettoyage et pièces étroites.",
      "ar": "ماكينات لصق الحواف أحادية وثنائية الجانب بحزام V-belt وغراء PUR ثنائي اللون.",
      "en": "Single & double-sided edge banders with V-belt top presser, dual-color PUR, and narrow-part feeding."
    },
    "children": [
      {
        "id": "single-sided-eb",
        "label": {
          "fr": "Plaqueuses simple face",
          "ar": "لصق الحواف أحادي الجانب",
          "en": "Single Sided Edge Bander"
        },
        "children": [
          {
            "id": "eb-vbelt",
            "label": {
              "fr": "Plaqueuses à courroie V-belt",
              "ar": "بحزام V-belt",
              "en": "Edge Bander with V-belt"
            }
          },
          {
            "id": "eb-manual",
            "label": {
              "fr": "Plaqueuses manuelles & courbes",
              "ar": "لصق الحواف اليدوي والمنحني",
              "en": "Manual & Curved Edge Bander"
            }
          },
          {
            "id": "eb-narrow",
            "label": {
              "fr": "Plaqueuses pièces étroites",
              "ar": "للقطع الضيقة",
              "en": "Edge Bander for Narrow Parts"
            }
          },
          {
            "id": "eb-inclined",
            "label": {
              "fr": "Soft-forming & chants inclinés",
              "ar": "للحواف المائلة والمنحنية",
              "en": "Soft-forming/Inclined Edge Bander"
            }
          }
        ]
      },
      {
        "id": "double-sided-eb",
        "label": {
          "fr": "Plaqueuses double face",
          "ar": "لصق الحواف ثنائي الجانب",
          "en": "Double Sided Edge Bander"
        },
        "children": []
      }
    ]
  },
  {
    "id": "sizing",
    "label": {
      "fr": "Débit & Découpe (Sizing)",
      "ar": "التقطيع والتفصيل (Sizing)",
      "en": "Sizing"
    },
    "banner": "assets/images/banners/cat_saw_front.jpg",
    "desc": {
      "fr": "Scies à panneaux CNC frontales/arrière, scies à format de précision et cellules de Nesting CNC AL+UL.",
      "ar": "مناشير الألواح CNC بتغذية أمامية وخلفية، مناشير الطاولة المنزلقة وخلايا Nesting.",
      "en": "Front/rear feed CNC beam saws, precision sliding table saws, and automated AL+UL CNC nesting cells."
    },
    "children": [
      {
        "id": "panel-dividing-saw",
        "label": {
          "fr": "Scies à panneaux & format",
          "ar": "مناشير الألواح والطاولة",
          "en": "Panel Dividing Saw"
        },
        "children": [
          {
            "id": "saw-front",
            "label": {
              "fr": "Scies CNC chargement frontal",
              "ar": "تغذية أمامية CNC",
              "en": "Front Feed Panel Dividing Saw"
            }
          },
          {
            "id": "saw-rear",
            "label": {
              "fr": "Scies CNC chargement arrière",
              "ar": "تغذية خلفية CNC",
              "en": "Rear Feed Panel Dividing Saw"
            }
          },
          {
            "id": "saw-angular",
            "label": {
              "fr": "Scies angulaires",
              "ar": "مناشير زاوية",
              "en": "Angular Dividing Saw"
            }
          },
          {
            "id": "saw-sliding",
            "label": {
              "fr": "Scies à format",
              "ar": "مناشير الطاولة المنزلقة",
              "en": "Sliding Table Saw"
            }
          }
        ]
      },
      {
        "id": "cnc-nesting",
        "label": {
          "fr": "Nesting CNC",
          "ar": "التقطيع بالتعشيش CNC",
          "en": "CNC Nesting"
        },
        "children": [
          {
            "id": "nesting-alul",
            "label": {
              "fr": "Nesting CNC avec AL+UL",
              "ar": "Nesting مع التحميل والتفريغ التلقائي",
              "en": "CNC Nesting Machine with AL+UL"
            }
          },
          {
            "id": "nesting-std",
            "label": {
              "fr": "Nesting CNC standard",
              "ar": "Nesting قياسية",
              "en": "CNC Nesting Machine"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "drilling",
    "label": {
      "fr": "Perçage CNC & Traversant",
      "ar": "ماكينات التثقيب",
      "en": "Drilling"
    },
    "banner": "assets/images/banners/cat_drilling_6sided.jpg",
    "desc": {
      "fr": "Centres de perçage CNC 6 faces (Axe C, Lamello, ATC) et perceuses multibroches traversantes servo.",
      "ar": "مراكز التثقيب CNC سداسية الأوجه (محور C و Lamello) وماكينات التثقيب المستمر بالسيرفو.",
      "en": "6-sided CNC drilling centers (C-axis, Lamello, ATC) and servo-driven through-feed drilling machines."
    },
    "children": [
      {
        "id": "cnc-drilling",
        "label": {
          "fr": "Perçage CNC",
          "ar": "التثقيب الرقمي CNC",
          "en": "CNC Drilling"
        },
        "children": [
          {
            "id": "drill-6sided",
            "label": {
              "fr": "Centres 6 faces CNC",
              "ar": "تثقيب سداسي الأوجه CNC",
              "en": "CNC 6-sided Drilling Machine"
            }
          },
          {
            "id": "drill-through-center",
            "label": {
              "fr": "Centres traversants CNC",
              "ar": "مركز تثقيب مستمر",
              "en": "Throughfeed Drilling Center"
            }
          },
          {
            "id": "drill-ptp",
            "label": {
              "fr": "Centres d'usinage PTP",
              "ar": "مراكز التشغيل PTP",
              "en": "CNC Machining Center (PTP)"
            }
          },
          {
            "id": "drill-side",
            "label": {
              "fr": "Perceuses latérales CNC",
              "ar": "تثقيب جانبي CNC",
              "en": "CNC Side Drilling Machine"
            }
          }
        ]
      },
      {
        "id": "drill-servo-tf",
        "label": {
          "fr": "Perceuses traversantes servo",
          "ar": "تثقيب مستمر بالسيرفو",
          "en": "Through-feed Drilling by Servo"
        },
        "children": []
      },
      {
        "id": "drill-tf",
        "label": {
          "fr": "Perceuses traversantes",
          "ar": "تثقيب متعدد مستمر",
          "en": "Through-feed Drilling"
        },
        "children": []
      }
    ]
  },
  {
    "id": "packing",
    "label": {
      "fr": "Emballage & Carton",
      "ar": "التغليف وتقطيع الكرتون",
      "en": "Packing"
    },
    "banner": "assets/images/banners/cat_packing_user.jpg",
    "desc": {
      "fr": "Découpeuses de cartons sur mesure série NKP, stations de mesure et lignes d'emballage automatisées.",
      "ar": "ماكينات تقطيع الكرتون حسب المقاس NKP وخطوط التغليف الذكية للأثاث.",
      "en": "Custom cardboard box cutting machines (NKP series), measuring stations, and automated packing lines."
    },
    "children": []
  },
  {
    "id": "automation",
    "label": {
      "fr": "Automatisation & Manutention",
      "ar": "معدات الأتمتة والمناولة",
      "en": "Automation Equipment"
    },
    "banner": "assets/images/banners/cat_automation_user.jpg",
    "desc": {
      "fr": "Chargeurs/empileurs portiques et robots, retourneurs 90°/180° et convoyeurs motorisés.",
      "ar": "وحدات التغذية والتكديس والروبوتات، وحدات التدوير وسيور النقل المؤتمتة.",
      "en": "Gantry & cantilever feeders/stackers, panel turners, robotic sorting, and conveyor tables."
    },
    "children": [
      {
        "id": "feeder-stacker",
        "label": {
          "fr": "Chargeurs & Empileurs",
          "ar": "وحدات التغذية والتكديس",
          "en": "Feeder & Stacker"
        },
        "children": [
          {
            "id": "gantry-fs",
            "label": {
              "fr": "Portique (Gantry)",
              "ar": "قنطري (Gantry)",
              "en": "Gantry Feeder And Stacker"
            }
          },
          {
            "id": "cantilever-fs",
            "label": {
              "fr": "Porte-à-faux (Cantilever)",
              "ar": "كابولي (Cantilever)",
              "en": "Cantilever Feeder And Stacker"
            }
          }
        ]
      },
      {
        "id": "turner-eq",
        "label": {
          "fr": "Retourneurs de panneaux",
          "ar": "وحدات التدوير",
          "en": "Turner Equipment"
        },
        "children": []
      },
      {
        "id": "conveyor-eq",
        "label": {
          "fr": "Tables & Convoyeurs",
          "ar": "طاولات وسيور النقل",
          "en": "Conveyor Table"
        },
        "children": []
      }
    ]
  },
  {
    "id": "workstation",
    "label": {
      "fr": "Postes & Lignes Complètes",
      "ar": "محطات العمل وخطوط الإنتاج",
      "en": "Workstation & Line Production"
    },
    "banner": "assets/images/banners/cat_workstation_user.jpg",
    "desc": {
      "fr": "Stations de nesting robotisées, lignes flexibles de plaquage et îlots de perçage interconnectés MES.",
      "ar": "محطات Nesting الروبوتية، خطوط لصق الحواف المرنة ومحطات التثقيب المتكاملة.",
      "en": "Robotic nesting workstations, flexible edge-banding lines, and MES-connected drilling cells."
    },
    "children": [
      {
        "id": "ws-nesting",
        "label": {
          "fr": "Stations de Nesting",
          "ar": "محطات Nesting",
          "en": "Nesting Workstation"
        },
        "children": []
      },
      {
        "id": "ws-edge",
        "label": {
          "fr": "Lignes de plaquage",
          "ar": "خطوط لصق الحواف",
          "en": "Edge Banding Line"
        },
        "children": []
      },
      {
        "id": "ws-drilling",
        "label": {
          "fr": "Stations de perçage",
          "ar": "محطات التثقيب",
          "en": "Drilling Workstation"
        },
        "children": []
      }
    ]
  }
];

const HERO_SLIDES = [
  {
    "badge": {
      "fr": "Portail Officiel Algérie · Dossiers PPI",
      "ar": "البوابة الرسمية للجزائر · ملفات PPI",
      "en": "Official Algeria Portal · PPI Dossiers"
    },
    "title": {
      "fr": "Équipements Industriels Nanxing — Fiches Techniques & Factures Proforma PPI",
      "ar": "معدات Nanxing الصناعية — بطاقات تقنية وفواتير أولية لملفات PPI",
      "en": "Nanxing Industrial Machinery — Technical Datasheets & PPI Proforma Invoices"
    },
    "desc": {
      "fr": "Sélectionnez vos scies CNC, plaqueuses PUR, centres de perçage 6 faces et cellules de Nesting 2026. Recevez votre facture proforma conforme PPI sans prix affichés en ligne.",
      "ar": "اختر مناشير CNC، ماكينات لصق الحواف PUR، مراكز التثقيب سداسية الأوجه وخلايا Nesting 2026، واحصل على فاتورة أولية مطابقة لملف PPI.",
      "en": "Select CNC beam saws, PUR edge banders, 6-sided drilling centers, and 2026 nesting cells. Receive compliant PPI proforma invoices on request."
    },
    "img": "assets/images/machines/npc380_main.jpg",
    "cover": false,
    "modelRef": "NPC380 / NPC380S",
    "machineId": "npc380"
  },
  {
    "badge": {
      "fr": "Plaqueuses de chants série NB7",
      "ar": "سلسلة ماكينات لصق الحواف NB7",
      "en": "NB7 Series Edge Banders"
    },
    "title": {
      "fr": "Plaquage Haute Vitesse à Courroie V-Belt & Colle PUR Bi-Couleur",
      "ar": "لصق حواف عالي السرعة بحزام V-Belt وغراء PUR ثنائي اللون",
      "en": "High-Speed V-Belt Edge Banding with Dual-Color No-Clean PUR"
    },
    "desc": {
      "fr": "De la compacte NB650N aux modèles full-servo NB771DE, NB771ME et NB771M avec copiage 4 moteurs jusqu'à 26 m/min.",
      "ar": "من الموديل المدمج NB650N إلى الموديلات الصناعية NB771DE و NB771ME و NB771M بسرعة تصل إلى 26 م/دقيقة.",
      "en": "From the compact NB650N to full-servo NB771DE, NB771ME, and NB771M with 4-motor corner rounding up to 26 m/min."
    },
    "img": "assets/images/machines/nb771m_main.jpg",
    "cover": false,
    "modelRef": "NB771M (ex NB7PCGM-PC)",
    "machineId": "nb771m"
  },
  {
    "badge": {
      "fr": "Perçage CNC 6 faces · Axe C & Lamello",
      "ar": "تثقيب CNC سداسي الأوجه · محور C",
      "en": "6-Sided CNC Drilling · C-Axis & Lamello"
    },
    "title": {
      "fr": "Série ND612 — Usinage 6 Faces en Lot Unitaire sans Retournement",
      "ar": "سلسلة ND612 — تثقيب وتفريز 6 أوجه بدقة عالية بدون قلب اللوح",
      "en": "ND612 Series — Batch-Size-One 6-Sided Drilling in a Single Pass"
    },
    "desc": {
      "fr": "Double bloc supérieur, bloc inférieur, Axe C et agrégats Lamello sur ND612DCT, ou flux traversant haute cadence sur ND612DTL.",
      "ar": "وحدتا تثقيب علوية وسفلية، محور C ومجمعات Lamello على ND612DCT أو التمرير المستمر على ND612DTL.",
      "en": "Dual top drilling blocks, bottom block, C-axis Lamello aggregates on ND612DCT, or throughfeed flow on ND612DTL."
    },
    "img": "assets/images/machines/nd612dct_main.jpg",
    "cover": false,
    "modelRef": "ND612DCT · ATC 8+2",
    "machineId": "nd612dct"
  },
  {
    "badge": {
      "fr": "Cellules Nesting CNC Grand Format",
      "ar": "خلايا Nesting CNC للمقاسات الكبيرة",
      "en": "Large-Format CNC Nesting Cells"
    },
    "title": {
      "fr": "NC5714LP & NC6714LP PLUS — Automatisation Complète AL + UL",
      "ar": "NC5714LP و NC6714LP PLUS — أتمتة كاملة للتحميل والملصقات والتفريغ",
      "en": "NC5714LP & NC6714LP PLUS — Full AL + UL Automated Nesting"
    },
    "desc": {
      "fr": "Table à vide 14 zones (4,3 × 2,2 m), étiquetage rotatif en temps masqué, bloc 21V, option Axe C et version double portique.",
      "ar": "طاولة تفريغ 14 منطقة (4.3×2.2م)، لصق ملصقات تلقائي، وحدة تثقيب 21 ريشة، خيار محور C وإصدار الجسر المزدوج.",
      "en": "14-zone vacuum table (4.3 × 2.2 m), rotary auto-labeling, 21V drill block, optional C-axis, and dual-gantry configuration."
    },
    "img": "assets/images/machines/nc5714lp_main.jpg",
    "cover": false,
    "modelRef": "NC5714LP (ex NCG4322LE)",
    "machineId": "nc5714lp-std"
  },
  {
    "badge": {
      "fr": "Usine 4.0 & Lignes Robotisées",
      "ar": "المصنع الذكي 4.0 وخطوط الروبوت",
      "en": "Smart Factory 4.0 & Robotic Lines"
    },
    "title": {
      "fr": "Lignes Complètes Clés en Main — Débit, Plaquage, Perçage & Emballage",
      "ar": "خطوط إنتاج متكاملة — التقطيع، لصق الحواف، التثقيب والتغليف",
      "en": "Turnkey Intelligent Production Lines — Sizing, Banding, Drilling & Packing"
    },
    "desc": {
      "fr": "Interconnexion MES/ERP, cellules robotisées NPC330-Smart, tri automatique et lignes d'emballage sur mesure pour unités industrielles.",
      "ar": "ربط كامل مع أنظمة MES/ERP، خلايا روبوتية، فرز آلي وخطوط تغليف ذكية للمصانع الكبرى.",
      "en": "MES/ERP connectivity, robotic NPC330-Smart cells, automated sorting, and smart cardboard packaging lines."
    },
    "img": "assets/images/banners/cat_automation.jpg",
    "cover": true,
    "modelRef": "Smart Factory 2026",
    "machineId": null
  }
];

const SOLUTIONS_SLIDES = [
  {
    "img": "assets/images/machines/ncl210_main.jpg",
    "contain": true,
    "title": {
      "fr": "Stations de Nesting Intelligentes (NCL210 / NCL211H)",
      "ar": "محطات Nesting الذكية (NCL210 / NCL211H)",
      "en": "Intelligent Nesting Workstations (NCL210 / NCL211H)"
    },
    "desc": {
      "fr": "Robot 4 axes sans fosse alimentant 2 centres Nesting en parallèle avec étiquetage haute vitesse et déchargement automatique.",
      "ar": "روبوت 4 محاور بدون حفرة يغذي مركزين للـ Nesting بالتوازي مع لصق ملصقات وتفريغ تلقائي.",
      "en": "Pit-free 4-axis robot feeding dual nesting centers with high-speed labeling and automated unloading."
    }
  },
  {
    "img": "assets/images/machines/eb_line_flex1_main.jpg",
    "contain": true,
    "title": {
      "fr": "Lignes de Plaquage Flexibles & Double Face (jusqu'à 50 m/min)",
      "ar": "خطوط لصق الحواف المرنة وثنائية الجانب (حتى 50 م/دقيقة)",
      "en": "Flexible & Double-Sided Edge Banding Lines (up to 50 m/min)"
    },
    "desc": {
      "fr": "Lignes avec retourneur 1 opérateur, lignes flexibles Gauche + Droite et lignes 4 côtés double face à chargement robotisé.",
      "ar": "خطوط بمُرجِع أوتوماتيكي لعامل واحد، خطوط مرنة يمين+يسار وخطوط 4 جهات بالروبوت.",
      "en": "Single-operator return lines, flexible L+R lines, and robotic 4-sided double-sided lines."
    }
  },
  {
    "img": "assets/images/machines/ws_drill1_main.jpg",
    "contain": true,
    "title": {
      "fr": "Îlots de Perçage CNC 6 Faces (NDL1800 / NDL2800 / NDL1227)",
      "ar": "محطات التثقيب الذكية سداسية الأوجه (NDL1800 / NDL2800)",
      "en": "Intelligent 6-Sided Drilling Workstations (NDL1800 / NDL2800)"
    },
    "desc": {
      "fr": "Scan code-barres automatique, aiguillage temps réel multi-machines jusqu'à 900 pièces/heure et tri plat automatique.",
      "ar": "مسح باركود تلقائي وتوزيع ذكي للقطع حتى 900 قطعة/ساعة مع فرز آلي.",
      "en": "Automatic barcode scanning, smart routing up to 900 pcs/h, and automated flat sorting."
    }
  },
  {
    "img": "assets/images/banners/cat_packing_user.jpg",
    "contain": false,
    "title": {
      "fr": "Lignes d'Emballage Carton sur Mesure (NKP25H / JCP-2418)",
      "ar": "خطوط التغليف وتقطيع الكرتون حسب المقاس (NKP25H / JCP-2418)",
      "en": "Smart Custom Cardboard Packaging Lines (NKP25H / JCP-2418)"
    },
    "desc": {
      "fr": "Mesure 3D automatique, découpe carton CNC sur mesure, pliage et fermeture automatique jusqu'à 80 000 m²/mois.",
      "ar": "قياس تلقائي، تقطيع كرتون CNC حسب المقاس وإغلاق تلقائي حتى 80,000 م²/شهر.",
      "en": "Automatic 3D measuring, custom CNC cardboard cutting, and sealing up to 80,000 m²/month."
    }
  },
  {
    "img": "assets/images/banners/cat_automation_user.jpg",
    "contain": false,
    "title": {
      "fr": "Automatisation & Usine 4.0 Clés en Main",
      "ar": "الأتمتة والمصنع الذكي 4.0 المتكامل",
      "en": "Turnkey Automation & Smart Factory 4.0"
    },
    "desc": {
      "fr": "Chargeurs portiques NASLMJ3, cantilever NASLJ24Z, retourneurs JS90, convoyeurs SMD8026PY et supervision MES.",
      "ar": "وحدات تغذية قنطرية وكابولية، وحدات تدوير JS90، سيور نقل وربط كامل مع MES.",
      "en": "Gantry & cantilever feeders, 90° turners, motorized conveyors, and central MES supervision."
    }
  }
];

const FACTORY_SLIDES = [
  {
    "img": "assets/images/banners/factory_hq.jpg",
    "contain": false,
    "title": {
      "fr": "Siège social Nanxing Machinery — Dongguan (depuis 1996)",
      "ar": "المقر الرئيسي لشركة Nanxing Machinery (منذ 1996)",
      "en": "Nanxing Machinery Headquarters — Dongguan (Est. 1996)"
    },
    "desc": {
      "fr": "Cotée à la Bourse de Shenzhen (002757), 2 centres R&D, 4 bases industrielles et plus de 200 centres de vente et service dans le monde.",
      "ar": "مدرجة في بورصة شنتشن (002757)، مركزان للبحث والتطوير، 4 قواعد صناعية وأكثر من 200 مركز خدمة عالمياً.",
      "en": "Listed on Shenzhen Stock Exchange (002757), 2 R&D centers, 4 manufacturing bases, and 200+ global service centers."
    }
  },
  {
    "img": "assets/images/banners/factory_cnc.jpg",
    "contain": false,
    "title": {
      "fr": "Centre d'usinage de précision (SNK, Mazak, 5 axes)",
      "ar": "مركز التصنيع عالي الدقة (SNK و Mazak)",
      "en": "Precision Manufacturing Center (SNK, Mazak, 5-Axis)"
    },
    "desc": {
      "fr": "Bâtis soudés par robot, recuits de détente thermique et usinés en une seule prise sur portiques CNC haute précision.",
      "ar": "هياكل ملحومة بالروبوت، معالجة حرارياً ومصنعة بدقة متناهية على مراكز CNC خماسية المحاور.",
      "en": "Robot-welded frames, thermal stress-relieved and machined in single setups on high-precision 5-axis portals."
    }
  },
  {
    "img": "assets/images/banners/cat_sizing.jpg",
    "contain": false,
    "title": {
      "fr": "Contrôle qualité ZEISS & standardisation industrielle",
      "ar": "مراقبة الجودة ZEISS والمعايير الصناعية",
      "en": "ZEISS Metrology & ISO9001:2015 Quality Assurance"
    },
    "desc": {
      "fr": "Certification ISO 9001:2015, métrologie laser et contrôle tridimensionnel sur chaque sous-ensemble avant expédition.",
      "ar": "شهادة ISO 9001:2015 وفحص ثلاثي الأبعاد بالليزر لكل آلة قبل الشحن.",
      "en": "ISO 9001:2015 certified with laser interferometry and 3D coordinate inspection prior to shipment."
    }
  },
  {
    "img": "assets/images/banners/cat_edgebanding.jpg",
    "contain": false,
    "title": {
      "fr": "Accompagnement technique & dossiers PPI en Algérie (SISC)",
      "ar": "المرافقة التقنية وملفات PPI في الجزائر (SISC)",
      "en": "Technical Representation & PPI Support in Algeria (SISC)"
    },
    "desc": {
      "fr": "Dimensionnement d'atelier, fiches techniques conformes, factures proforma PPI, mise en service et pièces détachées.",
      "ar": "دراسة المشاريع، بطاقات تقنية معتمدة، فواتير أولية PPI، تشغيل وتدريب وقطع غيار.",
      "en": "Workshop sizing, official datasheets, PPI proforma invoices, commissioning, and spare parts support."
    }
  }
];

const MACHINES = [
  {
    "id": "npc380",
    "code": "NPC380",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-front",
    "catLabel": {
      "fr": "Scies à panneaux CNC",
      "ar": "مناشير الألواح CNC",
      "en": "CNC Beam Saw"
    },
    "subtitle": {
      "fr": "Scie à panneaux CNC haute vitesse – Coupe 3 800 mm / Hauteur 120 mm",
      "ar": "منشار ألواح CNC عالي السرعة – طول قص 3800 مم / ارتفاع 120 مم",
      "en": "High-speed CNC beam saw – 3,800 mm cutting length / 120 mm height"
    },
    "summary": {
      "fr": "Conçue pour le débit industriel haute cadence de panneaux mélaminés, MDF et agglomérés en piles jusqu'à 120 mm. Bâti mécano-soudé haute rigidité, chariot de scie servo à course adaptative et poutre de pression auto-ajustable.",
      "ar": "مصممة لتقطيع الألواح الصناعية (ميلامين، MDF، خشب مضغوط) في رزم بارتفاع يصل إلى 120 مم بسرعة ودقة عالية.",
      "en": "Engineered for high-output industrial panel sizing up to 120 mm stack height with servo saw carriage and self-adjusting pressure beam."
    },
    "highlights": {
      "fr": [
        "Chariot de scie servo à course adaptative : aller 90 m/min et retour rapide 120 m/min.",
        "11 pinces pneumatiques assurant un maintien précis jusqu'à 85 m/min.",
        "3 tables avant à coussin d'air pour manutention fluide et sans rayure des piles.",
        "Changement rapide de lame principale, capot piano et logiciel d'optimisation + étiquettes."
      ],
      "ar": [
        "عربة منشار سيرفو بسرعة تقدم 90 م/دقيقة ورجوع سريع 120 م/دقيقة.",
        "11 ملقطاً هوائياً عالي الدقة بسرعة دفع تصل إلى 85 م/دقيقة.",
        "3 طاولات أمامية بالوسادة الهوائية لحماية الألواح من الخدوش.",
        "تغيير سريع للشفرة الرئيسية مع برنامج تحسين القص وطباعة الباركود."
      ],
      "en": [
        "Adaptive servo saw carriage: 90 m/min forward and 120 m/min return speed.",
        "11 pneumatic grippers ensuring slip-free feeding up to 85 m/min.",
        "3 front air-float tables for effortless, scratch-free stack handling.",
        "Quick main blade exchange, piano dust guard, and cutting optimization software."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cutting"
        },
        "v": {
          "fr": "3 800 × 120 mm",
          "ar": "3 800 × 120 mm",
          "en": "3 800 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Moteur principal",
          "ar": "المحرك الرئيسي",
          "en": "Main motor"
        },
        "v": {
          "fr": "18,5 kW + 2,2 kW",
          "ar": "18.5 kW + 2.2 kW",
          "en": "18.5 kW + 2.2 kW"
        }
      },
      {
        "k": {
          "fr": "Vitesse chariot",
          "ar": "سرعة العربة",
          "en": "Carriage speed"
        },
        "v": {
          "fr": "90 / 120 m/min",
          "ar": "90 / 120 m/min",
          "en": "90 / 120 m/min"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur de coupe max.",
          "ar": "أقصى طول قص",
          "en": "Max cutting length"
        },
        {
          "fr": "3 800 mm",
          "ar": "3 800 mm",
          "en": "3 800 mm"
        }
      ],
      [
        {
          "fr": "Hauteur de coupe max.",
          "ar": "أقصى ارتفاع قص",
          "en": "Max cutting height"
        },
        {
          "fr": "120 mm",
          "ar": "120 mm",
          "en": "120 mm"
        }
      ],
      [
        {
          "fr": "Moteur scie principale / inciseur",
          "ar": "محرك المنشار الرئيسي / محرك التحزيز",
          "en": "Main saw / scoring motor"
        },
        {
          "fr": "18,5 kW / 2,2 kW",
          "ar": "18.5 kW / 2.2 kW",
          "en": "18.5 kW / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot (aller / retour)",
          "ar": "سرعة عربة المنشار (تقدم / رجوع)",
          "en": "Saw carriage speed (fwd / ret)"
        },
        {
          "fr": "90 / 120 m/min",
          "ar": "90 / 120 m/min",
          "en": "90 / 120 m/min"
        }
      ],
      [
        {
          "fr": "Vitesse d'avance pousseur",
          "ar": "سرعة تقدم الدافع",
          "en": "Pusher feed speed"
        },
        {
          "fr": "85 m/min",
          "ar": "85 m/min",
          "en": "85 m/min"
        }
      ],
      [
        {
          "fr": "Nombre de pinces pneumatiques",
          "ar": "عدد الملاقط الهوائية",
          "en": "Number of pneumatic grippers"
        },
        {
          "fr": "11 unités",
          "ar": "11 ملقطاً",
          "en": "11 units"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "27,7 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "27.7 kW / 380 V – 3 Ph – 50 Hz",
          "en": "27.7 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Poids net",
          "ar": "الوزن الصافي",
          "en": "Net weight"
        },
        {
          "fr": "5 400 kg",
          "ar": "5 400 kg",
          "en": "5 400 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout (L × l × H)",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions (L × W × H)"
        },
        {
          "fr": "7 375 × 6 000 × 1 820 mm",
          "ar": "7 375 × 6 000 × 1 820 mm",
          "en": "7 375 × 6 000 × 1 820 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npc380.pdf",
    "images": [
      {
        "src": "assets/images/machines/npc380_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPC380 (3 800 mm)",
          "ar": "المنظر العام — NANXING NPC380",
          "en": "Main view — NANXING NPC380 (3,800 mm)"
        }
      },
      {
        "src": "assets/images/banners/cat_sizing.jpg",
        "cap": {
          "fr": "Zone de coupe haute précision série NPC",
          "ar": "منطقة القص عالية الدقة سلسلة NPC",
          "en": "NPC Series high-precision cutting zone"
        }
      }
    ]
  },
  {
    "id": "npc380s",
    "code": "NPC380S",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-front",
    "catLabel": {
      "fr": "Scies à panneaux CNC",
      "ar": "مناشير الألواح CNC",
      "en": "CNC Beam Saw"
    },
    "subtitle": {
      "fr": "Scie à panneaux CNC – Levage servo (rainurage) & mode nid d'abeille alu",
      "ar": "منشار ألواح CNC – رفع سيرفو للتحزيز ووضع قص ألواح الألمنيوم",
      "en": "CNC beam saw – Servo blade lifting for grooving & aluminum honeycomb mode"
    },
    "summary": {
      "fr": "Évolution polyvalente de la gamme NPC : levage motorisé par servomoteur de la lame principale permettant le rainurage programmé et mode dédié aux panneaux composites et nid d'abeille aluminium.",
      "ar": "تطوير متعدد الاستخدامات لسلسلة NPC مع رفع سيرفو للشفرة الرئيسية للتحزيز الدقيق ووضع مخصص لألواح الألمنيوم.",
      "en": "Versatile upgrade of the NPC platform featuring servo main blade lifting for grooving and dedicated aluminum honeycomb cutting mode."
    },
    "highlights": {
      "fr": [
        "Levage servo-commandé de la lame principale pour rainurage programmé direct.",
        "Mode spécial panneaux composites et nid d'abeille aluminium.",
        "Vitesse chariot aller 90 m/min / retour 120 m/min et 11 pinces pneumatiques.",
        "Aligneur latéral intégré, lubrification centralisée et PC industriel."
      ],
      "ar": [
        "رفع الشفرة الرئيسية بمحرك سيرفو لتنفيذ التحزيز المبرمج بدقة.",
        "وضع مخصص لتقطيع الألواح المركبة وألواح قرص العسل الألمنيوم.",
        "سرعة عربة 90 / 120 م/دقيقة مع 11 ملقطاً هوائياً.",
        "محاذاة جانبية مدمجة، تزييت تلقائي وحاسوب صناعي."
      ],
      "en": [
        "Servo-controlled main saw lifting for accurate programmed grooving.",
        "Dedicated cutting mode for aluminum honeycomb and composite panels.",
        "90 / 120 m/min carriage speed with 11 pneumatic grippers.",
        "Integrated side aligner, auto lubrication, and industrial PC."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cutting"
        },
        "v": {
          "fr": "3 800 × 120 mm",
          "ar": "3 800 × 120 mm",
          "en": "3 800 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Fonction clé",
          "ar": "ميزة رئيسية",
          "en": "Key feature"
        },
        "v": {
          "fr": "Levage Servo / Rainurage",
          "ar": "رفع سيرفو / تحزيز",
          "en": "Servo Lift / Grooving"
        }
      },
      {
        "k": {
          "fr": "Moteur principal",
          "ar": "المحرك الرئيسي",
          "en": "Main motor"
        },
        "v": {
          "fr": "18,5 kW + 2,2 kW",
          "ar": "18.5 kW + 2.2 kW",
          "en": "18.5 kW + 2.2 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "3 800 mm / 120 mm",
          "ar": "3 800 mm / 120 mm",
          "en": "3 800 mm / 120 mm"
        }
      ],
      [
        {
          "fr": "Levage lame principale",
          "ar": "رفع الشفرة الرئيسية",
          "en": "Main blade lifting"
        },
        {
          "fr": "Servomoteur (fonction rainurage)",
          "ar": "محرك سيرفو (وظيفة التحزيز)",
          "en": "Servo motor (grooving function)"
        }
      ],
      [
        {
          "fr": "Mode matériaux spéciaux",
          "ar": "وضع المواد الخاصة",
          "en": "Special materials mode"
        },
        {
          "fr": "Panneaux nid d'abeille aluminium",
          "ar": "ألواح قرص العسل الألمنيوم",
          "en": "Aluminum honeycomb panels"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW / 2,2 kW",
          "ar": "18.5 kW / 2.2 kW",
          "en": "18.5 kW / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot (aller / retour)",
          "ar": "سرعة عربة المنشار (تقدم / رجوع)",
          "en": "Saw carriage speed (fwd / ret)"
        },
        {
          "fr": "90 / 120 m/min",
          "ar": "90 / 120 m/min",
          "en": "90 / 120 m/min"
        }
      ],
      [
        {
          "fr": "Vitesse pousseur / Pinces",
          "ar": "سرعة الدافع / الملاقط",
          "en": "Pusher speed / grippers"
        },
        {
          "fr": "85 m/min / 11 unités",
          "ar": "85 م/دقيقة / 11 ملقطاً",
          "en": "85 m/min / 11 units"
        }
      ],
      [
        {
          "fr": "Alimentation électrique",
          "ar": "التغذية الكهربائية",
          "en": "Power supply"
        },
        {
          "fr": "380 V / 3 Ph / 50 Hz",
          "ar": "380 V / 3 Ph / 50 Hz",
          "en": "380 V / 3 Ph / 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "7 375 × 6 000 × 1 820 mm",
          "ar": "7 375 × 6 000 × 1 820 mm",
          "en": "7 375 × 6 000 × 1 820 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npc380s.pdf",
    "images": [
      {
        "src": "assets/images/machines/npc380s_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPC380S",
          "ar": "المنظر العام — NANXING NPC380S",
          "en": "Main view — NANXING NPC380S"
        }
      },
      {
        "src": "assets/images/banners/cat_sizing.jpg",
        "cap": {
          "fr": "Coupe sans éclat & rainurage servo",
          "ar": "قص نظيف وتحزيز بمحرك سيرفو",
          "en": "Chip-free cutting & servo grooving"
        }
      }
    ]
  },
  {
    "id": "npc440",
    "code": "NPC440",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-front",
    "catLabel": {
      "fr": "Scies à panneaux CNC",
      "ar": "مناشير الألواح CNC",
      "en": "CNC Beam Saw"
    },
    "subtitle": {
      "fr": "Scie à panneaux CNC grand format – Longueur de coupe 4 400 mm",
      "ar": "منشار ألواح CNC للمقاسات الكبرى – طول قص 4400 مم",
      "en": "Large-format CNC beam saw – 4,400 mm cutting length"
    },
    "summary": {
      "fr": "Scie à panneaux CNC grand format jusqu'à 4 400 mm. Châssis acier haute résistance soudé par robot, traité thermiquement et rectifié à ±0,03 mm, avec tables flottantes à coussin d'air et logiciel NXCutSaw / NXPareto.",
      "ar": "منشار ألواح للمقاسات الكبيرة حتى 4400 مم بهيكل فولاذي ملحوم بالروبوت ودقة طاولة ±0.03 مم وطاولات هوائية.",
      "en": "Large-format 4,400 mm beam saw with robot-welded heat-treated steel frame (±0.03 mm table precision), air-float tables, and NXCutSaw/NXPareto software."
    },
    "highlights": {
      "fr": [
        "Coupe grand format 4 400 mm sur table acier rectifiée haute précision (±0,03 mm).",
        "Chariot servo 2 kW sur crémaillère : aller 90 m/min, retour 120 m/min.",
        "3 tables à coussin d'air avec soufflerie 2,2 kW (5,2 m³/min) et barre latérale.",
        "9 pinces standard (option 13) entraînées par servo 2 kW + réducteur allemand."
      ],
      "ar": [
        "قدرة قص كبرى 4400 مم على طاولة فولاذية بدقة ±0.03 مم.",
        "عربة منشار بمحرك سيرفو 2 كيلوواط بسرعة 90 / 120 م/دقيقة.",
        "3 طاولات هوائية بمروحة 2.2 كيلوواط (5.2 م³/دقيقة).",
        "9 ملاقط قياسية (خيار 13) مع علبة تروس ألمانية."
      ],
      "en": [
        "4,400 mm cutting length on ±0.03 mm precision ground steel table plate.",
        "2 kW servo saw carriage on rack & pinion (90 / 120 m/min).",
        "3 independent air-float tables powered by 2.2 kW blower (5.2 m³/min).",
        "9 pneumatic grippers standard (13 optional) with German gearbox."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cutting"
        },
        "v": {
          "fr": "4 400 × 90 (120) mm",
          "ar": "4 400 × 90 (120) mm",
          "en": "4 400 × 90 (120) mm"
        }
      },
      {
        "k": {
          "fr": "Poids net",
          "ar": "الوزن الصافي",
          "en": "Net weight"
        },
        "v": {
          "fr": "7 000 kg",
          "ar": "7 000 kg",
          "en": "7 000 kg"
        }
      },
      {
        "k": {
          "fr": "Puissance totale",
          "ar": "القدرة الإجمالية",
          "en": "Total power"
        },
        "v": {
          "fr": "23 kW",
          "ar": "23 kW",
          "en": "23 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe",
          "ar": "طول / ارتفاع القص",
          "en": "Cutting length / height"
        },
        {
          "fr": "4 400 mm / 90 mm (option 120 mm)",
          "ar": "4400 مم / 90 مم (خيار 120 مم)",
          "en": "4,400 mm / 90 mm (opt. 120 mm)"
        }
      ],
      [
        {
          "fr": "Moteur scie principale",
          "ar": "محرك المنشار الرئيسي",
          "en": "Main saw motor"
        },
        {
          "fr": "15 kW – 4 500 tr/min (Ø380 / max Ø400)",
          "ar": "15 كيلوواط – 4500 دورة/دقيقة (Ø380 / أقصى Ø400)",
          "en": "15 kW – 4,500 rpm (Ø380 / max Ø400)"
        }
      ],
      [
        {
          "fr": "Scie inciseur",
          "ar": "منشار التحزيز",
          "en": "Scoring saw"
        },
        {
          "fr": "4 300 tr/min (Ø200 mm)",
          "ar": "4300 دورة/دقيقة (Ø200 مم)",
          "en": "4,300 rpm (Ø200 mm)"
        }
      ],
      [
        {
          "fr": "Vitesse chariot (aller / retour)",
          "ar": "سرعة عربة المنشار (تقدم / رجوع)",
          "en": "Saw carriage speed (fwd / ret)"
        },
        {
          "fr": "90 / 120 m/min (servo 2 kW)",
          "ar": "90 / 120 م/دقيقة (سيرفو 2 كيلوواط)",
          "en": "90 / 120 m/min (2 kW servo)"
        }
      ],
      [
        {
          "fr": "Vitesse d'avance pousseur",
          "ar": "سرعة تقدم الدافع",
          "en": "Pusher feed speed"
        },
        {
          "fr": "85 m/min (servo 2 kW)",
          "ar": "85 م/دقيقة (سيرفو 2 كيلوواط)",
          "en": "85 m/min (2 kW servo)"
        }
      ],
      [
        {
          "fr": "Tables avant à coussin d'air",
          "ar": "طاولات أمامية بالوسادة الهوائية",
          "en": "Front air-float tables"
        },
        {
          "fr": "3 tables – Soufflerie 2,2 kW (5,2 m³/min)",
          "ar": "3 طاولات هوائية – مروحة 2.2 كيلوواط (5.2 م³/دقيقة)",
          "en": "3 air tables – 2.2 kW blower (5.2 m³/min)"
        }
      ],
      [
        {
          "fr": "Aspiration / Air comprimé",
          "ar": "شفط الغبار / الهواء المضغوط",
          "en": "Dust extraction / Compressed air"
        },
        {
          "fr": "Ø150 mm × 3 / 0,6 MPa",
          "ar": "Ø150 mm × 3 / 0.6 MPa",
          "en": "Ø150 mm × 3 / 0.6 MPa"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "23 kW (380 V / 50 Hz) / 7 000 kg",
          "ar": "23 kW (380 V / 50 Hz) / 7 000 kg",
          "en": "23 kW (380 V / 50 Hz) / 7 000 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 000 × 5 900 × 1 800 mm",
          "ar": "8 000 × 5 900 × 1 800 mm",
          "en": "8 000 × 5 900 × 1 800 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npc440.pdf",
    "images": [
      {
        "src": "assets/images/machines/npc440_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPC440 (4 400 mm)",
          "ar": "المنظر العام — NANXING NPC440",
          "en": "Main view — NANXING NPC440 (4,400 mm)"
        }
      },
      {
        "src": "assets/images/machines/npc440_d1.jpg",
        "cap": {
          "fr": "Bâti acier haute résistance & table rectifiée ±0,03 mm",
          "ar": "هيكل فولاذي عالي الصلابة وطاولة دقيقة",
          "en": "High-rigidity steel frame & precision table"
        }
      },
      {
        "src": "assets/images/machines/npc440_d2.jpg",
        "cap": {
          "fr": "Tables avant à coussin d'air & barre de commande",
          "ar": "طاولات التغذية بالوسادة الهوائية",
          "en": "Air-float feed tables & side operating rod"
        }
      },
      {
        "src": "assets/images/machines/npc440_d3.jpg",
        "cap": {
          "fr": "Pinces pneumatiques & poutre pousseur servo",
          "ar": "الملاقط الهوائية ومحرك الدفع السيرفو",
          "en": "Pneumatic grippers & servo pusher beam"
        }
      },
      {
        "src": "assets/images/machines/npc440_d4.jpg",
        "cap": {
          "fr": "Chariot de scie monobloc & changement rapide de lame",
          "ar": "وحدة المنشار وتغيير الشفرة السريع",
          "en": "Saw carriage unit & quick blade exchange"
        }
      },
      {
        "src": "assets/images/machines/npc440_d5.jpg",
        "cap": {
          "fr": "Poste IPC industriel & logiciel d'optimisation NXCutSaw",
          "ar": "واجهة التحكم الصناعية وبرنامج القص",
          "en": "Industrial HMI PC & NXCutSaw optimizing software"
        }
      }
    ]
  },
  {
    "id": "npc330le",
    "code": "NPC330LE",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-rear",
    "catLabel": {
      "fr": "Scies CNC chargement arrière",
      "ar": "مناشير CNC تغذية خلفية",
      "en": "Rear Feed Beam Saw"
    },
    "subtitle": {
      "fr": "Scie à panneaux CNC à chargement arrière automatique par table élévatrice",
      "ar": "منشار ألواح CNC بتغذية خلفية تلقائية عبر طاولة رفع",
      "en": "Rear-feed CNC panel dividing saw with automatic lifting table"
    },
    "summary": {
      "fr": "Scie à panneaux CNC à chargement arrière automatique sur table élévatrice motorisée (option 4 colonnes sans fosse), réduisant la manutention et augmentant la cadence de débit sur piles de 90 à 120 mm.",
      "ar": "منشار ألواح CNC مزود بطاولة رفع خلفية تلقائية لتقليل الجهد اليدوي ورفع كفاءة التقطيع لرزم بسمك حتى 120 مم.",
      "en": "Rear-feed CNC beam saw with lifting table (optional pit-free 4-column table), minimizing manual handling and boosting throughput."
    },
    "highlights": {
      "fr": [
        "Chargement arrière automatique par table élévatrice (format jusqu'à 2 750 × 1 220 mm).",
        "Bâti-pont en acier spécial haute rigidité et chariot de scie intégré.",
        "9 à 10 pinces en profilé aluminium forte section + aligneur latéral automatique.",
        "Positionnement automatique de la poutre et de la lame selon l'épaisseur de pile."
      ],
      "ar": [
        "تغذية خلفية تلقائية عبر طاولة رفع (حتى مقاس 2750×1220 مم).",
        "هيكل جسري من الفولاذ الخاص عالي الصلابة.",
        "9 إلى 10 ملاقط ألمنيوم دقيقة مع جهاز محاذاة جانبي.",
        "ضبط تلقائي لارتفاع الشفرة وعارضة الضغط حسب سمك الرزمة."
      ],
      "en": [
        "Automated rear loading from lifting table (up to 2,750 × 1,220 mm stack).",
        "Special-steel bridge-type frame with integrated saw carriage.",
        "9 to 10 high-section aluminum clamps + automatic side alignment.",
        "Auto stroke positioning of saw blade and pressure beam by stack height."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cutting"
        },
        "v": {
          "fr": "3 200–3 270 × 90–120 mm",
          "ar": "3 200–3 270 × 90–120 mm",
          "en": "3 200–3 270 × 90–120 mm"
        }
      },
      {
        "k": {
          "fr": "Chargement",
          "ar": "التغذية",
          "en": "Infeed"
        },
        "v": {
          "fr": "Table élévatrice arrière",
          "ar": "طاولة رفع خلفية",
          "en": "Rear lifting table"
        }
      },
      {
        "k": {
          "fr": "Vitesse chariot",
          "ar": "سرعة العربة",
          "en": "Carriage"
        },
        "v": {
          "fr": "90 / 120 m/min",
          "ar": "90 / 120 m/min",
          "en": "90 / 120 m/min"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur de coupe max.",
          "ar": "أقصى طول قص",
          "en": "Max cutting length"
        },
        {
          "fr": "3 200 mm (Std) / 3 270 mm (Cat. 2026)",
          "ar": "3200 مم (قياسي) / 3270 مم (كتالوج 2026)",
          "en": "3,200 mm (Std) / 3,270 mm (2026 Cat.)"
        }
      ],
      [
        {
          "fr": "Épaisseur de coupe max.",
          "ar": "أقصى سمك قص",
          "en": "Max cutting thickness"
        },
        {
          "fr": "90 mm (Std) / 120 mm (Cat. 2026)",
          "ar": "90 مم (قياسي) / 120 مم (كتالوج 2026)",
          "en": "90 mm (Std) / 120 mm (2026 Cat.)"
        }
      ],
      [
        {
          "fr": "Format max. chargement arrière",
          "ar": "أقصى مقاس تغذية خلفية",
          "en": "Max rear loading size"
        },
        {
          "fr": "2 750 × 1 220 mm",
          "ar": "2 750 × 1 220 mm",
          "en": "2 750 × 1 220 mm"
        }
      ],
      [
        {
          "fr": "Moteur scie principale / inciseur",
          "ar": "محرك المنشار الرئيسي / محرك التحزيز",
          "en": "Main saw / scoring motor"
        },
        {
          "fr": "15–18,5 kW / 2,2 kW (4 300 tr/min)",
          "ar": "15–18.5 كيلوواط / 2.2 كيلوواط (4300 دورة/دقيقة)",
          "en": "15–18.5 kW / 2.2 kW (4,300 rpm)"
        }
      ],
      [
        {
          "fr": "Vitesse chariot (aller / retour)",
          "ar": "سرعة عربة المنشار (تقدم / رجوع)",
          "en": "Saw carriage speed (fwd / ret)"
        },
        {
          "fr": "90 / 120 m/min",
          "ar": "90 / 120 m/min",
          "en": "90 / 120 m/min"
        }
      ],
      [
        {
          "fr": "Avance pousseur / arrière",
          "ar": "سرعة الدافع / التغذية الخلفية",
          "en": "Pusher / rear feed speed"
        },
        {
          "fr": "85 m/min / 60 m/min",
          "ar": "85 m/min / 60 m/min",
          "en": "85 m/min / 60 m/min"
        }
      ],
      [
        {
          "fr": "Pinces pneumatiques",
          "ar": "الملاقط الهوائية",
          "en": "Pneumatic grippers"
        },
        {
          "fr": "9–10 unités",
          "ar": "9–10 ملاقط",
          "en": "9–10 units"
        }
      ],
      [
        {
          "fr": "Aspiration / Puissance totale",
          "ar": "شفط الغبار / القدرة الإجمالية",
          "en": "Dust extraction / Total power"
        },
        {
          "fr": "Ø150 mm × 3 / 26–30,7 kW",
          "ar": "Ø150 mm × 3 / 26–30.7 kW",
          "en": "Ø150 mm × 3 / 26–30.7 kW"
        }
      ],
      [
        {
          "fr": "Poids net / Encombrement",
          "ar": "الوزن الصافي / الأبعاد",
          "en": "Net weight / Footprint"
        },
        {
          "fr": "5 800–6 500 kg / 7 100–7 500 × 5 400 × 1 820 mm",
          "ar": "5 800–6 500 kg / 7 100–7 500 × 5 400 × 1 820 mm",
          "en": "5 800–6 500 kg / 7 100–7 500 × 5 400 × 1 820 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/fiche_technique_nanxing_NPC330LE.pdf",
    "images": [
      {
        "src": "assets/images/machines/npc330le_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPC330LE",
          "ar": "المنظر العام — NANXING NPC330LE",
          "en": "Main view — NANXING NPC330LE"
        }
      },
      {
        "src": "assets/images/machines/npc330le_d2.jpg",
        "cap": {
          "fr": "Bâti-pont en acier spécial haute rigidité",
          "ar": "الهيكل الجسري الفولاذي عالي الصلابة",
          "en": "Special steel bridge-type frame"
        }
      },
      {
        "src": "assets/images/machines/npc330le_d3.jpg",
        "cap": {
          "fr": "Zone de sciage, pinces et pression auto-ajustable",
          "ar": "منطقة القص والملاقط والضغط التلقائي",
          "en": "Cutting zone, grippers & auto pressure beam"
        }
      },
      {
        "src": "assets/images/machines/npc330le_d1.jpg",
        "cap": {
          "fr": "Détail mécanique de la gamme NPC330LE",
          "ar": "تفاصيل ميكانيكية لسلسلة NPC330LE",
          "en": "NPC330LE mechanical detail"
        }
      }
    ]
  },
  {
    "id": "mjk1132f1",
    "code": "MJK1132F1",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-sliding",
    "catLabel": {
      "fr": "Scies à format CNC",
      "ar": "مناشير الطاولة الرقمية",
      "en": "NC Sliding Table Saw"
    },
    "subtitle": {
      "fr": "Scie à format numérique – Guide transversal motorisé servo & écran tactile",
      "ar": "منشار طاولة رقمي – مسطرة عرضية بمحرك سيرفو وشاشة لمس",
      "en": "NC sliding table saw with servo-driven digital crosscut fence"
    },
    "summary": {
      "fr": "Scie à format de précision 1 000 kg dotée d'un guide transversal motorisé par servomoteur commandé depuis un pupitre tactile suspendu, d'un levage électrique de lame et d'une inclinaison 0°–45°.",
      "ar": "منشار طاولة رقمي دقيق بوزن 1000 كغ مع مسطرة عرضية تعمل بالسيرفو عبر شاشة لمس علوية ورفع كهربائي للشفرة.",
      "en": "Heavy 1,000 kg precision sliding table saw featuring a touchscreen servo-driven crosscut fence, electric blade elevation, and 0–45° tilting."
    },
    "highlights": {
      "fr": [
        "Guide transversal motorisé servo piloté sur écran tactile suspendu à hauteur d'œil.",
        "Levage électrique de lame par simple bouton + inclinaison 0°–45° par volant.",
        "Moteur principal 5,5 kW (3 800 / 5 200 tr/min) + inciseur 1,1 kW (9 000 tr/min).",
        "Version table longue MJK1138F1 disponible (coupe utile 3 700 mm)."
      ],
      "ar": [
        "مسطرة عرضية آلية بمحرك سيرفو يتم التحكم فيها عبر شاشة لمس علوية.",
        "رفع كهربائي للشفرة بزر واحد وإمالة 0–45 درجة.",
        "محرك رئيسي 5.5 كيلوواط + محرك تحزيز 1.1 كيلوواط (9000 دورة/دقيقة).",
        "إصدار طاولة طويلة MJK1138F1 متوفر (طول قص 3700 مم)."
      ],
      "en": [
        "Servo-driven crosscut fence controlled effortlessly via overhead touchscreen.",
        "One-button electric blade lifting + 0–45° handwheel tilting.",
        "5.5 kW main motor (3,800/5,200 rpm) + 1.1 kW scoring motor (9,000 rpm).",
        "Optional MJK1138F1 extended version (3,700 mm cutting length)."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Longueur coupe",
          "ar": "طول القص",
          "en": "Cutting length"
        },
        "v": {
          "fr": "3 100 mm (opt. 3 700)",
          "ar": "3100 مم (خيار 3700)",
          "en": "3,100 mm (opt. 3,700)"
        }
      },
      {
        "k": {
          "fr": "Épaisseur 90°/45°",
          "ar": "السمك 90°/45°",
          "en": "90°/45° depth"
        },
        "v": {
          "fr": "100 mm / 70–71 mm",
          "ar": "100 mm / 70–71 mm",
          "en": "100 mm / 70–71 mm"
        }
      },
      {
        "k": {
          "fr": "Poids net",
          "ar": "الوزن الصافي",
          "en": "Net weight"
        },
        "v": {
          "fr": "1 000 kg",
          "ar": "1 000 kg",
          "en": "1 000 kg"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur de coupe utile",
          "ar": "طول القص الفعلي",
          "en": "Effective cutting length"
        },
        {
          "fr": "3 100 mm (MJK1138F1 : 3 700 mm)",
          "ar": "3 100 mm (MJK1138F1 : 3 700 mm)",
          "en": "3 100 mm (MJK1138F1 : 3 700 mm)"
        }
      ],
      [
        {
          "fr": "Épaisseur coupe à 0° / 45°",
          "ar": "سمك القص عند 0° / 45°",
          "en": "Cutting depth at 0° / 45°"
        },
        {
          "fr": "100 mm / 70–71 mm",
          "ar": "100 mm / 70–71 mm",
          "en": "100 mm / 70–71 mm"
        }
      ],
      [
        {
          "fr": "Guide transversal",
          "ar": "المسطرة العرضية",
          "en": "Crosscut fence"
        },
        {
          "fr": "Motorisé servo — commande écran tactile",
          "ar": "محرك سيرفو — تحكم بشاشة لمس",
          "en": "Servo motorized — touchscreen control"
        }
      ],
      [
        {
          "fr": "Levage / Inclinaison",
          "ar": "الرفع / الإمالة",
          "en": "Lifting / Tilting"
        },
        {
          "fr": "Électrique (bouton) / 0°–45° volant",
          "ar": "كهربائي (زر) / إمالة يدوية 0°–45°",
          "en": "Electric (button) / 0°–45° handwheel"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "5,5 kW (3 800/5 200 tr/min) / 1,1 kW (9 000 tr/min)",
          "ar": "5.5 كيلوواط (3800/5200 دورة/دقيقة) / 1.1 كيلوواط (9000 دورة/دقيقة)",
          "en": "5.5 kW (3,800/5,200 rpm) / 1.1 kW (9,000 rpm)"
        }
      ],
      [
        {
          "fr": "Buse d'aspiration / Puissance",
          "ar": "فوهة الشفط / القدرة",
          "en": "Dust port / Power"
        },
        {
          "fr": "Ø120 mm / 6,72–7 kW (380 V – 50 Hz)",
          "ar": "Ø120 mm / 6.72–7 kW (380 V – 50 Hz)",
          "en": "Ø120 mm / 6.72–7 kW (380 V – 50 Hz)"
        }
      ],
      [
        {
          "fr": "Poids net / Dimensions",
          "ar": "الوزن الصافي / الأبعاد",
          "en": "Net weight / Dimensions"
        },
        {
          "fr": "1 000 kg / 3 400 × 3 440 × 1 680 mm",
          "ar": "1 000 kg / 3 400 × 3 440 × 1 680 mm",
          "en": "1 000 kg / 3 400 × 3 440 × 1 680 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/fiche_technique_nanxing_MJK1132F1.pdf",
    "images": [
      {
        "src": "assets/images/machines/mjk1132f1_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING MJK1132F1",
          "ar": "المنظر العام — NANXING MJK1132F1",
          "en": "Main view — NANXING MJK1132F1"
        }
      },
      {
        "src": "assets/images/machines/mjk1132f1_d2.jpg",
        "cap": {
          "fr": "Chariot coulissant aluminium anodisé multi-chambres",
          "ar": "عربة الألومنيوم المنزلقة عالية الدقة",
          "en": "Anodized multi-chamber aluminum sliding table"
        }
      },
      {
        "src": "assets/images/machines/mjk1132f1_d3.jpg",
        "cap": {
          "fr": "Pupitre suspendu à écran tactile numérique",
          "ar": "لوحة التحكم العلوية بشاشة لمس",
          "en": "Overhead digital touchscreen control panel"
        }
      },
      {
        "src": "assets/images/machines/mjk1132f1_d1.jpg",
        "cap": {
          "fr": "Détail mécanique — série MJK1132F1",
          "ar": "تفاصيل ميكانيكية — MJK1132F1",
          "en": "Mechanical detail — MJK1132F1"
        }
      }
    ]
  },
  {
    "id": "mj1132f",
    "code": "MJ1132F",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-sliding",
    "catLabel": {
      "fr": "Scies à format",
      "ar": "مناشير الطاولة المنزلقة",
      "en": "Sliding Table Saw"
    },
    "subtitle": {
      "fr": "Scie à format de précision – Levage électrique des lames & affichage digital 0–45°",
      "ar": "منشار طاولة دقيق – رفع كهربائي للشفرات وعرض رقمي للزاوية 0–45°",
      "en": "Precision sliding table saw – Electric blade lift & digital 0–45° readout"
    },
    "summary": {
      "fr": "Scie à format industrielle à table en fonte fortement nervurée, chariot coulissant aluminium sur barres d'acier trempé, levage électrique par bouton et inclinaison 0°–45° avec affichage numérique en façade.",
      "ar": "منشار طاولة صناعي بطاولة حديد زهر مقوّاة، عربة ألومنيوم منزلقة على قضبان فولاذية، رفع كهربائي وعرض رقمي لزاوية الميلان.",
      "en": "Industrial sliding table saw with heavily ribbed cast-iron table, hardened-steel guide carriage, electric blade lift, and digital tilt readout."
    },
    "highlights": {
      "fr": [
        "Levage électrique des lames par simple bouton depuis le pupitre frontal.",
        "Affichage digital d'inclinaison 0°–45° + sélection 3 800 / 5 200 tr/min.",
        "Table principale en fonte nervurée anti-vibrations + rallonge de sortie.",
        "Option MJ1138F disponible pour une longueur de coupe utile de 3 700 mm."
      ],
      "ar": [
        "رفع كهربائي للشفرات بضغطة زر من اللوحة الأمامية.",
        "شاشة رقمية لزاوية الميلان 0–45° مع سرعتين 3800 / 5200 دورة/دقيقة.",
        "طاولة رئيسية من الحديد الزهر المضلع المضاد للاهتزازات مع امتداد خلفي.",
        "إصدار MJ1138F متوفر لطول قص 3700 مم."
      ],
      "en": [
        "Electric blade height adjustment by push-button on the front panel.",
        "Digital 0–45° angle readout + 3,800 / 5,200 rpm spindle speed control.",
        "Heavy ribbed cast-iron main table + outfeed extension table.",
        "Optional MJ1138F version for 3,700 mm max cutting length."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Longueur coupe",
          "ar": "طول القص",
          "en": "Cutting length"
        },
        "v": {
          "fr": "3 100 mm (opt. 3 700)",
          "ar": "3100 مم (خيار 3700)",
          "en": "3,100 mm (opt. 3,700)"
        }
      },
      {
        "k": {
          "fr": "Moteurs",
          "ar": "المحركات",
          "en": "Motors"
        },
        "v": {
          "fr": "5,5 kW + 1,1 kW",
          "ar": "5.5 kW + 1.1 kW",
          "en": "5.5 kW + 1.1 kW"
        }
      },
      {
        "k": {
          "fr": "Poids net",
          "ar": "الوزن الصافي",
          "en": "Net weight"
        },
        "v": {
          "fr": "810 kg",
          "ar": "810 kg",
          "en": "810 kg"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur de coupe utile",
          "ar": "طول القص الفعلي",
          "en": "Effective cutting length"
        },
        {
          "fr": "3 100 mm (MJ1138F : 3 700 mm)",
          "ar": "3 100 mm (MJ1138F : 3 700 mm)",
          "en": "3 100 mm (MJ1138F : 3 700 mm)"
        }
      ],
      [
        {
          "fr": "Épaisseur coupe à 0° / 45°",
          "ar": "سمك القص عند 0° / 45°",
          "en": "Cutting depth at 0° / 45°"
        },
        {
          "fr": "100 mm / 70–71 mm",
          "ar": "100 mm / 70–71 mm",
          "en": "100 mm / 70–71 mm"
        }
      ],
      [
        {
          "fr": "Levage / Inclinaison",
          "ar": "الرفع / الإمالة",
          "en": "Lifting / Tilting"
        },
        {
          "fr": "Électrique / Volant 0°–45° (affichage digital)",
          "ar": "كهربائي / عجلة 0°–45° (شاشة رقمية)",
          "en": "Electric / 0°–45° handwheel (digital readout)"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "5,5 kW (3 800/5 200 tr/min) / 1,1 kW (9 000 tr/min)",
          "ar": "5.5 كيلوواط (3800/5200 دورة/دقيقة) / 1.1 كيلوواط (9000 دورة/دقيقة)",
          "en": "5.5 kW (3,800/5,200 rpm) / 1.1 kW (9,000 rpm)"
        }
      ],
      [
        {
          "fr": "Buse d'aspiration / Puissance",
          "ar": "فوهة الشفط / القدرة",
          "en": "Dust port / Power"
        },
        {
          "fr": "Ø120 mm / 6,6 kW (380 V – 50 Hz)",
          "ar": "Ø120 mm / 6.6 kW (380 V – 50 Hz)",
          "en": "Ø120 mm / 6.6 kW (380 V – 50 Hz)"
        }
      ],
      [
        {
          "fr": "Poids net",
          "ar": "الوزن الصافي",
          "en": "Net weight"
        },
        {
          "fr": "810 kg (MJ1138F : 830 kg)",
          "ar": "810 kg (MJ1138F : 830 kg)",
          "en": "810 kg (MJ1138F : 830 kg)"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "3 400 × 3 380 × 1 400 mm",
          "ar": "3 400 × 3 380 × 1 400 mm",
          "en": "3 400 × 3 380 × 1 400 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/fiche_technique_nanxing_MJ1132F.pdf",
    "images": [
      {
        "src": "assets/images/machines/mj1132f_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING MJ1132F",
          "ar": "المنظر العام — NANXING MJ1132F",
          "en": "Main view — NANXING MJ1132F"
        }
      },
      {
        "src": "assets/images/machines/mj1132f_d1.jpg",
        "cap": {
          "fr": "1. Chariot coulissant aluminium sur barres d'acier trempé",
          "ar": "1. عربة الألومنيوم المنزلقة على قضبان فولاذية مقساة",
          "en": "1. Precision aluminum sliding carriage on steel rods"
        }
      },
      {
        "src": "assets/images/machines/mj1132f_d2.jpg",
        "cap": {
          "fr": "2. Pupitre de commande frontal & affichage digital 0–45°",
          "ar": "2. لوحة التحكم الأمامية والشاشة الرقمية للزاوية",
          "en": "2. Front control panel & digital 0–45° readout"
        }
      },
      {
        "src": "assets/images/machines/mj1132f_d3.jpg",
        "cap": {
          "fr": "3. Guide parallèle rigide sur barre cylindrique chromée",
          "ar": "3. المسطرة الموازية على قضيب أسطواني مطلي بالكروم",
          "en": "3. Rip fence on precision ground chrome bar"
        }
      },
      {
        "src": "assets/images/machines/mj1132f_d4.jpg",
        "cap": {
          "fr": "4. Table principale en fonte fortement nervurée",
          "ar": "4. طاولة حديد زهر مضلعة عالية الصلابة",
          "en": "4. Heavily ribbed cast-iron main table"
        }
      },
      {
        "src": "assets/images/machines/mj1132f_d5.jpg",
        "cap": {
          "fr": "5. Rallonge de table de sortie grand format",
          "ar": "5. امتداد الطاولة لدعم الألواح الطويلة",
          "en": "5. Large-format outfeed extension table"
        }
      },
      {
        "src": "assets/images/machines/mj1132f_d6.jpg",
        "cap": {
          "fr": "6. Verrouillage multipoints du chariot mobile",
          "ar": "6. قفل متعدد النقاط للعربة المنزلقة",
          "en": "6. Multi-position sliding carriage lock"
        }
      },
      {
        "src": "assets/images/machines/mj1132f_d7.jpg",
        "cap": {
          "fr": "7. Support d'outillage intégré & sectionneur cadenassable",
          "ar": "7. حامل أدوات مدمج وقاطع كهربائي رئيسي",
          "en": "7. Integrated tool holder & main power switch"
        }
      }
    ]
  },
  {
    "id": "mj1132m",
    "code": "MJ1132M",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-sliding",
    "catLabel": {
      "fr": "Scies à format",
      "ar": "مناشير الطاولة المنزلقة",
      "en": "Sliding Table Saw"
    },
    "subtitle": {
      "fr": "Scie à format économique & robuste – Réglage hauteur et angle 0–45° par volants",
      "ar": "منشار طاولة اقتصادي ومتين – ضبط الارتفاع والزاوية يدوياً بالعجلات",
      "en": "Cost-effective sliding table saw – Manual handwheel lift & 0–45° tilt"
    },
    "summary": {
      "fr": "Scie à format à haute rentabilité et maintenance minimale : la montée/descente et l'inclinaison 0°–45° s'effectuent par deux volants ergonomiques en façade, tout en conservant la motorisation 5,5 kW + 1,1 kW.",
      "ar": "منشار طاولة عملي وموثوق بضبط يدوي سهل للارتفاع والزاوية عبر عجلتين أماميتين مع نفس المحرك القوي 5.5 + 1.1 كيلوواط.",
      "en": "Reliable, low-maintenance sliding table saw featuring front dual-handwheel height and 0–45° tilt adjustment with full 5.5 kW + 1.1 kW power."
    },
    "highlights": {
      "fr": [
        "Réglage manuel simple et fiable par double volant frontal (hauteur & 0°–45°).",
        "Motorisation 5,5 kW (3 800 / 5 200 tr/min) + inciseur 1,1 kW à 9 000 tr/min.",
        "Bâti stable de 785 kg et chariot fluide 3 100 mm (option 3 700 mm MJ1138M).",
        "Verrouillage chariot, rallonge de table et support d'outillage de série."
      ],
      "ar": [
        "ضبط يدوي موثوق عبر عجلتين أماميتين بدون تعقيدات إلكترونية.",
        "محرك 5.5 كيلوواط + محرك تحزيز 1.1 كيلوواط (9000 دورة/دقيقة).",
        "هيكل ثابت 785 كغ وعربة سلسة 3100 مم (خيار MJ1138M بطول 3700 مم).",
        "قفل عربة، امتداد طاولة وحامل أدوات مدمج."
      ],
      "en": [
        "Simple, durable dual front handwheels for height and 0–45° tilt.",
        "5.5 kW main motor + 1.1 kW scoring motor at 9,000 rpm.",
        "785 kg rigid frame and smooth 3,100 mm table (optional 3,700 mm MJ1138M).",
        "Standard carriage lock, outfeed extension, and side tool rack."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Longueur coupe",
          "ar": "طول القص",
          "en": "Cutting length"
        },
        "v": {
          "fr": "3 100 mm (opt. 3 700)",
          "ar": "3100 مم (خيار 3700)",
          "en": "3,100 mm (opt. 3,700)"
        }
      },
      {
        "k": {
          "fr": "Réglages",
          "ar": "الضبط",
          "en": "Adjustment"
        },
        "v": {
          "fr": "Volants manuels 0–45°",
          "ar": "عجلات يدوية 0–45°",
          "en": "Manual handwheels 0–45°"
        }
      },
      {
        "k": {
          "fr": "Poids net",
          "ar": "الوزن الصافي",
          "en": "Net weight"
        },
        "v": {
          "fr": "785 kg",
          "ar": "785 kg",
          "en": "785 kg"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur de coupe utile",
          "ar": "طول القص الفعلي",
          "en": "Effective cutting length"
        },
        {
          "fr": "3 100 mm (MJ1138M : 3 700 mm)",
          "ar": "3 100 mm (MJ1138M : 3 700 mm)",
          "en": "3 100 mm (MJ1138M : 3 700 mm)"
        }
      ],
      [
        {
          "fr": "Épaisseur coupe à 0° / 45°",
          "ar": "سمك القص عند 0° / 45°",
          "en": "Cutting depth at 0° / 45°"
        },
        {
          "fr": "100 mm / 70 mm",
          "ar": "100 mm / 70 mm",
          "en": "100 mm / 70 mm"
        }
      ],
      [
        {
          "fr": "Levage & Inclinaison",
          "ar": "الرفع والإمالة",
          "en": "Lifting & Tilting"
        },
        {
          "fr": "Manuel par double volant (0°–45°)",
          "ar": "يدوي بعجلتين (0°–45°)",
          "en": "Manual dual handwheel (0°–45°)"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "5,5 kW (3 800/5 200 tr/min) / 1,1 kW (9 000 tr/min)",
          "ar": "5.5 كيلوواط (3800/5200 دورة/دقيقة) / 1.1 كيلوواط (9000 دورة/دقيقة)",
          "en": "5.5 kW (3,800/5,200 rpm) / 1.1 kW (9,000 rpm)"
        }
      ],
      [
        {
          "fr": "Buse d'aspiration / Puissance",
          "ar": "فوهة الشفط / القدرة",
          "en": "Dust port / Power"
        },
        {
          "fr": "Ø120 mm / 6,6 kW (380 V – 50 Hz)",
          "ar": "Ø120 mm / 6.6 kW (380 V – 50 Hz)",
          "en": "Ø120 mm / 6.6 kW (380 V – 50 Hz)"
        }
      ],
      [
        {
          "fr": "Poids net / Encombrement",
          "ar": "الوزن الصافي / الأبعاد",
          "en": "Net weight / Footprint"
        },
        {
          "fr": "785 kg (opt. 830 kg) / 3 400 × 3 380 × 1 400 mm",
          "ar": "785 كغ (خيار 830 كغ) / 3400×3380×1400 مم",
          "en": "785 kg (opt. 830 kg) / 3,400 × 3,380 × 1,400 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/fiche_technique_nanxing_MJ1132M.pdf",
    "images": [
      {
        "src": "assets/images/machines/mj1132m_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING MJ1132M",
          "ar": "المنظر العام — NANXING MJ1132M",
          "en": "Main view — NANXING MJ1132M"
        }
      },
      {
        "src": "assets/images/machines/mj1132m_d2.jpg",
        "cap": {
          "fr": "Verrouillage multipoints du chariot coulissant",
          "ar": "قفل العربة المنزلقة متعدد النقاط",
          "en": "Multi-position sliding carriage lock"
        }
      },
      {
        "src": "assets/images/machines/mj1132m_d3.jpg",
        "cap": {
          "fr": "Rallonge de table de sortie grand format",
          "ar": "امتداد طاولة الخروج للألواح الطويلة",
          "en": "Outfeed extension table"
        }
      },
      {
        "src": "assets/images/machines/mj1132m_d1.jpg",
        "cap": {
          "fr": "Support d'outillage intégré & interrupteur général",
          "ar": "حامل الأدوات المدمج والقاطع الرئيسي",
          "en": "Integrated tool holder & main isolator"
        }
      }
    ]
  },
  {
    "id": "nb650n",
    "code": "NB650N",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse de chants automatique compacte (4,9 m) – Spéciale pièces étroites",
      "ar": "ماكينة لصق حواف أوتوماتيكية مدمجة (4.9 م) – مخصصة للقطع الضيقة",
      "en": "Compact automatic edge bander (4.9 m) – Narrow parts specialist"
    },
    "summary": {
      "fr": "Format compact de 4,9 m conçu pour les ateliers recherchant un plaquage rapide jusqu'à 26 m/min et une finition régulière, y compris sur pièces étroites et panneaux fins dès 8 mm.",
      "ar": "تصميم مدمج بطول 4.9 م للورش الباحثة عن سرعة لصق تصل إلى 26 م/دقيقة مع قدرة عالية على معالجة القطع الضيقة.",
      "en": "Compact 4.9 m automatic edge bander offering feed speeds up to 26 m/min and dependable performance on narrow and thin panels from 8 mm."
    },
    "highlights": {
      "fr": [
        "Encombrement optimisé (4 900 mm) avec avance jusqu'à 26 m/min.",
        "Panneaux de 8 à 60 mm et chants PVC/ABS/mélaminé de 0,4 à 3 mm.",
        "Conçue pour les tiroirs, plinthes, traverses et pièces étroites.",
        "Faible puissance installée (13,5 kW), option racleur plat double lame."
      ],
      "ar": [
        "طول مدمج (4900 مم) مع سرعة تغذية تصل إلى 26 م/دقيقة.",
        "سمك الألواح 8–60 مم وشريط الحافة 0.4–3 مم.",
        "مثالية للأدراج، الحواف الضيقة وقطع المطابخ.",
        "استهلاك كهربائي منخفض (13.5 كيلوواط)."
      ],
      "en": [
        "Space-saving 4,900 mm footprint with 18 / 22 / 26 m/min feed speeds.",
        "Handles 8–60 mm panels and 0.4–3 mm edge tapes.",
        "Dedicated geometry for narrow parts such as drawers and rails.",
        "Low 13.5 kW total power; optional 2-blade flat scraping unit."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Ép. panneau",
          "ar": "سمك اللوح",
          "en": "Panel thick."
        },
        "v": {
          "fr": "8 – 60 mm",
          "ar": "8 – 60 mm",
          "en": "8 – 60 mm"
        }
      },
      {
        "k": {
          "fr": "Longueur",
          "ar": "الطول",
          "en": "Length"
        },
        "v": {
          "fr": "4 900 mm",
          "ar": "4 900 mm",
          "en": "4 900 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Épaisseur panneau / chant",
          "ar": "سمك اللوح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8 – 60 mm / 0,4 – 3 mm",
          "ar": "8 – 60 mm / 0.4 – 3 mm",
          "en": "8 – 60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Vitesses d'avance",
          "ar": "سرعات التغذية",
          "en": "Feed speeds"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Option de finition",
          "ar": "خيار التشطيب",
          "en": "Finishing option"
        },
        {
          "fr": "Racleur plat double lame",
          "ar": "كاشط مسطح بشفرتين",
          "en": "2-blade flat scraper"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "13,5 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "13.5 kW / 380 V – 3 Ph – 50 Hz",
          "en": "13.5 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "4 900 × 700 × 1 900 mm",
          "ar": "4 900 × 700 × 1 900 mm",
          "en": "4 900 × 700 × 1 900 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb650n.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb650n_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB650N",
          "ar": "المنظر العام — NANXING NB650N",
          "en": "Main view — NANXING NB650N"
        }
      },
      {
        "src": "assets/images/banners/cat_edgebanding.jpg",
        "cap": {
          "fr": "Technologie de plaquage série NB",
          "ar": "تقنية لصق الحواف سلسلة NB",
          "en": "NB Series edge banding technology"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Système d'avance à chaîne à patins, poutre presseur & support à rouleaux",
          "ar": "نظام التغذية بسلسلة الضغط، العارضة العلوية وحامل الألواح بالبكر",
          "en": "Track-pad feed conveyor, pressure beam & extendable roller support"
        }
      }
    ]
  },
  {
    "id": "nb671ne",
    "code": "NB671NE",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse pièces étroites (dès 35 mm) – PUR bi-couleur & copiage 4 moteurs",
      "ar": "ماكينة لصق حواف للقطع الضيقة (من 35 مم) – PUR ثنائي اللون و4 محركات زوايا",
      "en": "Narrow-part edge bander (min. 35 mm) – Dual-color PUR & 4-motor corner rounding"
    },
    "summary": {
      "fr": "Plaqueuse industrielle de 10 m sur rail et poutre acier dédiée aux pièces étroites dès 35 mm de large et 8 mm d'épaisseur, avec bac PUR bi-couleur sans nettoyage, coupe en bout 30°+45° et copiage de coins 4 moteurs.",
      "ar": "ماكينة صناعية بطول 10 أمتار للقطع الضيقة بدءاً من عرض 35 مم مع نظام غراء PUR ثنائي اللون وتدوير زوايا بأربع محركات.",
      "en": "10 m steel-beam edge bander engineered for narrow workpieces down to 35 mm wide, equipped with dual-color no-clean PUR and 4-motor corner rounding."
    },
    "highlights": {
      "fr": [
        "Pièces ultra-étroites dès 35 mm de largeur (200 × 35 mm) et 8 mm d'épaisseur.",
        "Bac PUR bi-couleur sans nettoyage + station bi-fût pour joint étanche.",
        "Pré-fraisage diamant, coupe en bout 30°+45° et copiage 4 moteurs jusqu'à 26 m/min.",
        "Double racleur profilé, coupe-fil, racleur plat 2 lames et double polissage oscillant."
      ],
      "ar": [
        "معالجة القطع الضيقة جداً بدءاً من عرض 35 مم وسمك 8 مم.",
        "نظام غراء PUR ثنائي اللون بدون تنظيف لحواف مقاومة للرطوبة.",
        "تفريز مسبق، قطع أطراف 30°+45° وتدوير زوايا بأربع محركات.",
        "كشط مزدوج، قطع خيط وتلميع مزدوج."
      ],
      "en": [
        "Processes ultra-narrow parts from 35 mm width and 8 mm thickness.",
        "Dual-color no-clean PUR glue pot with 2-tank supply station.",
        "Diamond pre-milling, 30°+45° end cutting, and 4-motor corner rounding.",
        "Dual profile scraping, flat scraping, and double oscillating buffing."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Largeur mini.",
          "ar": "أقل عرض",
          "en": "Min. width"
        },
        "v": {
          "fr": "35 mm (200 × 35 mm)",
          "ar": "35 mm (200 × 35 mm)",
          "en": "35 mm (200 × 35 mm)"
        }
      },
      {
        "k": {
          "fr": "Encollage",
          "ar": "التغرية",
          "en": "Gluing"
        },
        "v": {
          "fr": "PUR bi-couleur",
          "ar": "PUR ثنائي اللون",
          "en": "Dual-color PUR"
        }
      },
      {
        "k": {
          "fr": "Copiage coins",
          "ar": "تدوير الزوايا",
          "en": "Rounding"
        },
        "v": {
          "fr": "4 moteurs (26 m/min)",
          "ar": "4 محركات (26 م/دقيقة)",
          "en": "4 motors (26 m/min)"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions mini. panneau",
          "ar": "أصغر أبعاد للوح",
          "en": "Min. panel dimensions"
        },
        {
          "fr": "120 × 120 mm / 200 × 35 mm",
          "ar": "120 × 120 mm / 200 × 35 mm",
          "en": "120 × 120 mm / 200 × 35 mm"
        }
      ],
      [
        {
          "fr": "Épaisseur panneau / chant",
          "ar": "سمك اللوح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8 – 60 mm / 0,4 – 3 mm",
          "ar": "8 – 60 mm / 0.4 – 3 mm",
          "en": "8 – 60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Vitesses d'avance",
          "ar": "سرعات التغذية",
          "en": "Feed speeds"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Système d'encollage",
          "ar": "نظام التغرية",
          "en": "Gluing system"
        },
        {
          "fr": "PUR bi-couleur sans nettoyage + station bi-fût",
          "ar": "PUR ثنائي اللون بدون تنظيف + محطة مزدوجة",
          "en": "Dual-color no-clean PUR + 2-tank station"
        }
      ],
      [
        {
          "fr": "Coupe en bout / Copiage",
          "ar": "قطع الأطراف / تدوير الزوايا",
          "en": "End cutting / Corner rounding"
        },
        {
          "fr": "30° + 45° / 4 moteurs haute vitesse",
          "ar": "30° + 45° / 4 محركات تدوير زوايا سريعة",
          "en": "30° + 45° / 4 high-speed rounding motors"
        }
      ],
      [
        {
          "fr": "Commande / Aspiration",
          "ar": "نظام التحكم / شفط الغبار",
          "en": "Control / Dust extraction"
        },
        {
          "fr": "Écran tactile 10\" (PC opt.) / Ø125 mm × 8",
          "ar": "شاشة لمس 10 بوصة (خيار PC) / Ø125 مم × 8",
          "en": "10\" touchscreen (PC opt.) / Ø125 mm × 8"
        }
      ],
      [
        {
          "fr": "Puissance totale / Dimensions",
          "ar": "القدرة الإجمالية / الأبعاد",
          "en": "Total power / Dimensions"
        },
        {
          "fr": "23 kW / 10 000 × 910 × 1 930 mm",
          "ar": "23 kW / 10 000 × 910 × 1 930 mm",
          "en": "23 kW / 10 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb671ne.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb671ne_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB671NE (10 m)",
          "ar": "المنظر العام — NANXING NB671NE",
          "en": "Main view — NANXING NB671NE (10 m)"
        }
      },
      {
        "src": "assets/images/banners/cat_edgebanding.jpg",
        "cap": {
          "fr": "Système de plaquage haute cadence série NB",
          "ar": "نظام لصق الحواف عالي الدقة",
          "en": "High-speed NB Series edge banding"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Système d'avance à chaîne à patins, poutre presseur & support à rouleaux",
          "ar": "نظام التغذية بسلسلة الضغط، العارضة العلوية وحامل الألواح بالبكر",
          "en": "Track-pad feed conveyor, pressure beam & extendable roller support"
        }
      }
    ]
  },
  {
    "id": "nb761",
    "code": "NB761",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse haute vitesse V-belt (8,1 m) – Commande PC, PUR & coupe servo",
      "ar": "ماكينة لصق حواف عالية السرعة V-belt (8.1 م) – تحكم PC وقطع سيرفو",
      "en": "High-speed V-belt edge bander (8.1 m) – PC control, PUR & servo end cut"
    },
    "summary": {
      "fr": "Plaqueuse de la série NB7 équipée d'un presseur supérieur à courroie V-belt sur rail et poutre acier préservant les surfaces laquées et mates, avec pilotage PC, coupe en bout servo et racleur servo.",
      "ar": "ماكينة من سلسلة NB7 مزودة بحزام ضغط علوي V-belt لحماية الأسطح الحساسة واللامعة مع تحكم PC وقطع سيرفو.",
      "en": "NB7 series edge bander with V-belt top presser protecting high-gloss and matte panels, PC control, servo flat end cutting, and servo scraping."
    },
    "highlights": {
      "fr": [
        "Presseur supérieur à courroie V-belt sur rail et poutre acier sans marquage.",
        "Commande PC industriel, détection d'épaisseur et magasin multi-chants.",
        "Coupe en bout horizontale servo (SV Flat End Cutting) et racleur profilé servo.",
        "Encollage PUR bi-couleur sans nettoyage (option pré-fusion + PUR)."
      ],
      "ar": [
        "ضاغط علوي بحزام V-belt على سكة فولاذية بدون ترك أثر على الألواح.",
        "تحكم بحاسوب صناعي PC وكشف تلقائي لسمك اللوح.",
        "قطع أطراف أفقي بالسيرفو وكشط بالسيرفو.",
        "نظام غراء PUR ثنائي اللون بدون تنظيف."
      ],
      "en": [
        "Heavy-duty V-belt top presser on steel rail & beam preventing surface marks.",
        "Industrial PC control, automatic panel thickness detection, multi-tape feed.",
        "Servo flat end cutting and servo-controlled profile scraping.",
        "Dual-color no-clean PUR gluing (optional pre-melt + PUR)."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Presseur",
          "ar": "الضاغط العلوي",
          "en": "Top presser"
        },
        "v": {
          "fr": "Courroie V-belt",
          "ar": "حزام V-belt",
          "en": "V-belt presser"
        }
      },
      {
        "k": {
          "fr": "Commande",
          "ar": "التحكم",
          "en": "Control"
        },
        "v": {
          "fr": "PC industriel + Servo",
          "ar": "حاسوب صناعي PC + سيرفو",
          "en": "Industrial PC + Servo"
        }
      },
      {
        "k": {
          "fr": "Dimensions",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "8 100 × 910 mm",
          "ar": "8 100 × 910 mm",
          "en": "8 100 × 910 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Système de pression",
          "ar": "نظام الضغط العلوي",
          "en": "Top pressure system"
        },
        {
          "fr": "Courroie V-belt sur rail et poutre acier",
          "ar": "حزام V-belt على سكة وعارضة فولاذية",
          "en": "V-belt on steel rail and beam"
        }
      ],
      [
        {
          "fr": "Panneau / Chant",
          "ar": "اللوح / شريط الحافة",
          "en": "Panel / Edge tape"
        },
        {
          "fr": "8 – 60 mm / 0,4 – 3 mm (min. 200 × 35 mm)",
          "ar": "8–60 مم / 0.4–3 مم (أدنى مقاس 200×35 مم)",
          "en": "8–60 mm / 0.4–3 mm (min. 200 × 35 mm)"
        }
      ],
      [
        {
          "fr": "Vitesses d'avance",
          "ar": "سرعات التغذية",
          "en": "Feed speeds"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Encollage",
          "ar": "التغرية",
          "en": "Gluing"
        },
        {
          "fr": "PUR bi-couleur sans nettoyage",
          "ar": "PUR ثنائي اللون بدون تنظيف",
          "en": "Dual-color no-clean PUR"
        }
      ],
      [
        {
          "fr": "Groupes servo",
          "ar": "الوحدات العاملة بالسيرفو",
          "en": "Servo units"
        },
        {
          "fr": "Coupe horizontale servo + racleur profilé servo",
          "ar": "قطع أطراف أفقي بالسيرفو + كاشط بالسيرفو",
          "en": "Servo flat end cutting + servo profile scraping"
        }
      ],
      [
        {
          "fr": "Commande / Puissance",
          "ar": "نظام التحكم / القدرة",
          "en": "Control / Power"
        },
        {
          "fr": "PC industriel / 27 kW (380 V – 50 Hz)",
          "ar": "حاسوب صناعي PC / 27 كيلوواط (380V – 50Hz)",
          "en": "Industrial PC / 27 kW (380 V – 50 Hz)"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 100 × 910 × 1 930 mm",
          "ar": "8 100 × 910 × 1 930 mm",
          "en": "8 100 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb761.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb761_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB761 (8,1 m)",
          "ar": "المنظر العام — NANXING NB761",
          "en": "Main view — NANXING NB761 (8.1 m)"
        }
      },
      {
        "src": "assets/images/banners/cat_edgebanding.jpg",
        "cap": {
          "fr": "Détail unité de plaquage série NB7",
          "ar": "تفاصيل وحدة لصق الحواف NB7",
          "en": "NB7 Series edge banding unit"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Système d'avance à chaîne à patins, poutre presseur & support à rouleaux",
          "ar": "نظام التغذية بسلسلة الضغط، العارضة العلوية وحامل الألواح بالبكر",
          "en": "Track-pad feed conveyor, pressure beam & extendable roller support"
        }
      }
    ]
  },
  {
    "id": "nb771de",
    "code": "NB771DE",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse haute vitesse V-belt (10,1 m) – Pré-fusion + PUR & copiage 4 fraises",
      "ar": "ماكينة لصق حواف V-belt (10.1 م) – EVA + PUR وتدوير زوايا 4 محركات",
      "en": "High-speed V-belt edge bander (10.1 m) – Pre-melt + PUR & 4-motor rounding"
    },
    "summary": {
      "fr": "Plaqueuse industrielle de 10,1 m combinant presseur supérieur V-belt, double capacité d'encollage (pré-fusion EVA + PUR) et copiage de coins haute vitesse à 4 moteurs jusqu'à 26 m/min.",
      "ar": "ماكينة صناعية بطول 10.1 م تجمع بين حزام الضغط V-belt، نظام التغرية المزدوج (EVA + PUR) وتدوير الزوايا بأربع محركات.",
      "en": "10.1 m high-speed industrial edge bander combining V-belt pressing, dual gluing capability (EVA pre-melt + PUR), and 4-motor corner rounding."
    },
    "highlights": {
      "fr": [
        "Presseur lourd à courroie V-belt pour une finition parfaite sur laqués et mats.",
        "Double système d'encollage (pré-fusion EVA + PUR) selon vos gammes.",
        "Copiage de coins haute vitesse à 4 moteurs jusqu'à 26 m/min.",
        "Coupe en bout 30°+45°, racleurs profilés, racleur plat et double polissage."
      ],
      "ar": [
        "ضاغط حزام V-belt ثقيل لحماية الألواح الحساسة واللامعة.",
        "قدرة تغرية مزدوجة (صهر مسبق EVA + نظام PUR).",
        "تدوير زوايا عالي السرعة بـ 4 محركات حتى 26 م/دقيقة.",
        "قطع أطراف 30°+45°، كشط وتلميع مزدوج."
      ],
      "en": [
        "Heavy-duty V-belt top presser for delicate high-gloss and matte panels.",
        "Dual gluing system (EVA pre-melt + PUR) for production flexibility.",
        "High-speed 4-motor corner rounding up to 26 m/min.",
        "30°+45° end cutting, profile & flat scraping, and double buffing."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Encollage",
          "ar": "التغرية",
          "en": "Gluing"
        },
        "v": {
          "fr": "EVA Pré-fusion + PUR",
          "ar": "صهر مسبق EVA + PUR",
          "en": "EVA Pre-melt + PUR"
        }
      },
      {
        "k": {
          "fr": "Copiage coins",
          "ar": "تدوير الزوايا",
          "en": "Rounding"
        },
        "v": {
          "fr": "4 moteurs (26 m/min)",
          "ar": "4 محركات (26 م/دقيقة)",
          "en": "4 motors (26 m/min)"
        }
      },
      {
        "k": {
          "fr": "Puissance / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "32 kW / 10 100 mm",
          "ar": "32 kW / 10 100 mm",
          "en": "32 kW / 10 100 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Système de pression",
          "ar": "نظام الضغط العلوي",
          "en": "Top pressure system"
        },
        {
          "fr": "Courroie V-belt lourde sur rail et poutre acier",
          "ar": "حزام V-belt ثقيل على سكة وعارضة فولاذية",
          "en": "Heavy V-belt on steel rail and beam"
        }
      ],
      [
        {
          "fr": "Panneau / Chant",
          "ar": "اللوح / شريط الحافة",
          "en": "Panel / Edge tape"
        },
        {
          "fr": "8 – 60 mm / 0,4 – 3 mm (min. 200 × 35 mm)",
          "ar": "8–60 مم / 0.4–3 مم (أدنى مقاس 200×35 مم)",
          "en": "8–60 mm / 0.4–3 mm (min. 200 × 35 mm)"
        }
      ],
      [
        {
          "fr": "Vitesses d'avance",
          "ar": "سرعات التغذية",
          "en": "Feed speeds"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Système d'encollage",
          "ar": "نظام التغرية",
          "en": "Gluing system"
        },
        {
          "fr": "Pré-fusion (EVA) + système PUR",
          "ar": "صهر مسبق (EVA) + نظام PUR",
          "en": "Pre-melt (EVA) + PUR system"
        }
      ],
      [
        {
          "fr": "Coupe en bout / Copiage",
          "ar": "قطع الأطراف / تدوير الزوايا",
          "en": "End cutting / Corner rounding"
        },
        {
          "fr": "30° + 45° / 4 moteurs haute vitesse",
          "ar": "30° + 45° / 4 محركات تدوير زوايا سريعة",
          "en": "30° + 45° / 4 high-speed rounding motors"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "32 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "32 kW / 380 V – 3 Ph – 50 Hz",
          "en": "32 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 100 × 910 × 1 930 mm",
          "ar": "10 100 × 910 × 1 930 mm",
          "en": "10 100 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb771de.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb771de_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB771DE (10,1 m)",
          "ar": "المنظر العام — NANXING NB771DE",
          "en": "Main view — NANXING NB771DE (10.1 m)"
        }
      },
      {
        "src": "assets/images/banners/cat_edgebanding.jpg",
        "cap": {
          "fr": "Finition haute précision série NB7",
          "ar": "تشطيب عالي الدقة سلسلة NB7",
          "en": "NB7 Series precision finishing"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Système d'avance à chaîne à patins, poutre presseur & support à rouleaux",
          "ar": "نظام التغذية بسلسلة الضغط، العارضة العلوية وحامل الألواح بالبكر",
          "en": "Track-pad feed conveyor, pressure beam & extendable roller support"
        }
      }
    ]
  },
  {
    "id": "nb771me",
    "code": "NB771ME",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse V-belt grand châssis (10,96 m) – Double poste d'encollage indépendant",
      "ar": "ماكينة لصق حواف V-belt (10.96 م) – محطتا تغرية مستقلتان",
      "en": "Extended V-belt edge bander (10.96 m) – Dual independent gluing stations"
    },
    "summary": {
      "fr": "Version grand châssis de 10,96 m équipée de deux postes d'encollage indépendants (PUR bi-couleur + pré-fusion) avec double alimentation multi-pistes pour basculer entre PUR et EVA sans temps de purge.",
      "ar": "إصدار بهيكل طويل (10.96 م) يضم محطتي تغرية مستقلتين (PUR ثنائي اللون + EVA) للتبديل الفوري دون توقف للتنظيف.",
      "en": "10.96 m dual-gluing platform (dual-color PUR + pre-melt) with dual multi-channel tape feeders for instant switching between PUR and EVA."
    },
    "highlights": {
      "fr": [
        "Double station d'encollage indépendante : PUR bi-couleur + pré-fusion EVA.",
        "Double magasin multi-pistes (options 2 / 4 / 6 / 8 / 12 pistes).",
        "Presseur supérieur V-belt sur poutre acier + copiage 4 moteurs haute vitesse.",
        "Coupe en bout 30°+45°, racleurs profilés, racleur plat et double polissage."
      ],
      "ar": [
        "محطتا تغرية مستقلتان بالكامل: PUR ثنائي اللون + صهر مسبق EVA.",
        "مخزنان متعددا القنوات للشرائط لتغيير الألوان بسرعة.",
        "ضاغط V-belt علوي وتدوير زوايا بأربع محركات.",
        "كشط وتلميع مزدوج لإنتاجية مستمرة."
      ],
      "en": [
        "Two independent gluing units: dual-color PUR + fast EVA pre-melter.",
        "Dual multi-channel tape feeding (2 / 4 / 6 / 8 / 12 channels optional).",
        "V-belt top presser + 4-motor high-speed corner rounding.",
        "30°+45° end cutting, dual scraping, and double buffing."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Postes colle",
          "ar": "محطات الغراء",
          "en": "Gluing units"
        },
        "v": {
          "fr": "2 unités (PUR + EVA)",
          "ar": "وحدتان (PUR + EVA)",
          "en": "2 units (PUR + EVA)"
        }
      },
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Feed speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Longueur",
          "ar": "الطول",
          "en": "Length"
        },
        "v": {
          "fr": "10 960 mm",
          "ar": "10 960 mm",
          "en": "10 960 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Système de pression",
          "ar": "نظام الضغط العلوي",
          "en": "Top pressure system"
        },
        {
          "fr": "Courroie V-belt lourde sur rail et poutre acier",
          "ar": "حزام V-belt ثقيل على سكة وعارضة فولاذية",
          "en": "Heavy V-belt on steel rail and beam"
        }
      ],
      [
        {
          "fr": "Panneau / Chant",
          "ar": "اللوح / شريط الحافة",
          "en": "Panel / Edge tape"
        },
        {
          "fr": "8 – 60 mm / 0,4 – 3 mm (min. 200 × 35 mm)",
          "ar": "8–60 مم / 0.4–3 مم (أدنى مقاس 200×35 مم)",
          "en": "8–60 mm / 0.4–3 mm (min. 200 × 35 mm)"
        }
      ],
      [
        {
          "fr": "Vitesses d'avance",
          "ar": "سرعات التغذية",
          "en": "Feed speeds"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Postes d'encollage",
          "ar": "محطات التغرية",
          "en": "Gluing stations"
        },
        {
          "fr": "Double unité indépendante (PUR bi-couleur + pré-fusion)",
          "ar": "محطتا تغرية مستقلتان (PUR ثنائي اللون + صهر مسبق)",
          "en": "Dual independent gluing (dual-color PUR + pre-melt)"
        }
      ],
      [
        {
          "fr": "Magasins chants",
          "ar": "مخازن شرائط الحافة",
          "en": "Edge tape magazines"
        },
        {
          "fr": "2 postes multi-pistes (2 / 4 / 6 / 8 / 12 pistes)",
          "ar": "محطتا تغذية متعددة القنوات (2 / 4 / 6 / 8 / 12 مساراً)",
          "en": "2 multi-channel tape feeds (2 / 4 / 6 / 8 / 12 ch)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Dimensions",
          "ar": "القدرة الإجمالية / الأبعاد",
          "en": "Total power / Dimensions"
        },
        {
          "fr": "29,5 kW / 10 960 × 910 × 1 930 mm",
          "ar": "29.5 kW / 10 960 × 910 × 1 930 mm",
          "en": "29.5 kW / 10 960 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb771me.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb771me_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB771ME (10,96 m)",
          "ar": "المنظر العام — NANXING NB771ME",
          "en": "Main view — NANXING NB771ME (10.96 m)"
        }
      },
      {
        "src": "assets/images/banners/cat_edgebanding.jpg",
        "cap": {
          "fr": "Double encollage & multi-pistes série NB7",
          "ar": "نظام التغرية المزدوج وتغذية الشرائط",
          "en": "Dual gluing & multi-channel edge tape feeding"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Système d'avance à chaîne à patins, poutre presseur & support à rouleaux",
          "ar": "نظام التغذية بسلسلة الضغط، العارضة العلوية وحامل الألواح بالبكر",
          "en": "Track-pad feed conveyor, pressure beam & extendable roller support"
        }
      }
    ]
  },
  {
    "id": "nb771m",
    "code": "NB771M",
    "prevCode": "NB7PCGM-PC",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse V-belt Full Servo & PC – Double encollage PUR + Pré-fusion",
      "ar": "ماكينة لصق حواف V-belt سيرفو بالكامل و PC – تغرية مزدوجة",
      "en": "Full-servo PC-controlled V-belt edge bander – Dual gluing units"
    },
    "summary": {
      "fr": "Modèle phare de la série NB7 (ancien code NB7PCGM-PC) réunissant pilotage PC industriel, double poste d'encollage (PUR bi-couleur + pré-fusion), coupe en bout horizontale servo, racleur servo et détection automatique d'épaisseur.",
      "ar": "الموديل الرائد في سلسلة NB7 (الرمز السابق NB7PCGM-PC) بتحكم PC، محطتي تغرية، قطع أطراف وكشط بالسيرفو وكشف تلقائي للسمك.",
      "en": "Flagship NB7 series model (formerly NB7PCGM-PC) uniting PC control, dual gluing units, servo flat end cutting, servo scraping, and auto thickness detection."
    },
    "highlights": {
      "fr": [
        "Pilotage PC industriel complet, rappel de programmes et compatibilité MES.",
        "Double poste d'encollage (PUR bi-couleur + pré-fusion) avec double magasin servo.",
        "Coupe en bout horizontale servo + racleur servo + détection d'épaisseur.",
        "Copiage 4 moteurs haute vitesse, racleur plat 2 lames et double polissage oscillant."
      ],
      "ar": [
        "تحكم كامل بحاسوب صناعي PC جاهز للربط مع خطوط الإنتاج و MES.",
        "محطتا تغرية (PUR ثنائي اللون + EVA) ومخزنا شرائط بالسيرفو.",
        "قطع أطراف أفقي بالسيرفو، كشط بالسيرفو وكشف سمك اللوح.",
        "تدوير زوايا بأربع محركات وتلميع مزدوج متذبذب."
      ],
      "en": [
        "Full industrial PC control with instant program recall and MES readiness.",
        "Dual gluing units (dual-color PUR + pre-melt) with dual servo tape feeds.",
        "Servo flat end cutting, servo profile scraping, and auto thickness detection.",
        "4-motor corner rounding, 2-blade flat scraper, and oscillating double buffing."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Ancien code",
          "ar": "الرمز السابق",
          "en": "Previous code"
        },
        "v": {
          "fr": "NB7PCGM-PC",
          "ar": "NB7PCGM-PC",
          "en": "NB7PCGM-PC"
        }
      },
      {
        "k": {
          "fr": "Commande",
          "ar": "التحكم",
          "en": "Control"
        },
        "v": {
          "fr": "PC + Full Servo",
          "ar": "PC + Full Servo",
          "en": "PC + Full Servo"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "35,7 kW (10,96 m)",
          "ar": "35.7 kW (10.96 m)",
          "en": "35.7 kW (10.96 m)"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Référence / Ancien code",
          "ar": "المرجع / الرمز السابق",
          "en": "Model / Previous code"
        },
        {
          "fr": "NB771M (ex NB7PCGM-PC)",
          "ar": "NB771M (سابقاً NB7PCGM-PC)",
          "en": "NB771M (formerly NB7PCGM-PC)"
        }
      ],
      [
        {
          "fr": "Presseur supérieur",
          "ar": "الضاغط العلوي",
          "en": "Top presser"
        },
        {
          "fr": "Courroie V-belt sur rail et poutre acier",
          "ar": "حزام V-belt على سكة وعارضة فولاذية",
          "en": "V-belt on steel rail and beam"
        }
      ],
      [
        {
          "fr": "Panneau / Chant",
          "ar": "اللوح / شريط الحافة",
          "en": "Panel / Edge tape"
        },
        {
          "fr": "8 – 60 mm / 0,4 – 3 mm (min. 200 × 35 mm)",
          "ar": "8–60 مم / 0.4–3 مم (أدنى مقاس 200×35 مم)",
          "en": "8–60 mm / 0.4–3 mm (min. 200 × 35 mm)"
        }
      ],
      [
        {
          "fr": "Vitesses d'avance",
          "ar": "سرعات التغذية",
          "en": "Feed speeds"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Postes d'encollage",
          "ar": "محطات التغرية",
          "en": "Gluing stations"
        },
        {
          "fr": "Double unité (PUR bi-couleur + pré-fusion)",
          "ar": "محطتا تغرية (PUR ثنائي اللون + صهر مسبق)",
          "en": "Dual gluing unit (dual-color PUR + pre-melt)"
        }
      ],
      [
        {
          "fr": "Groupes servo",
          "ar": "الوحدات العاملة بالسيرفو",
          "en": "Servo units"
        },
        {
          "fr": "Coupe horizontale servo, racleur servo, détection épaisseur",
          "ar": "قطع أفقي بالسيرفو، كاشط بالسيرفو وكشف تلقائي للسمك",
          "en": "Servo end cutting, servo scraping, auto thickness detection"
        }
      ],
      [
        {
          "fr": "Commande / Puissance",
          "ar": "نظام التحكم / القدرة",
          "en": "Control / Power"
        },
        {
          "fr": "PC industriel / 35,7 kW (380 V – 50 Hz)",
          "ar": "حاسوب صناعي PC / 35.7 كيلوواط (380V – 50Hz)",
          "en": "Industrial PC / 35.7 kW (380 V – 50 Hz)"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 960 × 910 × 1 930 mm",
          "ar": "10 960 × 910 × 1 930 mm",
          "en": "10 960 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb771m.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb771m_main.jpg",
        "cap": {
          "fr": "Vue générale & schéma groupes — NANXING NB771M",
          "ar": "المنظر العام ومخطط الوحدات — NANXING NB771M",
          "en": "Main view & unit sequence — NANXING NB771M"
        }
      },
      {
        "src": "assets/images/banners/cat_edgebanding.jpg",
        "cap": {
          "fr": "Système d'alimentation multi-chants série NB7",
          "ar": "نظام تغذية الشرائط متعدد القنوات",
          "en": "Multi-channel edge tape feeding"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Système d'avance à chaîne à patins, poutre presseur & support à rouleaux",
          "ar": "نظام التغذية بسلسلة الضغط، العارضة العلوية وحامل الألواح بالبكر",
          "en": "Track-pad feed conveyor, pressure beam & extendable roller support"
        }
      }
    ]
  },
  {
    "id": "nd612dt",
    "code": "ND612DT",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-6sided",
    "catLabel": {
      "fr": "Centres de perçage 6 faces CNC",
      "ar": "مراكز التثقيب CNC سداسية الأوجه",
      "en": "CNC 6-Sided Drilling"
    },
    "subtitle": {
      "fr": "Centre de perçage CNC 6 faces – 2 blocs sup., 1 bloc inf. & ATC 6",
      "ar": "مركز تثقيب CNC سداسي الأوجه – وحدتان علويتان + وحدة سفلية + ATC 6",
      "en": "CNC 6-sided drilling center – Dual top blocks, bottom block & 6-slot ATC"
    },
    "summary": {
      "fr": "Centre de perçage CNC 6 faces haute productivité pour le lot unitaire : perçage 6 faces en une passe sans retournement, double bloc supérieur, bloc inférieur, broche ATC 6 positions et lecture code-barres.",
      "ar": "مركز تثقيب سداسي الأوجه لإنتاج الأثاث المفصّل بدقة عالية في تمريرة واحدة دون قلب اللوح مع قارئ باركود.",
      "en": "High-productivity batch-size-one 6-sided drilling center with dual top drill blocks, bottom block, 6-position ATC spindle, and barcode scanning."
    },
    "highlights": {
      "fr": [
        "Double bloc supérieur (19×2 vert. + horiz. X/Y) + bloc inférieur 9 mèches.",
        "Broche supérieure 5,5 kW avec magasin ATC 6 positions + broche inf. 3,5 kW.",
        "Vitesses rapides X/Y/Z : 135 / 75 / 30 m/min et pièces étroites dès 30 mm.",
        "Ouverture logicielle totale : MPR, DXF, BAN, BPP, PDX, XML, XXL."
      ],
      "ar": [
        "وحدتا تثقيب علويتان (38 ريشة عمودية + أفقية) + وحدة سفلية بـ 9 ريش.",
        "مغزل علوي 5.5 كيلوواط مع مخزن أدوات ATC 6 + مغزل سفلي 3.5 كيلوواط.",
        "سرعات فائقة 135 / 75 / 30 م/دقيقة ومعالجة قطع بعرض يبدأ من 30 مم.",
        "توافق مع جميع الصيغ: MPR، DXF، BPP، XML، XXL."
      ],
      "en": [
        "Dual top drilling blocks (19×2 vertical + horizontal X/Y) + 9-bit bottom block.",
        "5.5 kW top spindle with 6-slot ATC + 3.5 kW bottom spindle.",
        "Fast 135 / 75 / 30 m/min axis speeds; narrow panels down to 30 mm.",
        "Open software formats: MPR, DXF, BAN, BPP, PDX, XML, XXL."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Format panneau",
          "ar": "مقاس اللوح",
          "en": "Panel size"
        },
        "v": {
          "fr": "200–2800 × 30–1220 mm",
          "ar": "200–2800 × 30–1220 mm",
          "en": "200–2800 × 30–1220 mm"
        }
      },
      {
        "k": {
          "fr": "Vitesses X/Y/Z",
          "ar": "السرعات",
          "en": "X/Y/Z speed"
        },
        "v": {
          "fr": "135 / 75 / 30 m/min",
          "ar": "135 / 75 / 30 m/min",
          "en": "135 / 75 / 30 m/min"
        }
      },
      {
        "k": {
          "fr": "Broches & ATC",
          "ar": "المغازل",
          "en": "Spindles"
        },
        "v": {
          "fr": "5,5 kW ATC 6 + 3,5 kW",
          "ar": "5.5 kW ATC 6 + 3.5 kW",
          "en": "5.5 kW ATC 6 + 3.5 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions panneau (L × l × Ép.)",
          "ar": "أبعاد اللوح (طول × عرض × سمك)",
          "en": "Panel size (L × W × T)"
        },
        {
          "fr": "200 – 2 800 × 30 – 1 220 × 10 – 60 mm",
          "ar": "200 – 2 800 × 30 – 1 220 × 10 – 60 mm",
          "en": "200 – 2 800 × 30 – 1 220 × 10 – 60 mm"
        }
      ],
      [
        {
          "fr": "Vitesses axes (X / Y / Z)",
          "ar": "سرعات المحاور (X / Y / Z)",
          "en": "Axis speeds (X / Y / Z)"
        },
        {
          "fr": "135 / 75 / 30 m/min",
          "ar": "135 / 75 / 30 m/min",
          "en": "135 / 75 / 30 m/min"
        }
      ],
      [
        {
          "fr": "Blocs de perçage sup. / inf.",
          "ar": "وحدات التثقيب العلوية / السفلية",
          "en": "Top / bottom drilling blocks"
        },
        {
          "fr": "2 × (19V + horiz. X/Y) / 9V inf.",
          "ar": "2 × (19 عمودية + أفقية X/Y) / 9 سفلية",
          "en": "2 × (19V + horiz. X/Y) / 9V bottom"
        }
      ],
      [
        {
          "fr": "Broches de fraisage",
          "ar": "مغازل التفريز",
          "en": "Routing spindles"
        },
        {
          "fr": "5,5 kW sup. (ATC 6) + 3,5 kW inf.",
          "ar": "5.5 كيلوواط علوي (ATC 6) + 3.5 كيلوواط سفلي",
          "en": "5.5 kW top (ATC 6) + 3.5 kW bottom"
        }
      ],
      [
        {
          "fr": "Commande & Formats",
          "ar": "نظام التحكم والصيغ المدعومة",
          "en": "Control & Supported formats"
        },
        {
          "fr": "SYNTEC / Windows – MPR, DXF, BPP, XML, XXL",
          "ar": "SYNTEC / Windows – MPR, DXF, BPP, XML, XXL",
          "en": "SYNTEC / Windows – MPR, DXF, BPP, XML, XXL"
        }
      ],
      [
        {
          "fr": "Puissance totale / Dimensions",
          "ar": "القدرة الإجمالية / الأبعاد",
          "en": "Total power / Dimensions"
        },
        {
          "fr": "23,93 kW / 6 150 × 3 010 × 2 325 mm",
          "ar": "23.93 kW / 6 150 × 3 010 × 2 325 mm",
          "en": "23.93 kW / 6 150 × 3 010 × 2 325 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd612dt.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd612dt_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND612DT",
          "ar": "المنظر العام — NANXING ND612DT",
          "en": "Main view — NANXING ND612DT"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nd612dtl",
    "code": "ND612DTL",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-through-center",
    "catLabel": {
      "fr": "Centres 6 faces traversants",
      "ar": "مراكز تثقيب مستمرة CNC",
      "en": "Throughfeed 6-Sided Center"
    },
    "subtitle": {
      "fr": "Centre de perçage CNC 6 faces traversant (Throughfeed) – Flux continu & ligne",
      "ar": "مركز تثقيب CNC سداسي الأوجه بتمرير مستمر – مناسب لخطوط الإنتاج",
      "en": "Throughfeed CNC 6-sided drilling center – Continuous inline flow"
    },
    "summary": {
      "fr": "Version traversante (entrée avant / sortie arrière en ligne) conçue pour maximiser le débit en continu et s'intégrer dans une cellule automatisée avec convoyeurs, tri ou robotique.",
      "ar": "إصدار بالتمرير المستمر (دخول أمامي وخروج خلفي) لرفع الإنتاجية والربط المباشر مع السيور وخطوط الأتمتة.",
      "en": "Inline throughfeed 6-sided drilling center (front infeed / rear outfeed) engineered for continuous production and automated line integration."
    },
    "highlights": {
      "fr": [
        "Flux traversant continu (entrée avant / sortie arrière) réduisant les temps morts.",
        "Intégration directe avec convoyeurs de transfert, tri et superviseur MES.",
        "Double bloc supérieur (38 vert. + 20 horiz.) + bloc inférieur 9 mèches.",
        "Broche 5,5 kW ATC + broche inférieure 3,5 kW, axes 135 / 75 / 30 m/min."
      ],
      "ar": [
        "تدفق مستمر للقطع (دخول أمامي وخروج خلفي) لتقليص زمن الدورة.",
        "جاهز للربط المباشر مع خطوط الأتمتة ونظام MES.",
        "وحدتا تثقيب علويتان + وحدة سفلية بـ 9 ريش.",
        "مغزل 5.5 كيلوواط ATC وسرعة محاور 135 / 75 / 30 م/دقيقة."
      ],
      "en": [
        "Continuous throughfeed flow (front infeed / rear outfeed) minimizing idle time.",
        "Ready for conveyor lines, robotic sorting, and MES supervisors.",
        "Dual top blocks (38 vertical + 20 horizontal) + 9-bit bottom block.",
        "5.5 kW ATC top spindle + 3.5 kW bottom spindle at 135/75/30 m/min."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Flux pièce",
          "ar": "مسار القطع",
          "en": "Flow"
        },
        "v": {
          "fr": "Traversant (Throughfeed)",
          "ar": "تمرير مستمر (Throughfeed)",
          "en": "Throughfeed"
        }
      },
      {
        "k": {
          "fr": "Format panneau",
          "ar": "مقاس اللوح",
          "en": "Panel size"
        },
        "v": {
          "fr": "250–2800 × 50–1220 mm",
          "ar": "250–2800 × 50–1220 mm",
          "en": "250–2800 × 50–1220 mm"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "26,18 kW",
          "ar": "26.18 kW",
          "en": "26.18 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Flux de production",
          "ar": "مسار الإنتاج",
          "en": "Production flow"
        },
        {
          "fr": "Traversant (entrée avant / sortie arrière)",
          "ar": "تمرير مستمر (دخول أمامي / خروج خلفي)",
          "en": "Throughfeed (front infeed / rear outfeed)"
        }
      ],
      [
        {
          "fr": "Dimensions panneau",
          "ar": "أبعاد اللوح",
          "en": "Panel dimensions"
        },
        {
          "fr": "250 – 2 800 × 50 – 1 220 × 10 – 60 mm",
          "ar": "250 – 2 800 × 50 – 1 220 × 10 – 60 mm",
          "en": "250 – 2 800 × 50 – 1 220 × 10 – 60 mm"
        }
      ],
      [
        {
          "fr": "Vitesses axes (X / Y / Z)",
          "ar": "سرعات المحاور (X / Y / Z)",
          "en": "Axis speeds (X / Y / Z)"
        },
        {
          "fr": "135 / 75 / 30 m/min",
          "ar": "135 / 75 / 30 m/min",
          "en": "135 / 75 / 30 m/min"
        }
      ],
      [
        {
          "fr": "Blocs de perçage",
          "ar": "وحدات التثقيب",
          "en": "Drilling blocks"
        },
        {
          "fr": "Sup. : 19×2 V + X(3×4) + Y(2×4) | Inf. : 9V",
          "ar": "علوي: 19×2 عمودية + X(3×4) + Y(2×4) | سفلي: 9 عمودية",
          "en": "Top: 19×2 V + X(3×4) + Y(2×4) | Bottom: 9V"
        }
      ],
      [
        {
          "fr": "Broches de fraisage",
          "ar": "مغازل التفريز",
          "en": "Routing spindles"
        },
        {
          "fr": "5,5 kW ATC sup. + 3,5 kW inf.",
          "ar": "5.5 كيلوواط ATC علوي + 3.5 كيلوواط سفلي",
          "en": "5.5 kW ATC top + 3.5 kW bottom"
        }
      ],
      [
        {
          "fr": "Puissance totale / Dimensions",
          "ar": "القدرة الإجمالية / الأبعاد",
          "en": "Total power / Dimensions"
        },
        {
          "fr": "26,18 kW / 7 440 × 3 010 × 2 320 mm",
          "ar": "26.18 kW / 7 440 × 3 010 × 2 320 mm",
          "en": "26.18 kW / 7 440 × 3 010 × 2 320 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd612dtl.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd612dtl_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND612DTL",
          "ar": "المنظر العام — NANXING ND612DTL",
          "en": "Main view — NANXING ND612DTL"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nd612dct",
    "code": "ND612DCT",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-6sided",
    "catLabel": {
      "fr": "Centres de perçage 6 faces CNC",
      "ar": "مراكز التثقيب CNC سداسية الأوجه",
      "en": "CNC 6-Sided Drilling"
    },
    "subtitle": {
      "fr": "Centre 6 faces CNC haut de gamme – Axe C, agrégats Lamello & ATC 8+2",
      "ar": "مركز تثقيب CNC سداسي الأوجه متطور – محور C، Lamello و ATC 8+2",
      "en": "Flagship 6-sided CNC drilling center – C-axis, Lamello aggregates & ATC 8+2"
    },
    "summary": {
      "fr": "Configuration haut de gamme avec broche Axe C (ATC 2) permutable entre agrégat en croix 360° et agrégat inclinable 0–90° pour quincailleries invisibles Lamello, plus broche ATC 8 positions, 2 blocs supérieurs et 1 bloc inférieur.",
      "ar": "إصدار متطور مزود بمغزل محور C مع مجمّع 360° ومجمّع مائل 0–90° لتنفيذ مجاري Lamello والوصلات المخفية، إضافة إلى مخزن أدوات ATC 8+2.",
      "en": "Top-tier 6-sided center featuring a 5.5 kW C-axis spindle (ATC 2 with 360° crosshead & 0–90° bevel Lamello aggregate), 5.5 kW ATC 8 spindle, dual top blocks, and bottom block."
    },
    "highlights": {
      "fr": [
        "Broche 5,5 kW avec Axe C (ATC 2) : tête en croix 360° + agrégat inclinable 0–90° (Lamello).",
        "Seconde broche 5,5 kW ISO30 (18 000 tr/min) + magasin ATC 8 positions.",
        "Poutre de serrage 5,5 m + détection longueur et compensation largeur ±0,02 mm.",
        "Sortie avant ou arrière sélectionnable, table coussin d'air et SYNTEC Windows 10."
      ],
      "ar": [
        "مغزل 5.5 كيلوواط بمحور C (ATC 2): رأس متصالب 360° ومجمّع مائل 0–90° لوصلات Lamello.",
        "مغزل ثانٍ 5.5 كيلوواط (ISO30) مع مخزن أدوات آلي ATC 8.",
        "عارضة تثبيت بطول 5.5 م مع مستشعر قياس وتعويض عرض ±0.02 مم.",
        "خروج أمامي أو خلفي، طاولة هوائية ونظام SYNTEC Windows 10."
      ],
      "en": [
        "5.5 kW C-axis spindle (ATC 2): 360° 4-way crosshead + 0–90° bevel Lamello aggregate.",
        "Second 5.5 kW ISO30 spindle (18,000 rpm) with 8-slot automatic tool changer.",
        "5.5 m rigid clamp beam with board length detection and ±0.02 mm width offset.",
        "Selectable front/rear outfeed, air-float infeed table, SYNTEC Windows 10."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Broches & ATC",
          "ar": "المغازل و ATC",
          "en": "Spindles / ATC"
        },
        "v": {
          "fr": "ATC 8 + Axe C (ATC 2)",
          "ar": "ATC 8 + محور C (ATC 2)",
          "en": "8-slot ATC + C-Axis (ATC 2)"
        }
      },
      {
        "k": {
          "fr": "Quincaillerie",
          "ar": "المجاري المخفية",
          "en": "Hardware"
        },
        "v": {
          "fr": "Lamello / LogiClip / LED",
          "ar": "Lamello / LogiClip / LED",
          "en": "Lamello / LogiClip / LED"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "3 680 kg / 31,1 kW",
          "ar": "3 680 kg / 31.1 kW",
          "en": "3 680 kg / 31.1 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions panneau (L × l × Ép.)",
          "ar": "أبعاد اللوح (طول × عرض × سمك)",
          "en": "Panel size (L × W × T)"
        },
        {
          "fr": "200 – 3 000 × 30 – 1 220 (agrégat 800) × 10 – 60 mm",
          "ar": "200–3000 × 30–1220 (مجمّع 800) × 10–60 مم",
          "en": "200–3,000 × 30–1,220 (aggregate 800) × 10–60 mm"
        }
      ],
      [
        {
          "fr": "Vitesses axes (X-U / Y / Z)",
          "ar": "سرعات المحاور (X-U / Y / Z)",
          "en": "Axis speeds (X-U / Y / Z)"
        },
        {
          "fr": "135 / 75 / 30 m/min",
          "ar": "135 / 75 / 30 m/min",
          "en": "135 / 75 / 30 m/min"
        }
      ],
      [
        {
          "fr": "Blocs de perçage (5 000 tr/min)",
          "ar": "وحدات التثقيب (5000 دورة/دقيقة)",
          "en": "Drilling blocks (5,000 rpm)"
        },
        {
          "fr": "Sup. : 2 × (19V + 3×2 X + 2×2 Y) | Inf. : 9V",
          "ar": "علوي: 2 × (19 عمودية + 3×2 X + 2×2 Y) | سفلي: 9 عمودية",
          "en": "Top: 2 × (19V + 3×2 X + 2×2 Y) | Bottom: 9V"
        }
      ],
      [
        {
          "fr": "Broches supérieures",
          "ar": "المغازل العلوية",
          "en": "Top spindles"
        },
        {
          "fr": "1× 5,5 kW ATC 8 (ISO30) + 1× 5,5 kW Axe C ATC 2",
          "ar": "1× 5.5 كيلوواط ATC 8 (ISO30) + 1× 5.5 كيلوواط محور C ATC 2",
          "en": "1× 5.5 kW ATC 8 (ISO30) + 1× 5.5 kW C-Axis ATC 2"
        }
      ],
      [
        {
          "fr": "Broche inférieure",
          "ar": "المغزل السفلي",
          "en": "Bottom spindle"
        },
        {
          "fr": "3,5 kW (ER25, 18 000 tr/min)",
          "ar": "3.5 kW (ER25, 18 000 rpm)",
          "en": "3.5 kW (ER25, 18 000 rpm)"
        }
      ],
      [
        {
          "fr": "Commande & Formats",
          "ar": "نظام التحكم والصيغ المدعومة",
          "en": "Control & Supported formats"
        },
        {
          "fr": "SYNTEC Windows 10 – MPR, DXF, BAN, BPP, PDX, XML, XXL",
          "ar": "SYNTEC Windows 10 – MPR, DXF, BAN, BPP, PDX, XML, XXL",
          "en": "SYNTEC Windows 10 – MPR, DXF, BAN, BPP, PDX, XML, XXL"
        }
      ],
      [
        {
          "fr": "Aspiration / Air comprimé",
          "ar": "شفط الغبار / الهواء المضغوط",
          "en": "Dust extraction / Compressed air"
        },
        {
          "fr": "Ø200 + Ø125 mm / 0,6 – 0,7 MPa",
          "ar": "Ø200 + Ø125 mm / 0.6 – 0.7 MPa",
          "en": "Ø200 + Ø125 mm / 0.6 – 0.7 MPa"
        }
      ],
      [
        {
          "fr": "Puissance / Poids / Dimensions",
          "ar": "القدرة / الوزن / الأبعاد",
          "en": "Power / Weight / Dimensions"
        },
        {
          "fr": "31,1 kW / 3 680 kg / 6 150 × 3 840 × 2 320 mm",
          "ar": "31.1 kW / 3 680 kg / 6 150 × 3 840 × 2 320 mm",
          "en": "31.1 kW / 3 680 kg / 6 150 × 3 840 × 2 320 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd612dct.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd612dct_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND612DCT",
          "ar": "المنظر العام — NANXING ND612DCT",
          "en": "Main view — NANXING ND612DCT"
        }
      },
      {
        "src": "assets/images/machines/nd612dct_d1.jpg",
        "cap": {
          "fr": "Poutre de serrage 5,5 m & pinces haute vitesse",
          "ar": "عارضة التثبيت بطول 5.5 م والملاقط السريعة",
          "en": "5.5 m high-rigidity clamp beam & fast clamps"
        }
      },
      {
        "src": "assets/images/machines/nd612dct_d2.jpg",
        "cap": {
          "fr": "Double bloc de perçage supérieur haute vitesse",
          "ar": "وحدتا التثقيب العلويتان عاليتا السرعة",
          "en": "Dual high-speed top drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/nd612dct_d3.jpg",
        "cap": {
          "fr": "Broche Axe C + agrégats 360° & inclinable 0–90° + ATC 8",
          "ar": "محور C ومجمعات 360° والمائل 0–90° ومخزن ATC 8",
          "en": "C-axis 360°/bevel aggregates & 8-slot ATC"
        }
      },
      {
        "src": "assets/images/machines/nd612dct_d4.jpg",
        "cap": {
          "fr": "Usinage quincailleries invisibles Lamello & rainures latérales",
          "ar": "تنفيذ مجاري Lamello والوصلات المخفية",
          "en": "Lamello invisible hardware & side grooving"
        }
      },
      {
        "src": "assets/images/machines/nd612dct_d5.jpg",
        "cap": {
          "fr": "Pupitre PC industriel Windows 10 & commande SYNTEC",
          "ar": "حاسوب التحكم الصناعي Windows 10 ونظام SYNTEC",
          "en": "Windows 10 industrial PC & SYNTEC control"
        }
      }
    ]
  },
  {
    "id": "ndc402",
    "code": "NDC402",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "drill-servo-tf",
    "catL3": "",
    "catLabel": {
      "fr": "Perceuse traversante servo",
      "ar": "تثقيب مستمر بالسيرفو",
      "en": "Through-feed Drilling by Servo"
    },
    "subtitle": {
      "fr": "Perceuse multibroches CNC traversante à servomoteurs – 4 rangées + 2 côtés",
      "ar": "ماكينة تثقيب متعدد مستمر بالسيرفو – 4 صفوف سفلية وصفّان جانبيان",
      "en": "Servo-driven throughfeed multi-boring machine – 4 bottom + 2 side rows"
    },
    "summary": {
      "fr": "Perceuse multibroches traversante à positionnement servo-commandé conçue pour les moyennes et grandes séries en flux continu, avec convoyage automatique en 3 sections et blocs de perçage à changement rapide.",
      "ar": "ماكينة تثقيب متعدد مستمر بالسيرفو مخصصة للإنتاج الكمي والمتوسط بتغذية تلقائية ثلاثية المراحل ووحدات تثقيب سريعة التغيير.",
      "en": "Servo-positioned throughfeed multi-spindle boring machine built for medium and mass production with 3-stage automatic feeding and quick-change blocks."
    },
    "highlights": {
      "fr": [
        "Positionnement servo-commandé des rangées le long du bâti.",
        "Convoyage automatique à 3 sections pour production en flux continu.",
        "Blocs de perçage à changement rapide (Quick-change) entraxe 32 mm.",
        "Commande PC industriel avec logiciel d'optimisation de perçage."
      ],
      "ar": [
        "تحريك صفوف التثقيب بمحركات سيرفو لضبط سريع ودقيق.",
        "نظام تغذية أوتوماتيكي من 3 مراحل للعمل المستمر.",
        "وحدات تثقيب سريعة التغيير بمسافة قياسية 32 مم.",
        "تحكم PC صناعي مع برنامج تحسين التثقيب."
      ],
      "en": [
        "Servo-driven positioning of vertical drilling rows along the bed.",
        "Three-stage automatic feeding device for continuous throughput.",
        "Quick-change drilling blocks on standard 32 mm pitch.",
        "Industrial PC control with professional drilling optimization software."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Largeur panneau",
          "ar": "عرض اللوح",
          "en": "Panel width"
        },
        "v": {
          "fr": "250 – 2 550 mm",
          "ar": "250 – 2 550 mm",
          "en": "250 – 2 550 mm"
        }
      },
      {
        "k": {
          "fr": "Ép. / Entraxe",
          "ar": "السمك / المسافة",
          "en": "Thick / Pitch"
        },
        "v": {
          "fr": "50 mm / 32 mm",
          "ar": "50 mm / 32 mm",
          "en": "50 mm / 32 mm"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "5 200 kg / 25 kW",
          "ar": "5 200 kg / 25 kW",
          "en": "5 200 kg / 25 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Largeur panneau (min / max)",
          "ar": "عرض اللوح (أدنى / أقصى)",
          "en": "Panel width (min / max)"
        },
        {
          "fr": "250 mm / 2 550 mm",
          "ar": "250 mm / 2 550 mm",
          "en": "250 mm / 2 550 mm"
        }
      ],
      [
        {
          "fr": "Épaisseur max. / Entraxe",
          "ar": "أقصى سمك / المسافة بين الريش",
          "en": "Max thickness / Spindle pitch"
        },
        {
          "fr": "50 mm / 32 mm",
          "ar": "50 mm / 32 mm",
          "en": "50 mm / 32 mm"
        }
      ],
      [
        {
          "fr": "Profondeur perçage vert. / horiz.",
          "ar": "عمق التثقيب العمودي / الأفقي",
          "en": "Vertical / horizontal drill depth"
        },
        {
          "fr": "50 mm / 40 mm",
          "ar": "50 mm / 40 mm",
          "en": "50 mm / 40 mm"
        }
      ],
      [
        {
          "fr": "Avance / Commande",
          "ar": "التغذية / نظام التحكم",
          "en": "Feeding / Control"
        },
        {
          "fr": "Convoyage 3 sections / PC industriel",
          "ar": "تغذية من 3 مراحل / حاسوب صناعي PC",
          "en": "3-section conveyor / Industrial PC"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "25 kW (380 V – 50 Hz) / 5 200 kg",
          "ar": "25 kW (380 V – 50 Hz) / 5 200 kg",
          "en": "25 kW (380 V – 50 Hz) / 5 200 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "5 540 × 3 660 × 1 950 mm",
          "ar": "5 540 × 3 660 × 1 950 mm",
          "en": "5 540 × 3 660 × 1 950 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ndc402.pdf",
    "images": [
      {
        "src": "assets/images/machines/ndc402_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NDC402",
          "ar": "المنظر العام — NANXING NDC402",
          "en": "Main view — NANXING NDC402"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nc5714lp-std",
    "code": "NC5714LP (Standard – Sans Axe C)",
    "prevCode": "NCG4322LE",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-alul",
    "catLabel": {
      "fr": "Nesting CNC avec AL+UL",
      "ar": "خلايا Nesting مع AL+UL",
      "en": "CNC Nesting with AL+UL"
    },
    "subtitle": {
      "fr": "Cellule de Nesting CNC 4,3 × 2,2 m – AL + UL, étiquetage auto & bloc 21V",
      "ar": "خلية Nesting CNC بمقاس 4.3×2.2م – تحميل وتفريغ تلقائي وملصقات ووحدة 21 ريشة",
      "en": "4.3 × 2.2 m CNC nesting cell – AL + UL, auto-labeling & 21V drilling block"
    },
    "summary": {
      "fr": "Cellule complète de Nesting CNC grand format (4,3 × 2,2 m) : table élévatrice 3,5 t, étiquetage rotatif Honeywell en temps masqué, table à vide double couche 14 zones, broche 9 kW ISO30 (sans Axe C), ATC 12 et bloc 21V.",
      "ar": "خلية Nesting أوتوماتيكية بالكامل بمقاس 4.3×2.2م مع طاولة رفع 3.5 طن، لصق ملصقات Honeywell، طاولة تفريغ 14 منطقة ووحدة تثقيب 21 ريشة.",
      "en": "Complete 4.3 × 2.2 m automated CNC nesting cell with 3.5 t lift table, Honeywell rotary labeling, 14-zone vacuum table, 9 kW ISO30 spindle (no C-axis), 12-slot ATC, and 21V drill block."
    },
    "highlights": {
      "fr": [
        "Cycle 100 % automatisé : table élévatrice 3,5 t, étiquetage rotatif et déchargement aspiré.",
        "Table double couche 4 298 × 2 200 mm à 14 zones + 2 pompes à vide 7,5 kW.",
        "Broche 9 kW (24 000 tr/min, ISO30), magasin ATC 12 et bloc 21 mèches verticales.",
        "Axes X/Y 100 m/min, armoire climatisée, SYNTEC et logiciel d'optimisation FCC."
      ],
      "ar": [
        "دورة عمل مؤتمتة بالكامل: طاولة رفع 3.5 طن، ملصقات دوّارة وتفريغ مع شفط الغبار.",
        "طاولة تفريغ مزدوجة بـ 14 منطقة (4298×2200 مم) ومضختي تفريغ 7.5 كيلوواط.",
        "مغزل 9 كيلوواط، مخزن أدوات ATC 12 ووحدة تثقيب عمودية 21 ريشة.",
        "سرعة 100 م/دقيقة، خزانة كهربائية مكيفة ونظام SYNTEC مع برنامج FCC."
      ],
      "en": [
        "Fully automated cycle: 3.5 t lifting table, rotary labeling, dust-extracted unloading.",
        "Double-layer 4,298 × 2,200 mm 14-zone vacuum table + two 7.5 kW vacuum pumps.",
        "9 kW ISO30 spindle (24,000 rpm), 12-slot linear ATC, and 21V vertical drill block.",
        "100 m/min X/Y travel, air-conditioned electrical cabinet, SYNTEC & FCC software."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Format table",
          "ar": "مقاس الطاولة",
          "en": "Working area"
        },
        "v": {
          "fr": "4 298 × 2 200 mm (14 zones)",
          "ar": "4298 × 2200 مم (14 منطقة)",
          "en": "4,298 × 2,200 mm (14 zones)"
        }
      },
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Bloc 21V · Sans Axe C",
          "ar": "وحدة 21 ريشة · بدون محور C",
          "en": "21V block · No C-Axis"
        }
      },
      {
        "k": {
          "fr": "Vitesses X/Y/Z",
          "ar": "السرعات",
          "en": "X/Y/Z speed"
        },
        "v": {
          "fr": "100 / 100 / 20 m/min",
          "ar": "100 / 100 / 20 m/min",
          "en": "100 / 100 / 20 m/min"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Référence / Ancien code",
          "ar": "المرجع / الرمز السابق",
          "en": "Model / Previous code"
        },
        {
          "fr": "NC5714LP Standard (ex NCG4322LE)",
          "ar": "NC5714LP قياسي (سابقاً NCG4322LE)",
          "en": "NC5714LP Standard (formerly NCG4322LE)"
        }
      ],
      [
        {
          "fr": "Format utile / Table",
          "ar": "مساحة التشغيل / الطاولة",
          "en": "Working area / Table"
        },
        {
          "fr": "4 298 × 2 200 × 200 mm / 4 098 × 2 100 mm",
          "ar": "4 298 × 2 200 × 200 mm / 4 098 × 2 100 mm",
          "en": "4 298 × 2 200 × 200 mm / 4 098 × 2 100 mm"
        }
      ],
      [
        {
          "fr": "Zones de vide & Pompes",
          "ar": "مناطق التفريغ والمضخات",
          "en": "Vacuum zones & pumps"
        },
        {
          "fr": "14 zones indépendantes / 2× 7,5 kW (300 m³/h)",
          "ar": "14 منطقة تفريغ مستقلة / 2×7.5 كيلوواط (300 م³/ساعة)",
          "en": "14 independent zones / 2× 7.5 kW (300 m³/h)"
        }
      ],
      [
        {
          "fr": "Vitesses axes (X / Y / Z)",
          "ar": "سرعات المحاور (X / Y / Z)",
          "en": "Axis speeds (X / Y / Z)"
        },
        {
          "fr": "100 / 100 / 20 m/min",
          "ar": "100 / 100 / 20 m/min",
          "en": "100 / 100 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broche principale & ATC",
          "ar": "المغزل الرئيسي ومخزن الأدوات ATC",
          "en": "Main spindle & ATC"
        },
        {
          "fr": "9 kW – 24 000 tr/min (ISO30, sans Axe C) / ATC 12",
          "ar": "9 كيلوواط – 24000 دورة/دقيقة (ISO30، بدون محور C) / ATC 12",
          "en": "9 kW – 24,000 rpm (ISO30, no C-Axis) / 12-slot ATC"
        }
      ],
      [
        {
          "fr": "Groupe de perçage",
          "ar": "وحدة التثقيب",
          "en": "Drilling unit"
        },
        {
          "fr": "Bloc 21 mèches verticales (4 000 tr/min)",
          "ar": "وحدة تثقيب 21 ريشة عمودية (4000 دورة/دقيقة)",
          "en": "21-bit vertical drilling block (4,000 rpm)"
        }
      ],
      [
        {
          "fr": "Commande & Logiciels",
          "ar": "نظام التحكم والبرامج",
          "en": "Control & Software"
        },
        {
          "fr": "SYNTEC / PC Windows + FCC + armoire climatisée",
          "ar": "SYNTEC / حاسوب Windows + برنامج FCC + خزانة مكيفة",
          "en": "SYNTEC / Windows PC + FCC + air-conditioned cabinet"
        }
      ],
      [
        {
          "fr": "Puissance / Poids / Emprise",
          "ar": "القدرة / الوزن / المساحة",
          "en": "Power / Weight / Footprint"
        },
        {
          "fr": "44 kW / 8 400 kg / 15 500 × 4 600 × 2 500 mm",
          "ar": "44 kW / 8 400 kg / 15 500 × 4 600 × 2 500 mm",
          "en": "44 kW / 8 400 kg / 15 500 × 4 600 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc5714lp-std.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc5714lp_main.jpg",
        "cap": {
          "fr": "Vue générale — Cellule NC5714LP (AL + UL)",
          "ar": "المنظر العام — خلية NC5714LP",
          "en": "Main view — NC5714LP Nesting Cell (AL+UL)"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d1.jpg",
        "cap": {
          "fr": "Table élévatrice 3,5 t & étiquetage rotatif Honeywell",
          "ar": "طاولة الرفع 3.5 طن ولصق الملصقات Honeywell",
          "en": "3.5 t lifting table & Honeywell rotary labeling"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d2.jpg",
        "cap": {
          "fr": "Entraînement crémaillères hélicoïdales & servomoteurs",
          "ar": "نقل الحركة بالمسننات المائلة ومحركات السيرفو",
          "en": "Helical rack & pinion drive with servo motors"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d3.jpg",
        "cap": {
          "fr": "Table à vide double couche 14 zones & 2 pompes à vide",
          "ar": "طاولة التفريغ بـ 14 منطقة ومضختا التفريغ",
          "en": "14-zone double-layer vacuum table & dual pumps"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d4.jpg",
        "cap": {
          "fr": "Tête d'usinage : broche principale + bloc de perçage",
          "ar": "رأس التشغيل: المغزل الرئيسي ووحدة التثقيب",
          "en": "Processing head: main spindle + drilling block"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d5.jpg",
        "cap": {
          "fr": "Armoire électrique climatisée & pupitre industriel",
          "ar": "خزانة كهربائية مكيفة ولوحة تحكم صناعية",
          "en": "Air-conditioned electrical cabinet & IPC"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d6.jpg",
        "cap": {
          "fr": "Commande CNC SYNTEC & logiciel d'optimisation FCC",
          "ar": "نظام التحكم SYNTEC وبرنامج التحسين FCC",
          "en": "SYNTEC CNC control & FCC nesting software"
        }
      }
    ]
  },
  {
    "id": "nc5714lp-caxis",
    "code": "NC5714LP (Configuration Axe C)",
    "prevCode": "NCG4322LE (C-Axis)",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-alul",
    "catLabel": {
      "fr": "Nesting CNC avec AL+UL",
      "ar": "خلايا Nesting مع AL+UL",
      "en": "CNC Nesting with AL+UL"
    },
    "subtitle": {
      "fr": "Cellule de Nesting CNC 4,3 × 2,2 m – Avec Axe C (agrégats), bloc 21V & AL + UL",
      "ar": "خلية Nesting CNC بمقاس 4.3×2.2م – مع محور C للمجمّعات، وحدة 21 ريشة و AL+UL",
      "en": "4.3 × 2.2 m CNC nesting cell – With C-Axis (aggregates), 21V block & AL + UL"
    },
    "summary": {
      "fr": "Version avancée avec Axe C orientable sur la tête principale permettant le montage d'agrégats de fraisage/sciage (portes, serrures, coupes angulaires) en plus du nesting grand format 14 zones, bloc 21V et automatisation AL + UL.",
      "ar": "الإصدار المتطور المزود بمحور C دوّار لتركيب مجمّعات التفريز والقص الزاوي (الأبواب والأقفال) إضافة إلى إمكانيات Nesting الكاملة.",
      "en": "Enhanced configuration equipped with a programmable C-axis for angular aggregates (doors, lock mortises, angled grooving) on top of full AL+UL 4.3 × 2.2 m nesting."
    },
    "highlights": {
      "fr": [
        "Broche ATC avec Axe C orientable acceptant des agrégats de sciage ou fraisage.",
        "Polyvalence portes, façades profilées, usinages en bout et nesting haute cadence.",
        "Table double couche 14 zones (4 298 × 2 200 mm) + bloc 21 mèches verticales.",
        "Table élévatrice 3,5 t, étiquetage rotatif Honeywell, armoire climatisée et SYNTEC / FCC."
      ],
      "ar": [
        "مغزل ATC مع محور C قابل للتوجيه لتركيب مجمّعات القص والتفريز.",
        "مرونة عالية للأبواب والواجهات والمجاري الجانبية إضافة إلى التعشيش السريع.",
        "طاولة تفريغ 14 منطقة (4298×2200 مم) + وحدة تثقيب 21 ريشة.",
        "طاولة رفع 3.5 طن، لصق ملصقات تلقائي، خزانة مكيفة ونظام SYNTEC."
      ],
      "en": [
        "ATC spindle with programmable C-axis supporting routing/sawing aggregates.",
        "Ideal for doors, profiled fronts, side mortising, and high-speed nesting.",
        "14-zone vacuum table (4,298 × 2,200 mm) + 21V vertical drilling block.",
        "3.5 t lifting table, Honeywell rotary labeling, AC cabinet, and SYNTEC/FCC."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Option majeure",
          "ar": "الميزة الرئيسية",
          "en": "Key feature"
        },
        "v": {
          "fr": "Axe C orientable (agrégats)",
          "ar": "محور C قابل للتوجيه (للمجمّعات)",
          "en": "Rotatable C-axis (aggregates)"
        }
      },
      {
        "k": {
          "fr": "Format table",
          "ar": "مقاس الطاولة",
          "en": "Working area"
        },
        "v": {
          "fr": "4 298 × 2 200 mm (14 zones)",
          "ar": "4298 × 2200 مم (14 منطقة)",
          "en": "4,298 × 2,200 mm (14 zones)"
        }
      },
      {
        "k": {
          "fr": "Perçage / ATC",
          "ar": "التثقيب / ATC",
          "en": "Drill / ATC"
        },
        "v": {
          "fr": "Bloc 21V + ATC 12",
          "ar": "وحدة 21 ريشة + ATC 12",
          "en": "21V block + 12-slot ATC"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Référence / Ancien code",
          "ar": "المرجع / الرمز السابق",
          "en": "Model / Previous code"
        },
        {
          "fr": "NC5714LP Axe C (ex NCG4322LE C-Axis)",
          "ar": "NC5714LP محور C (سابقاً NCG4322LE C-Axis)",
          "en": "NC5714LP C-Axis (formerly NCG4322LE C-Axis)"
        }
      ],
      [
        {
          "fr": "Format utile / Table",
          "ar": "مساحة التشغيل / الطاولة",
          "en": "Working area / Table"
        },
        {
          "fr": "4 298 × 2 200 × 200 mm / 4 098 × 2 100 mm",
          "ar": "4 298 × 2 200 × 200 mm / 4 098 × 2 100 mm",
          "en": "4 298 × 2 200 × 200 mm / 4 098 × 2 100 mm"
        }
      ],
      [
        {
          "fr": "Zones de vide & Pompes",
          "ar": "مناطق التفريغ والمضخات",
          "en": "Vacuum zones & pumps"
        },
        {
          "fr": "14 zones indépendantes / 2× 7,5 kW (300 m³/h)",
          "ar": "14 منطقة تفريغ مستقلة / 2×7.5 كيلوواط (300 م³/ساعة)",
          "en": "14 independent zones / 2× 7.5 kW (300 m³/h)"
        }
      ],
      [
        {
          "fr": "Vitesses axes (X / Y / Z)",
          "ar": "سرعات المحاور (X / Y / Z)",
          "en": "Axis speeds (X / Y / Z)"
        },
        {
          "fr": "100 / 100 / 20 m/min",
          "ar": "100 / 100 / 20 m/min",
          "en": "100 / 100 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broche principale & Axe C",
          "ar": "المغزل الرئيسي ومحور C",
          "en": "Main spindle & C-Axis"
        },
        {
          "fr": "Broche ATC haute vitesse avec Axe C orientable",
          "ar": "مغزل ATC عالي السرعة مع محور C قابل للتوجيه",
          "en": "High-speed ATC spindle with rotatable C-axis"
        }
      ],
      [
        {
          "fr": "Groupe de perçage / ATC",
          "ar": "وحدة التثقيب / مخزن الأدوات ATC",
          "en": "Drilling unit / ATC"
        },
        {
          "fr": "Bloc 21V (4 000 tr/min) / ATC 12 + palpeur outil",
          "ar": "وحدة 21 ريشة (4000 دورة/دقيقة) / ATC 12 + حساس أدوات",
          "en": "21V block (4,000 rpm) / 12-slot ATC + tool probe"
        }
      ],
      [
        {
          "fr": "Automatisation AL + UL",
          "ar": "الأتمتة AL + UL",
          "en": "AL + UL Automation"
        },
        {
          "fr": "Table élévatrice 3,5 t, étiquetage rotatif, convoyeur",
          "ar": "طاولة رفع 3.5 طن، لصق ملصقات دوّار، سير تفريغ",
          "en": "3.5 t lifting table, rotary labeling, outfeed conveyor"
        }
      ],
      [
        {
          "fr": "Puissance / Poids / Emprise",
          "ar": "القدرة / الوزن / المساحة",
          "en": "Power / Weight / Footprint"
        },
        {
          "fr": "44 kW / 8 400 kg / 15 500 × 4 600 × 2 500 mm",
          "ar": "44 kW / 8 400 kg / 15 500 × 4 600 × 2 500 mm",
          "en": "44 kW / 8 400 kg / 15 500 × 4 600 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc5714lp-caxis.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc5714lp_main.jpg",
        "cap": {
          "fr": "Vue générale — NC5714LP Configuration Axe C",
          "ar": "المنظر العام — NC5714LP محور C",
          "en": "Main view — NC5714LP C-Axis Configuration"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d4.jpg",
        "cap": {
          "fr": "Tête d'usinage CNC + bloc de perçage vertical 21V",
          "ar": "رأس التشغيل ووحدة التثقيب 21 ريشة",
          "en": "CNC head + 21V vertical drilling block"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d1.jpg",
        "cap": {
          "fr": "Table élévatrice 3,5 t & étiquetage rotatif",
          "ar": "طاولة الرفع 3.5 طن ولصق الملصقات",
          "en": "3.5 t lifting table & rotary labeling"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d3.jpg",
        "cap": {
          "fr": "Table à vide 14 zones & pompes haute capacité",
          "ar": "طاولة التفريغ 14 منطقة والمضخات",
          "en": "14-zone vacuum table & dual pumps"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d5.jpg",
        "cap": {
          "fr": "Armoire électrique climatisée adaptée aux fortes chaleurs",
          "ar": "خزانة كهربائية مكيفة للمناخ الحار",
          "en": "Air-conditioned electrical cabinet"
        }
      },
      {
        "src": "assets/images/machines/nc5714lp_d6.jpg",
        "cap": {
          "fr": "Système SYNTEC & logiciel FCC",
          "ar": "نظام SYNTEC وبرنامج FCC",
          "en": "SYNTEC control & FCC software"
        }
      }
    ]
  },
  {
    "id": "nc6714lp-plus",
    "code": "NC6714LP PLUS",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-alul",
    "catLabel": {
      "fr": "Nesting CNC Double Portique",
      "ar": "Nesting CNC بالجسر المزدوج",
      "en": "Dual-Gantry CNC Nesting"
    },
    "subtitle": {
      "fr": "Cellule de Nesting CNC double portique ultra-haute productivité – 4,3 × 2,2 m",
      "ar": "خلية Nesting CNC بجسر مزدوج فائقة الإنتاجية – 4.3×2.2م",
      "en": "Ultra-high productivity dual-gantry CNC nesting cell – 4.3 × 2.2 m"
    },
    "summary": {
      "fr": "Cellule industrielle à double portique (Dual Gantry) dédiée aux usines à très forte capacité : deux portiques travaillant en parallèle sur table 4 300 × 2 200 mm à 14 zones avec chargement, étiquetage et déchargement automatiques.",
      "ar": "خلية صناعية بجسر مزدوج مخصصة للمصانع الكبرى بمغزلين يعملان بتناسق على طاولة 4300×2200 مم بـ 14 منطقة تفريغ.",
      "en": "Dual-gantry industrial nesting cell designed for high-volume factories, doubling output on a 4,300 × 2,200 mm 14-zone table with full AL+UL automation."
    },
    "highlights": {
      "fr": [
        "Architecture double portique (Dual Gantry) multipliant le rendement journalier.",
        "Double motorisation 9 kW × 2 (option 12 kW × 2) + magasin ATC 12 positions.",
        "Table grand format 4 300 × 2 200 mm à 14 zones de vide indépendantes.",
        "Ligne complète 18,8 m avec chargement auto, étiquetage et convoyeur sortie."
      ],
      "ar": [
        "بنية الجسر المزدوج لمضاعفة الإنتاجية اليومية.",
        "مغزلان 9×2 كيلوواط (خيار 12×2 كيلوواط) + مخزن أدوات ATC 12.",
        "طاولة 4300×2200 مم بـ 14 منطقة تفريغ مستقلة.",
        "خط متكامل بطول 18.8 م مع التحميل والملصقات والتفريغ التلقائي."
      ],
      "en": [
        "Dual-gantry architecture dramatically multiplying daily panel throughput.",
        "Dual 9 kW × 2 spindles (optional 12 kW × 2) + 12-slot ATC.",
        "4,300 × 2,200 mm table with 14 independent vacuum zones.",
        "Complete 18.8 m AL+UL automated line with labeling and outfeed conveyor."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Architecture",
          "ar": "البنية",
          "en": "Architecture"
        },
        "v": {
          "fr": "Double Portique (Dual Gantry)",
          "ar": "جسر مزدوج (Dual Gantry)",
          "en": "Dual Gantry"
        }
      },
      {
        "k": {
          "fr": "Broches",
          "ar": "المغازل",
          "en": "Spindles"
        },
        "v": {
          "fr": "9 kW × 2 (opt. 12 kW × 2)",
          "ar": "9×2 كيلوواط (خيار 12×2)",
          "en": "9 kW × 2 (opt. 12 kW × 2)"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "10 000 kg / 72 kW",
          "ar": "10 000 kg / 72 kW",
          "en": "10 000 kg / 72 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Architecture",
          "ar": "البنية المعمارية",
          "en": "Architecture"
        },
        {
          "fr": "Double portique haute cadence (Dual Gantry) AL + UL",
          "ar": "جسر مزدوج فائق الإنتاجية (Dual Gantry) AL + UL",
          "en": "High-output Dual Gantry AL + UL"
        }
      ],
      [
        {
          "fr": "Dimensions table / Vide",
          "ar": "أبعاد الطاولة / التفريغ",
          "en": "Table size / Vacuum"
        },
        {
          "fr": "4 300 × 2 200 mm / 14 zones indépendantes",
          "ar": "4300 × 2200 مم / 14 منطقة تفريغ مستقلة",
          "en": "4,300 × 2,200 mm / 14 independent zones"
        }
      ],
      [
        {
          "fr": "Vitesses axes (X / Y / Z)",
          "ar": "سرعات المحاور (X / Y / Z)",
          "en": "Axis speeds (X / Y / Z)"
        },
        {
          "fr": "60 / 60 / 20 m/min",
          "ar": "60 / 60 / 20 m/min",
          "en": "60 / 60 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broches / ATC",
          "ar": "المغازل / مخزن الأدوات ATC",
          "en": "Spindles / ATC"
        },
        {
          "fr": "9 kW × 2 (option 12 kW × 2) / ATC 12",
          "ar": "9×2 كيلوواط (خيار 12×2) / ATC 12",
          "en": "9 kW × 2 (opt. 12 kW × 2) / 12-slot ATC"
        }
      ],
      [
        {
          "fr": "Perçage vertical",
          "ar": "التثقيب العمودي",
          "en": "Vertical drilling"
        },
        {
          "fr": "10 / 21 mèches verticales (4 000 tr/min)",
          "ar": "10 / 21 ريشة عمودية (4000 دورة/دقيقة)",
          "en": "10 / 21 vertical bits (4,000 rpm)"
        }
      ],
      [
        {
          "fr": "Puissance / Poids net",
          "ar": "القدرة / الوزن الصافي",
          "en": "Power / Net weight"
        },
        {
          "fr": "72 kW (380 V – 50 Hz) / 10 000 kg",
          "ar": "72 kW (380 V – 50 Hz) / 10 000 kg",
          "en": "72 kW (380 V – 50 Hz) / 10 000 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "18 800 × 3 960 × 2 500 mm",
          "ar": "18 800 × 3 960 × 2 500 mm",
          "en": "18 800 × 3 960 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc6714lp-plus.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc6714lp_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC6714LP PLUS",
          "ar": "المنظر العام — NANXING NC6714LP PLUS",
          "en": "Main view — NANXING NC6714LP PLUS"
        }
      },
      {
        "src": "assets/images/machines/det_nest_1.jpg",
        "cap": {
          "fr": "Table à vide multi-zones & chargement automatique",
          "ar": "طاولة التفريغ متعددة المناطق والتحميل التلقائي",
          "en": "Multi-zone vacuum table & auto loading"
        }
      },
      {
        "src": "assets/images/machines/det_nest_2.jpg",
        "cap": {
          "fr": "Tête CNC ATC, étiquetage & convoyeur de sortie",
          "ar": "رأس CNC وملصقات تلقائية وسير التفريغ",
          "en": "ATC CNC head, labeling & outfeed conveyor"
        }
      }
    ]
  },
  {
    "id": "npc330-smart",
    "code": "NPC330-Smart",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-front",
    "catLabel": {
      "fr": "Scie CNC intelligente robotisée",
      "ar": "منشار ألواح CNC ذكي بالروبوت",
      "en": "Smart Robotic Panel Saw"
    },
    "subtitle": {
      "fr": "Scie à panneaux CNC robotisée – Découpe longitudinale/transversale & étiquetage auto",
      "ar": "منشار ألواح CNC بالروبوت – تقطيع طولي وعرضي ولصق ملصقات تلقائي",
      "en": "Robotic CNC panel dividing saw – Fully automatic cutting & labeling"
    },
    "summary": {
      "fr": "Combinaison complète d'un robot à ventouses et d'une scie CNC : chargement, découpe longitudinale/transversale et étiquetage automatique jusqu'à 1 500 pièces par équipe.",
      "ar": "دمج متكامل بين الروبوت ومنشار الألواح CNC للتقطيع الطولي والعرضي ولصق الملصقات التلقائي حتى 1500 قطعة في الوردية.",
      "en": "Complete integration of a vacuum-cup robot and CNC panel saw for automatic ripping, cross-cutting, and labeling up to 1,500 parts per shift."
    },
    "highlights": {
      "fr": [
        "Robot industriel à ventouses : manutention et retournement automatiques.",
        "Étiquetage automatique en ligne, cadence jusqu'à 1 500 pièces/équipe.",
        "Chariot rapide 90 / 120 m/min et 8 pinces pneumatiques (85 m/min).",
        "Intégrable en parallèle dans un îlot de coupe connecté."
      ],
      "ar": [
        "روبوت صناعي بالشفط للمناولة والتدوير التلقائي.",
        "لصق ملصقات تلقائي بقدرة تصل إلى 1500 قطعة في الوردية.",
        "سرعة عربة 90 / 120 م/دقيقة مع 8 ملاقط هوائية.",
        "قابل للدمج في محطة تقطيع ذكية متعددة الآلات."
      ],
      "en": [
        "Vacuum-cup robotic transfer and automatic panel rotation.",
        "Automatic labeling with up to 1,500 parts cut per shift.",
        "90 / 120 m/min saw carriage and 8 pneumatic clamps (85 m/min).",
        "Scalable in parallel with automated conveying systems."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cutting"
        },
        "v": {
          "fr": "2 800 × 30 mm",
          "ar": "2 800 × 30 mm",
          "en": "2 800 × 30 mm"
        }
      },
      {
        "k": {
          "fr": "Cadence",
          "ar": "الإنتاجية",
          "en": "Output"
        },
        "v": {
          "fr": "1 500 pcs / équipe",
          "ar": "1500 قطعة / وردية",
          "en": "1,500 pcs / shift"
        }
      },
      {
        "k": {
          "fr": "Puissance / Poids",
          "ar": "القدرة / الوزن",
          "en": "Power / Weight"
        },
        "v": {
          "fr": "35 kW / 6 500 kg",
          "ar": "35 kW / 6 500 kg",
          "en": "35 kW / 6 500 kg"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "2 800 mm / 30 mm",
          "ar": "2 800 mm / 30 mm",
          "en": "2 800 mm / 30 mm"
        }
      ],
      [
        {
          "fr": "Moteur scie principale / inciseur",
          "ar": "محرك المنشار الرئيسي / محرك التحزيز",
          "en": "Main saw / scoring motor"
        },
        {
          "fr": "7,5 kW / 2,2 kW",
          "ar": "7.5 kW / 2.2 kW",
          "en": "7.5 kW / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot (aller / retour)",
          "ar": "سرعة عربة المنشار (تقدم / رجوع)",
          "en": "Saw carriage speed (fwd / ret)"
        },
        {
          "fr": "90 / 120 m/min",
          "ar": "90 / 120 m/min",
          "en": "90 / 120 m/min"
        }
      ],
      [
        {
          "fr": "Vitesse pousseur / Pinces",
          "ar": "سرعة الدافع / الملاقط",
          "en": "Pusher speed / grippers"
        },
        {
          "fr": "85 m/min / 8 unités",
          "ar": "85 م/دقيقة / 8 ملاقط",
          "en": "85 m/min / 8 units"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "35 kW (380 V / 50 Hz) / 6 500 kg",
          "ar": "35 kW (380 V / 50 Hz) / 6 500 kg",
          "en": "35 kW (380 V / 50 Hz) / 6 500 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 260 × 10 000 × 4 000 mm",
          "ar": "11 260 × 10 000 × 4 000 mm",
          "en": "11 260 × 10 000 × 4 000 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npc330-smart.pdf",
    "images": [
      {
        "src": "assets/images/machines/npc330smart_main.jpg",
        "cap": {
          "fr": "Unité CNC — NANXING NPC330-Smart",
          "ar": "المنشار الذكي — NPC330-Smart",
          "en": "CNC Unit — NANXING NPC330-Smart"
        }
      },
      {
        "src": "assets/images/machines/npc330smart_d1.jpg",
        "cap": {
          "fr": "Îlot multi-machines robotisé NPC330-Smart",
          "ar": "خط إنتاج متكامل متعدد الآلات NPC330-Smart",
          "en": "Multi-machine robotic workstation NPC330-Smart"
        }
      },
      {
        "src": "assets/images/machines/npc330smart_d2.jpg",
        "cap": {
          "fr": "Préhension robotisée par ventouses",
          "ar": "مناولة روبوتية بالشفط الهوائي",
          "en": "Robotic vacuum-cup transfer"
        }
      },
      {
        "src": "assets/images/machines/npc330smart_d3.jpg",
        "cap": {
          "fr": "Étiquetage automatique intégré",
          "ar": "لصق الملصقات التلقائي المدمج",
          "en": "Integrated automatic labeling"
        }
      }
    ]
  },
  {
    "id": "nzh3825d",
    "code": "NZH3825D",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-angular",
    "catLabel": {
      "fr": "Scie angulaire CNC",
      "ar": "منشار زاوية مزدوج CNC",
      "en": "Angular Dividing Saw"
    },
    "subtitle": {
      "fr": "Scie angulaire CNC à double pousseur – Coupe longitudinale & transversale 120 mm",
      "ar": "منشار زاوية طولي وعرضي مزدوج – ارتفاع قص 120 مم",
      "en": "Angular CNC panel saw – Synchronized ripping & cross-cutting (120 mm)"
    },
    "summary": {
      "fr": "Scie angulaire industrielle de 18 tonnes à double pousseur indépendant réalisant simultanément le délignage et la coupe transversale sur piles de 120 mm avec broyage automatique des chutes.",
      "ar": "منشار زاوية صناعي ضخم بوزن 18 طن ينفذ القص الطولي والعرضي بالتزامن مع تقطيع وجمع الفضلات تلقائياً.",
      "en": "Heavy 18-ton angular beam saw with independent twin pushers for synchronized ripping and cross-cutting up to 120 mm stack height."
    },
    "highlights": {
      "fr": [
        "Coupe longitudinale et transversale synchronisée à double pousseur indépendant.",
        "Double moteur principal 18,5 kW × 2 (option 22 kW × 2) + hauteur 120 mm.",
        "Broyage et évacuation automatique des chutes (retourneur auto en option).",
        "Chariot rapide 100 / 120 m/min et 7 + (8+2) pinces pneumatiques."
      ],
      "ar": [
        "قص طولي وعرضي متزامن بدافعين مستقلين.",
        "محركان رئيسيان 18.5×2 كيلوواط (خيار 22×2) وارتفاع قص 120 مم.",
        "تقطيع وجمع تلقائي للفضلات مع خيار التدوير الآلي.",
        "سرعة عربة 100 / 120 م/دقيقة."
      ],
      "en": [
        "Synchronized ripping and cross-cutting with independent twin pushers.",
        "Dual 18.5 kW × 2 main motors (optional 22 kW × 2), 120 mm max cut.",
        "Automatic off-cut chopping & collection (auto turning device optional).",
        "100 / 120 m/min saw carriage speed."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "3 800 × 120 mm",
          "ar": "3 800 × 120 mm",
          "en": "3 800 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Moteurs",
          "ar": "المحركات",
          "en": "Motors"
        },
        "v": {
          "fr": "18,5 kW × 2 (opt. 22×2)",
          "ar": "18.5×2 كيلوواط (خيار 22×2)",
          "en": "18.5 kW × 2 (opt. 22×2)"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "18 000 kg / 70,3 kW",
          "ar": "18 000 kg / 70.3 kW",
          "en": "18 000 kg / 70.3 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "3 800 mm / 120 mm",
          "ar": "3 800 mm / 120 mm",
          "en": "3 800 mm / 120 mm"
        }
      ],
      [
        {
          "fr": "Moteurs scies principales / inciseur",
          "ar": "محركات المناشير الرئيسية / التحزيز",
          "en": "Main saw motors / scoring"
        },
        {
          "fr": "18,5 kW × 2 (opt. 22 kW) / 2,2 kW",
          "ar": "18.5×2 كيلوواط (خيار 22) / 2.2 كيلوواط",
          "en": "18.5 kW × 2 (opt. 22 kW) / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot (aller / retour)",
          "ar": "سرعة عربة المنشار (تقدم / رجوع)",
          "en": "Saw carriage speed (fwd / ret)"
        },
        {
          "fr": "100 / 120 m/min",
          "ar": "100 / 120 m/min",
          "en": "100 / 120 m/min"
        }
      ],
      [
        {
          "fr": "Vitesses pousseurs / Pinces",
          "ar": "سرعات الدافعين / الملاقط",
          "en": "Twin pushers speed / grippers"
        },
        {
          "fr": "85 & 52 m/min / 7 + (8+2) pinces",
          "ar": "85 و 52 م/دقيقة / 7 + (8+2) ملقط",
          "en": "85 & 52 m/min / 7 + (8+2) clamps"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "70,3 kW (380 V / 50 Hz) / 18 000 kg",
          "ar": "70.3 kW (380 V / 50 Hz) / 18 000 kg",
          "en": "70.3 kW (380 V / 50 Hz) / 18 000 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "13 384 × 7 300 × 2 020 mm",
          "ar": "13 384 × 7 300 × 2 020 mm",
          "en": "13 384 × 7 300 × 2 020 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nzh3825d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nzh3825d_main.jpg",
        "cap": {
          "fr": "Vue générale — Scie angulaire NZH3825D",
          "ar": "المنظر العام — NZH3825D",
          "en": "Main view — Angular Saw NZH3825D"
        }
      },
      {
        "src": "assets/images/machines/nzh3825d_d1.jpg",
        "cap": {
          "fr": "Hauteur de coupe en pile jusqu'à 120 mm",
          "ar": "ارتفاع قص الرزمة حتى 120 مم",
          "en": "Max 120 mm cutting stack height"
        }
      },
      {
        "src": "assets/images/machines/nzh3825d_d2.jpg",
        "cap": {
          "fr": "Schéma coupe longitudinale & transversale double pousseur",
          "ar": "مخطط القص الطولي والعرضي المزدوج",
          "en": "Independent twin-pusher layout"
        }
      },
      {
        "src": "assets/images/machines/nzh3825d_d3.jpg",
        "cap": {
          "fr": "Dispositif de retournement automatique (option)",
          "ar": "جهاز التدوير التلقائي (اختياري)",
          "en": "Automatic turning device (option)"
        }
      },
      {
        "src": "assets/images/machines/nzh3825d_d4.jpg",
        "cap": {
          "fr": "Tronçonnage et évacuation automatique des chutes",
          "ar": "تقطيع وجمع الفضلات تلقائياً",
          "en": "Automatic off-cut chopping & collecting"
        }
      }
    ]
  },
  {
    "id": "npl738dr",
    "code": "NPL738DR",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-rear",
    "catLabel": {
      "fr": "Scie CNC chargement arrière",
      "ar": "منشار CNC تغذية خلفية",
      "en": "Rear Feed Beam Saw"
    },
    "subtitle": {
      "fr": "Scie CNC chargement arrière double pousseur – Table 4 colonnes sans fosse (3 780 mm)",
      "ar": "منشار CNC تغذية خلفية بدافعين مستقلين – طاولة 4 أعمدة بدون حفرة",
      "en": "Rear-feed twin-pusher CNC beam saw – 4-column pit-free lift table (3,780 mm)"
    },
    "summary": {
      "fr": "Scie CNC à chargement arrière par table élévatrice 4 colonnes sans fosse et double pousseur indépendant (10+2 pinces), combinant 120 mm de hauteur de coupe et chariot 100 / 120 m/min.",
      "ar": "منشار CNC بتغذية خلفية عبر طاولة رفع 4 أعمدة بدون حفرة ودافعين مستقلين (10+2 ملقط) لقص رزم حتى 120 مم.",
      "en": "High-speed rear-feed CNC beam saw with 4-column pit-free lifting table, independent twin pushers (10+2 clamps), and 120 mm cutting height."
    },
    "highlights": {
      "fr": [
        "Double pousseur indépendant (85 / 52 m/min) à 10+2 pinces.",
        "Table élévatrice 4 colonnes sans fosse (Pit-free lift table).",
        "Chariot 100 / 120 m/min, moteur 18,5 kW et hauteur de coupe 120 mm.",
        "Enceinte grillagée périmétrique et 3 tables avant à coussin d'air."
      ],
      "ar": [
        "دافعان مستقلان (85 / 52 م/دقيقة) مع 10+2 ملقط.",
        "طاولة رفع خلفية بـ 4 أعمدة بدون الحاجة لحفرة أرضية.",
        "عربة بسرعة 100 / 120 م/دقيقة ومحرك 18.5 كيلوواط.",
        "سياج أمان محيطي و3 طاولات هوائية أمامية."
      ],
      "en": [
        "Independent twin pushers (85 / 52 m/min) with 10+2 pneumatic grippers.",
        "Four-column pit-free rear lifting table for easy installation.",
        "100 / 120 m/min saw carriage, 18.5 kW main motor, 120 mm stack height.",
        "Full perimeter safety fencing and 3 air-float front tables."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "3 780 × 120 mm",
          "ar": "3 780 × 120 mm",
          "en": "3 780 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Pousseurs",
          "ar": "الدفع",
          "en": "Pushers"
        },
        "v": {
          "fr": "Double pousseur (10+2)",
          "ar": "دافع مزدوج (10+2)",
          "en": "Twin pusher (10+2)"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "9 300 kg / 38,5 kW",
          "ar": "9 300 kg / 38.5 kW",
          "en": "9 300 kg / 38.5 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "3 780 mm / 120 mm",
          "ar": "3 780 mm / 120 mm",
          "en": "3 780 mm / 120 mm"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW / 2,2 kW",
          "ar": "18.5 kW / 2.2 kW",
          "en": "18.5 kW / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot (aller / retour)",
          "ar": "سرعة عربة المنشار (تقدم / رجوع)",
          "en": "Saw carriage speed (fwd / ret)"
        },
        {
          "fr": "100 / 120 m/min",
          "ar": "100 / 120 m/min",
          "en": "100 / 120 m/min"
        }
      ],
      [
        {
          "fr": "Vitesses pousseurs / Pinces",
          "ar": "سرعات الدافعين / الملاقط",
          "en": "Twin pushers speed / grippers"
        },
        {
          "fr": "85 & 52 m/min / 10 + 2 unités",
          "ar": "85 و 52 م/دقيقة / 10 + 2 ملقط",
          "en": "85 & 52 m/min / 10 + 2 units"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "38,5 kW (380 V / 50 Hz) / 9 300 kg",
          "ar": "38.5 kW (380 V / 50 Hz) / 9 300 kg",
          "en": "38.5 kW (380 V / 50 Hz) / 9 300 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "12 000 × 8 830 × 1 820 mm",
          "ar": "12 000 × 8 830 × 1 820 mm",
          "en": "12 000 × 8 830 × 1 820 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npl738dr.pdf",
    "images": [
      {
        "src": "assets/images/machines/npl738dr_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPL738DR",
          "ar": "المنظر العام — NANXING NPL738DR",
          "en": "Main view — NANXING NPL738DR"
        }
      },
      {
        "src": "assets/images/machines/npl738dr_d1.jpg",
        "cap": {
          "fr": "Double pousseur indépendant 10+2 pinces",
          "ar": "الدافع المزدوج المستقل",
          "en": "Independent twin-pusher system"
        }
      },
      {
        "src": "assets/images/machines/npl738dr_d2.jpg",
        "cap": {
          "fr": "Table élévatrice 4 colonnes sans fosse",
          "ar": "طاولة الرفع ذات 4 أعمدة بدون حفرة",
          "en": "Four-column pit-free lifting table"
        }
      }
    ]
  },
  {
    "id": "npl380d",
    "code": "NPL380D",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-rear",
    "catLabel": {
      "fr": "Scie CNC chargement arrière",
      "ar": "منشار CNC تغذية خلفية",
      "en": "Rear Feed Beam Saw"
    },
    "subtitle": {
      "fr": "Scie CNC chargement arrière double pousseur – 3 800 mm (opt. NPL440D 4 400 mm)",
      "ar": "منشار CNC تغذية خلفية بدافعين مستقلين – 3800 مم (خيار NPL440D)",
      "en": "Rear-feed twin-pusher CNC beam saw – 3,800 mm (opt. NPL440D 4,400 mm)"
    },
    "summary": {
      "fr": "Scie CNC industrielle à chargement arrière 3 660 × 2 440 mm, double pousseur indépendant (10+2 pinces), table 4 colonnes sans fosse et option levage servo pour rainurage.",
      "ar": "منشار CNC صناعي بتغذية خلفية حتى 3660×2440 مم بدافعين مستقلين وطاولة 4 أعمدة بدون حفرة وخيار التحزيز بالسيرفو.",
      "en": "Heavy-duty rear-feed CNC beam saw handling 3,660 × 2,440 mm stacks with independent twin pushers, 4-column pit-free lift table, and optional servo grooving."
    },
    "highlights": {
      "fr": [
        "Double pousseur indépendant (Twin Program Fence & Twin Pusher).",
        "Chargement arrière jusqu'à 3 660 × 2 440 mm sur table sans fosse.",
        "Chariot 100 / 120 m/min, moteur 18,5 kW (opt. 22 kW) et coupe 120 mm.",
        "Option NPL440D (4 400 mm) et option levage servo de la lame principale."
      ],
      "ar": [
        "دافعان مستقلان لتقطيع متوازٍ عالي الكفاءة.",
        "تغذية خلفية حتى 3660×2440 مم بدون حفرة.",
        "عربة 100 / 120 م/دقيقة ومحرك 18.5 كيلوواط (خيار 22 كيلوواط).",
        "خيار NPL440D بطول 4400 مم وخيار التحزيز بالسيرفو."
      ],
      "en": [
        "Independent twin program fence & twin pusher (10+2 clamps).",
        "Rear lifting table up to 3,660 × 2,440 mm (pit-free 4-column).",
        "100 / 120 m/min saw carriage, 18.5 kW (22 kW opt.), 120 mm stack.",
        "Optional NPL440D (4,400 mm) and main saw servo lifting for grooving."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "3 800 × 120 mm",
          "ar": "3 800 × 120 mm",
          "en": "3 800 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Format arrière",
          "ar": "التغذية الخلفية",
          "en": "Rear infeed"
        },
        "v": {
          "fr": "3 660 × 2 440 mm",
          "ar": "3 660 × 2 440 mm",
          "en": "3 660 × 2 440 mm"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "11 060–12 000 kg / 40 kW",
          "ar": "11 060–12 000 kg / 40 kW",
          "en": "11 060–12 000 kg / 40 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "3 800 mm / 120 mm (NPL440D : 4 400 mm)",
          "ar": "3 800 mm / 120 mm (NPL440D : 4 400 mm)",
          "en": "3 800 mm / 120 mm (NPL440D : 4 400 mm)"
        }
      ],
      [
        {
          "fr": "Format max. chargement arrière",
          "ar": "أقصى مقاس تغذية خلفية",
          "en": "Max rear loading size"
        },
        {
          "fr": "3 660 × 2 440 mm (axial) / 3 660 × 2 200 mm (latéral)",
          "ar": "3660 × 2440 مم (محوري) / 3660 × 2200 مم (جانبي)",
          "en": "3,660 × 2,440 mm (axial) / 3,660 × 2,200 mm (side)"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW (opt. 22 kW) / 2,2 kW",
          "ar": "18.5 كيلوواط (خيار 22) / 2.2 كيلوواط",
          "en": "18.5 kW (opt. 22 kW) / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot / Pousseurs",
          "ar": "سرعة العربة / الدافعين",
          "en": "Carriage / twin pushers speed"
        },
        {
          "fr": "100–120 m/min / 85 & 52 m/min (10+2 pinces)",
          "ar": "100–120 م/دقيقة / 85 و 52 م/دقيقة (10+2 ملقط)",
          "en": "100–120 m/min / 85 & 52 m/min (10+2 clamps)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "40 kW (380 V / 50 Hz) / 11 060 – 12 000 kg",
          "ar": "40 kW (380 V / 50 Hz) / 11 060 – 12 000 kg",
          "en": "40 kW (380 V / 50 Hz) / 11 060 – 12 000 kg"
        }
      ],
      [
        {
          "fr": "Encombrement (axial)",
          "ar": "الأبعاد (تغذية محورية)",
          "en": "Footprint (axial loading)"
        },
        {
          "fr": "13 384 × 6 700 × 2 000 mm",
          "ar": "13 384 × 6 700 × 2 000 mm",
          "en": "13 384 × 6 700 × 2 000 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npl380d.pdf",
    "images": [
      {
        "src": "assets/images/machines/npl380d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPL380D",
          "ar": "المنظر العام — NANXING NPL380D",
          "en": "Main view — NANXING NPL380D"
        }
      },
      {
        "src": "assets/images/machines/npl380d_d1.jpg",
        "cap": {
          "fr": "Double pousseur indépendant & pinces",
          "ar": "الدافع المزدوج المستقل",
          "en": "Independent twin pushers"
        }
      },
      {
        "src": "assets/images/machines/npl380d_d2.jpg",
        "cap": {
          "fr": "Table élévatrice 4 colonnes sans fosse",
          "ar": "طاولة الرفع ذات 4 أعمدة بدون حفرة",
          "en": "Four-column pit-free lift table"
        }
      }
    ]
  },
  {
    "id": "npl380ds",
    "code": "NPL380DS",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-rear",
    "catLabel": {
      "fr": "Scie CNC chargement arrière",
      "ar": "منشار CNC تغذية خلفية",
      "en": "Rear Feed Beam Saw"
    },
    "subtitle": {
      "fr": "Scie CNC chargement arrière double pousseur – Grande hauteur de coupe 165 mm",
      "ar": "منشار CNC تغذية خلفية بدافعين – ارتفاع قص فائق 165 مم",
      "en": "Heavy rear-feed twin-pusher CNC beam saw – 165 mm extra cutting height"
    },
    "summary": {
      "fr": "Déclinaison très haute capacité de la NPL380D portant la hauteur de coupe en pile à 165 mm, associée au double pousseur indépendant et à la table élévatrice arrière 4 colonnes sans fosse.",
      "ar": "إصدار معزز من NPL380D يرفع ارتفاع قص الرزم إلى 165 مم مع دافعين مستقلين وطاولة رفع خلفية بدون حفرة.",
      "en": "High-stack variant of the NPL380D increasing max cutting height to 165 mm with independent twin pushers and 4-column pit-free lifting table."
    },
    "highlights": {
      "fr": [
        "Hauteur de coupe exceptionnelle de 165 mm pour piles épaisses.",
        "Double pousseur indépendant (10+2 pinces) à 85 / 52 m/min.",
        "Table élévatrice arrière 4 colonnes sans fosse (3 660 × 2 440 mm).",
        "Chariot 100 / 120 m/min et motorisation renforcée (opt. 22 kW)."
      ],
      "ar": [
        "ارتفاع قص فائق 165 مم لزيادة عدد الألواح في كل دورة.",
        "دافعان مستقلان مع 10+2 ملقط.",
        "طاولة رفع خلفية 4 أعمدة بدون حفرة.",
        "سرعة عربة 100 / 120 م/دقيقة ومحرك معزز."
      ],
      "en": [
        "165 mm extra stack cutting height for maximum output per cycle.",
        "Independent twin pushers with 10+2 pneumatic grippers.",
        "4-column pit-free lifting table (up to 3,660 × 2,440 mm).",
        "100 / 120 m/min saw carriage and heavy-duty drive."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Hauteur coupe",
          "ar": "ارتفاع القص",
          "en": "Cut height"
        },
        "v": {
          "fr": "165 mm (long. 3 800 mm)",
          "ar": "165 مم (طول 3800 مم)",
          "en": "165 mm (length 3,800 mm)"
        }
      },
      {
        "k": {
          "fr": "Pousseurs",
          "ar": "الدفع",
          "en": "Pushers"
        },
        "v": {
          "fr": "Double pousseur (10+2)",
          "ar": "دافع مزدوج (10+2)",
          "en": "Twin pusher (10+2)"
        }
      },
      {
        "k": {
          "fr": "Chargement",
          "ar": "التغذية",
          "en": "Infeed"
        },
        "v": {
          "fr": "Arrière 4 colonnes sans fosse",
          "ar": "تغذية خلفية 4 أعمدة بدون حفرة",
          "en": "Rear 4-column pit-free"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "3 800 mm / 165 mm",
          "ar": "3 800 mm / 165 mm",
          "en": "3 800 mm / 165 mm"
        }
      ],
      [
        {
          "fr": "Format max. chargement arrière",
          "ar": "أقصى مقاس تغذية خلفية",
          "en": "Max rear loading size"
        },
        {
          "fr": "3 660 × 2 440 mm",
          "ar": "3 660 × 2 440 mm",
          "en": "3 660 × 2 440 mm"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 – 22 kW / 2,2 kW",
          "ar": "18.5 – 22 kW / 2.2 kW",
          "en": "18.5 – 22 kW / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot / Pousseurs",
          "ar": "سرعة العربة / الدافعين",
          "en": "Carriage / twin pushers speed"
        },
        {
          "fr": "100–120 m/min / 85 & 52 m/min",
          "ar": "100–120 m/min / 85 & 52 m/min",
          "en": "100–120 m/min / 85 & 52 m/min"
        }
      ],
      [
        {
          "fr": "Pinces / Alimentation",
          "ar": "الملاقط / التغذية الكهربائية",
          "en": "Grippers / Power supply"
        },
        {
          "fr": "10 + 2 unités / 380 V – 3 Ph – 50 Hz",
          "ar": "10 + 2 ملقط / 380V – 3Ph – 50Hz",
          "en": "10 + 2 units / 380 V – 3 Ph – 50 Hz"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npl380ds.pdf",
    "images": [
      {
        "src": "assets/images/machines/npl380d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPL380DS",
          "ar": "المنظر العام — NANXING NPL380DS",
          "en": "Main view — NANXING NPL380DS"
        }
      },
      {
        "src": "assets/images/machines/det_rear_1.jpg",
        "cap": {
          "fr": "Table élévatrice arrière & chargement de piles",
          "ar": "طاولة الرفع الخلفية وتغذية الرزم",
          "en": "Rear lifting table & stack infeed"
        }
      },
      {
        "src": "assets/images/machines/det_rear_2.jpg",
        "cap": {
          "fr": "Pinces pneumatiques & chariot de scie servo",
          "ar": "الملاقط الهوائية وعربة المنشار السيرفو",
          "en": "Pneumatic grippers & servo saw carriage"
        }
      }
    ]
  },
  {
    "id": "npl330hg",
    "code": "NPL330HG",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-rear",
    "catLabel": {
      "fr": "Scie CNC chargement arrière",
      "ar": "منشار CNC تغذية خلفية",
      "en": "Rear Feed Beam Saw"
    },
    "subtitle": {
      "fr": "Scie CNC chargement arrière table sans fosse – 3 270 mm (opt. NPL380HG)",
      "ar": "منشار CNC تغذية خلفية بطاولة بدون حفرة – 3270 مم (خيار NPL380HG)",
      "en": "Rear-feed CNC beam saw with pit-free lift table – 3,270 mm (opt. NPL380HG)"
    },
    "summary": {
      "fr": "Scie à panneaux CNC à chargement arrière par table élévatrice 4 colonnes sans fosse pour piles de 3 100 × 2 440 mm (hauteur 120 mm). Déclinaison 3 800 mm NPL380HG disponible.",
      "ar": "منشار CNC بتغذية خلفية عبر طاولة 4 أعمدة بدون حفرة لألواح 3100×2440 مم وارتفاع 120 مم، مع خيار NPL380HG.",
      "en": "Rear-feed CNC panel saw with 4-column pit-free lifting table for 3,100 × 2,440 mm stacks (120 mm cut). Optional 3,800 mm NPL380HG available."
    },
    "highlights": {
      "fr": [
        "Table élévatrice arrière 4 colonnes sans fosse (3 100 × 2 440 mm).",
        "Hauteur de coupe 120 mm, moteur 18,5 kW (opt. 22 kW) + inciseur 2,2 kW.",
        "Chariot 90 / 120 m/min et 10 pinces pneumatiques (85 m/min).",
        "Version longue NPL380HG (coupe 3 800 mm, chargement 3 660 × 2 440 mm)."
      ],
      "ar": [
        "طاولة رفع خلفية 4 أعمدة بدون حفرة (3100×2440 مم).",
        "ارتفاع قص 120 مم ومحرك 18.5 كيلوواط (خيار 22 كيلوواط).",
        "عربة 90 / 120 م/دقيقة مع 10 ملاقط هوائية.",
        "إصدار طويل NPL380HG بطول قص 3800 مم."
      ],
      "en": [
        "4-column pit-free lifting table (up to 3,100 × 2,440 mm).",
        "120 mm stack height, 18.5 kW (22 kW opt.) + 2.2 kW scoring motor.",
        "90 / 120 m/min saw carriage and 10 pneumatic grippers (85 m/min).",
        "Extended NPL380HG version (3,800 mm cut, 3,660 × 2,440 mm stack)."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "3 270 × 120 mm",
          "ar": "3 270 × 120 mm",
          "en": "3 270 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Format arrière",
          "ar": "التغذية الخلفية",
          "en": "Rear infeed"
        },
        "v": {
          "fr": "3 100 × 2 440 mm",
          "ar": "3 100 × 2 440 mm",
          "en": "3 100 × 2 440 mm"
        }
      },
      {
        "k": {
          "fr": "Poids net",
          "ar": "الوزن الصافي",
          "en": "Net weight"
        },
        "v": {
          "fr": "11 700 kg",
          "ar": "11 700 kg",
          "en": "11 700 kg"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "3 270 mm / 120 mm (NPL380HG : 3 800 mm)",
          "ar": "3 270 mm / 120 mm (NPL380HG : 3 800 mm)",
          "en": "3 270 mm / 120 mm (NPL380HG : 3 800 mm)"
        }
      ],
      [
        {
          "fr": "Format max. chargement arrière",
          "ar": "أقصى مقاس تغذية خلفية",
          "en": "Max rear loading size"
        },
        {
          "fr": "3 100 × 2 440 mm (axial) / 3 100 × 2 200 mm (latéral)",
          "ar": "3100 × 2440 مم (محوري) / 3100 × 2200 مم (جانبي)",
          "en": "3,100 × 2,440 mm (axial) / 3,100 × 2,200 mm (side)"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW (opt. 22 kW) / 2,2 kW",
          "ar": "18.5 كيلوواط (خيار 22) / 2.2 كيلوواط",
          "en": "18.5 kW (opt. 22 kW) / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot / Pousseur",
          "ar": "سرعة العربة / الدافع",
          "en": "Carriage / pusher speed"
        },
        {
          "fr": "90–120 m/min / 85 m/min (10 pinces)",
          "ar": "90–120 م/دقيقة / 85 م/دقيقة (10 ملاقط)",
          "en": "90–120 m/min / 85 m/min (10 clamps)"
        }
      ],
      [
        {
          "fr": "Poids net / Encombrement",
          "ar": "الوزن الصافي / الأبعاد",
          "en": "Net weight / Footprint"
        },
        {
          "fr": "11 700 kg / 11 226 × 6 170 × 2 020 mm",
          "ar": "11 700 kg / 11 226 × 6 170 × 2 020 mm",
          "en": "11 700 kg / 11 226 × 6 170 × 2 020 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npl330hg.pdf",
    "images": [
      {
        "src": "assets/images/machines/npl330hg_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPL330HG",
          "ar": "المنظر العام — NANXING NPL330HG",
          "en": "Main view — NANXING NPL330HG"
        }
      },
      {
        "src": "assets/images/machines/npl330hg_d1.jpg",
        "cap": {
          "fr": "Coupe en pile jusqu'à 120 mm",
          "ar": "قص الرزم حتى 120 مم",
          "en": "Max 120 mm stack cutting"
        }
      },
      {
        "src": "assets/images/machines/npl330hg_d2.jpg",
        "cap": {
          "fr": "Table élévatrice 4 colonnes sans fosse",
          "ar": "طاولة الرفع ذات 4 أعمدة بدون حفرة",
          "en": "Four-column pit-free lifting table"
        }
      }
    ]
  },
  {
    "id": "npc330",
    "code": "NPC330",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-front",
    "catLabel": {
      "fr": "Scies à panneaux CNC",
      "ar": "مناشير الألواح CNC",
      "en": "CNC Beam Saw"
    },
    "subtitle": {
      "fr": "Scie à panneaux CNC haute vitesse – Coupe 3 270 mm / Hauteur 120 mm",
      "ar": "منشار ألواح CNC عالي السرعة – طول قص 3270 مم / ارتفاع 120 مم",
      "en": "High-speed CNC beam saw – 3,270 mm cutting length / 120 mm height"
    },
    "summary": {
      "fr": "Modèle standard de référence en format 3,3 m pour le débit industriel en piles jusqu'à 120 mm : moteur 18,5 kW, 10 pinces pneumatiques, chariot 90 / 120 m/min et changement rapide de lame.",
      "ar": "الموديل القياسي المرجعي بطول 3.3 م لقص الألواح في رزم حتى 120 مم بمحرك 18.5 كيلوواط و10 ملاقط هوائية.",
      "en": "Benchmark 3.3 m CNC beam saw for industrial panel sizing up to 120 mm stack height with 18.5 kW motor, 10 clamps, and quick blade change."
    },
    "highlights": {
      "fr": [
        "Longueur de coupe 3 270 mm et hauteur 120 mm (moteur 18,5 kW + 2,2 kW).",
        "Chariot rapide 90 / 120 m/min et 10 pinces pneumatiques (85 m/min).",
        "Poutre de pression auto-ajustable et changement rapide de lame principale.",
        "3 tables avant à coussin d'air et logiciel d'optimisation inclus."
      ],
      "ar": [
        "طول قص 3270 مم وارتفاع 120 مم بمحرك 18.5 + 2.2 كيلوواط.",
        "عربة سريعة 90 / 120 م/دقيقة مع 10 ملاقط هوائية.",
        "ضغط تلقائي حسب ارتفاع الرزمة وتغيير سريع للشفرة.",
        "3 طاولات هوائية أمامية وبرنامج تحسين القص."
      ],
      "en": [
        "3,270 mm cutting length & 120 mm stack height (18.5 kW + 2.2 kW).",
        "90 / 120 m/min carriage speed and 10 pneumatic grippers (85 m/min).",
        "Stack-matched pressure beam travel and quick main blade change.",
        "3 front air-float tables and cutting optimization software."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "3 270 × 120 mm",
          "ar": "3 270 × 120 mm",
          "en": "3 270 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Moteur / Pinces",
          "ar": "المحرك / الملاقط",
          "en": "Motor / Clamps"
        },
        "v": {
          "fr": "18,5 kW / 10 pinces",
          "ar": "18.5 كيلوواط / 10 ملاقط",
          "en": "18.5 kW / 10 clamps"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "4 850 kg / 27,7 kW",
          "ar": "4 850 kg / 27.7 kW",
          "en": "4 850 kg / 27.7 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "3 270 mm / 120 mm",
          "ar": "3 270 mm / 120 mm",
          "en": "3 270 mm / 120 mm"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW / 2,2 kW",
          "ar": "18.5 kW / 2.2 kW",
          "en": "18.5 kW / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot / Pousseur",
          "ar": "سرعة العربة / الدافع",
          "en": "Carriage / pusher speed"
        },
        {
          "fr": "90–120 m/min / 85 m/min",
          "ar": "90–120 m/min / 85 m/min",
          "en": "90–120 m/min / 85 m/min"
        }
      ],
      [
        {
          "fr": "Pinces / Puissance totale",
          "ar": "الملاقط / القدرة الإجمالية",
          "en": "Grippers / Total power"
        },
        {
          "fr": "10 unités / 27,7 kW (380 V – 50 Hz)",
          "ar": "10 ملاقط / 27.7 كيلوواط (380V – 50Hz)",
          "en": "10 units / 27.7 kW (380 V – 50 Hz)"
        }
      ],
      [
        {
          "fr": "Poids net / Dimensions",
          "ar": "الوزن الصافي / الأبعاد",
          "en": "Net weight / Dimensions"
        },
        {
          "fr": "4 850 kg / 6 900 × 5 400 × 1 820 mm",
          "ar": "4 850 kg / 6 900 × 5 400 × 1 820 mm",
          "en": "4 850 kg / 6 900 × 5 400 × 1 820 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npc330.pdf",
    "images": [
      {
        "src": "assets/images/machines/npc330s_main.jpg",
        "cap": {
          "fr": "Vue générale — Série NANXING NPC330",
          "ar": "المنظر العام — سلسلة NPC330",
          "en": "Main view — NANXING NPC330 Series"
        }
      },
      {
        "src": "assets/images/banners/cat_sizing.jpg",
        "cap": {
          "fr": "Coupe précise en pile jusqu'à 120 mm",
          "ar": "قص دقيق للرزم حتى 120 مم",
          "en": "Precision stack cutting up to 120 mm"
        }
      }
    ]
  },
  {
    "id": "npc330s",
    "code": "NPC330S",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-front",
    "catLabel": {
      "fr": "Scies à panneaux CNC",
      "ar": "مناشير الألواح CNC",
      "en": "CNC Beam Saw"
    },
    "subtitle": {
      "fr": "Scie CNC 3 270 mm – Levage servo de lame (rainurage) & mode nid d'abeille alu",
      "ar": "منشار CNC بطول 3270 مم – رفع سيرفو للتحزيز ووضع ألواح الألمنيوم",
      "en": "3,270 mm CNC beam saw – Servo blade lift (grooving) & aluminum honeycomb mode"
    },
    "summary": {
      "fr": "Scie à panneaux CNC 3 270 mm dotée du levage motorisé servo de la lame principale pour le rainurage et d'un mode dédié aux panneaux nid d'abeille aluminium.",
      "ar": "منشار CNC بطول 3270 مم مع رفع سيرفو للشفرة الرئيسية لتنفيذ التحزيز المبرمج ووضع قص ألواح الألمنيوم.",
      "en": "3,270 mm CNC panel saw featuring servo lifting of the main blade for grooving and dedicated aluminum honeycomb cutting mode."
    },
    "highlights": {
      "fr": [
        "Levage servo de la lame principale pour le rainurage programmé.",
        "Mode spécial panneaux nid d'abeille aluminium et composites.",
        "Moteur 18,5 kW + inciseur 2,2 kW, coupe 120 mm, 10 pinces.",
        "Chariot rapide 90 / 120 m/min et changement rapide de lame."
      ],
      "ar": [
        "رفع الشفرة الرئيسية بالسيرفو لتنفيذ التحزيز الدقيق.",
        "وضع مخصص لألواح قرص العسل الألمنيوم.",
        "محرك 18.5 كيلوواط، ارتفاع قص 120 مم و10 ملاقط.",
        "عربة 90 / 120 م/دقيقة وتغيير سريع للشفرة."
      ],
      "en": [
        "Main saw servo lifting for accurate programmed grooving.",
        "Aluminum honeycomb panel cutting mode built in.",
        "18.5 kW + 2.2 kW motors, 120 mm max cut, 10 grippers.",
        "90 / 120 m/min carriage speed & quick blade exchange."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "3 270 × 120 mm",
          "ar": "3 270 × 120 mm",
          "en": "3 270 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Spécialités",
          "ar": "المزايا",
          "en": "Specialties"
        },
        "v": {
          "fr": "Rainurage Servo + Alu",
          "ar": "تحزيز سيرفو + ألمنيوم",
          "en": "Servo Grooving + Alu"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "4 850 kg / 30,5 kW",
          "ar": "4 850 kg / 30.5 kW",
          "en": "4 850 kg / 30.5 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "3 270 mm / 120 mm",
          "ar": "3 270 mm / 120 mm",
          "en": "3 270 mm / 120 mm"
        }
      ],
      [
        {
          "fr": "Fonctions avancées",
          "ar": "وظائف متقدمة",
          "en": "Advanced functions"
        },
        {
          "fr": "Levage servo (rainurage) + mode nid d'abeille alu",
          "ar": "رفع سيرفو (تحزيز) + وضع ألواح الألمنيوم",
          "en": "Servo lift (grooving) + aluminum honeycomb mode"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW / 2,2 kW",
          "ar": "18.5 kW / 2.2 kW",
          "en": "18.5 kW / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot / Pousseur",
          "ar": "سرعة العربة / الدافع",
          "en": "Carriage / pusher speed"
        },
        {
          "fr": "90–120 m/min / 85 m/min (10 pinces)",
          "ar": "90–120 م/دقيقة / 85 م/دقيقة (10 ملاقط)",
          "en": "90–120 m/min / 85 m/min (10 clamps)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "30,5 kW (380 V / 50 Hz) / 4 850 kg",
          "ar": "30.5 kW (380 V / 50 Hz) / 4 850 kg",
          "en": "30.5 kW (380 V / 50 Hz) / 4 850 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "7 100 × 5 400 × 1 820 mm",
          "ar": "7 100 × 5 400 × 1 820 mm",
          "en": "7 100 × 5 400 × 1 820 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npc330s.pdf",
    "images": [
      {
        "src": "assets/images/machines/npc330s_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPC330S",
          "ar": "المنظر العام — NANXING NPC330S",
          "en": "Main view — NANXING NPC330S"
        }
      },
      {
        "src": "assets/images/machines/npc330s_d1.jpg",
        "cap": {
          "fr": "Levage servo de lame principale pour rainurage",
          "ar": "رفع السيرفو للشفرة الرئيسية للتحزيز",
          "en": "Main saw servo lifting for grooving"
        }
      },
      {
        "src": "assets/images/machines/npc330s_d2.jpg",
        "cap": {
          "fr": "Mode de coupe panneaux nid d'abeille aluminium",
          "ar": "وضع قص ألواح قرص العسل الألمنيوم",
          "en": "Aluminum honeycomb panel cutting mode"
        }
      }
    ]
  },
  {
    "id": "npt280",
    "code": "NPT280",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-front",
    "catLabel": {
      "fr": "Scies à panneaux CNC",
      "ar": "مناشير الألواح CNC",
      "en": "CNC Beam Saw"
    },
    "subtitle": {
      "fr": "Scie CNC compacte à bâti cadre lourd – Coupe 2 780 mm (opt. NPT330 3 270 mm)",
      "ar": "منشار CNC مدمج بهيكل فولاذي مقوّى – قص 2780 مم (خيار NPT330)",
      "en": "Compact heavy-frame CNC beam saw – 2,780 mm cut (opt. NPT330 3,270 mm)"
    },
    "summary": {
      "fr": "Scie CNC à bâti-cadre fermé haute rigidité et chariot monobloc intégré, offrant la puissance 18,5 kW et 120 mm de hauteur de coupe dans un format compact 2 780 mm (ou 3 270 mm en NPT330).",
      "ar": "منشار CNC بهيكل فولاذي مغلق عالي الصلابة وعربة منشار مدمجة بقوة 18.5 كيلوواط وارتفاع قص 120 مم في مقاس مدمج.",
      "en": "Heavy-duty high-rigidity frame CNC beam saw with integrated saw carriage, delivering 18.5 kW power and 120 mm stack height in a compact 2,780 mm footprint."
    },
    "highlights": {
      "fr": [
        "Châssis cadre lourd haute rigidité et chariot de scie intégré.",
        "Moteur principal 18,5 kW + inciseur 2,2 kW, hauteur de coupe 120 mm.",
        "Chariot rapide 90 / 120 m/min et 9 pinces pneumatiques (85 m/min).",
        "Option NPT330 disponible pour longueur de coupe 3 270 mm (10 pinces)."
      ],
      "ar": [
        "هيكل فولاذي ثقيل عالي الصلابة وعربة منشار مدمجة.",
        "محرك 18.5 كيلوواط وارتفاع قص 120 مم.",
        "عربة سريعة 90 / 120 م/دقيقة و9 ملاقط هوائية.",
        "إصدار NPT330 متوفر لطول قص 3270 مم."
      ],
      "en": [
        "Heavy-duty high-rigidity closed frame and integrated saw carriage.",
        "18.5 kW main motor + 2.2 kW scoring motor, 120 mm cutting height.",
        "90 / 120 m/min carriage speed and 9 grippers (85 m/min).",
        "Optional NPT330 version for 3,270 mm cutting length (10 clamps)."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "2 780 × 120 mm",
          "ar": "2 780 × 120 mm",
          "en": "2 780 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Châssis",
          "ar": "الهيكل",
          "en": "Frame"
        },
        "v": {
          "fr": "Cadre lourd + chariot intégré",
          "ar": "هيكل ثقيل + عربة مدمجة",
          "en": "Heavy frame + integrated carriage"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "4 600 kg / 27,7 kW",
          "ar": "4 600 kg / 27.7 kW",
          "en": "4 600 kg / 27.7 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe max.",
          "ar": "أقصى طول / ارتفاع قص",
          "en": "Max cutting length / height"
        },
        {
          "fr": "2 780 mm / 120 mm (NPT330 : 3 270 mm)",
          "ar": "2 780 mm / 120 mm (NPT330 : 3 270 mm)",
          "en": "2 780 mm / 120 mm (NPT330 : 3 270 mm)"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW / 2,2 kW",
          "ar": "18.5 kW / 2.2 kW",
          "en": "18.5 kW / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot / Pousseur",
          "ar": "سرعة العربة / الدافع",
          "en": "Carriage / pusher speed"
        },
        {
          "fr": "90–120 m/min / 85 m/min (9 pinces)",
          "ar": "90–120 م/دقيقة / 85 م/دقيقة (9 ملاقط)",
          "en": "90–120 m/min / 85 m/min (9 clamps)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "27,7 kW (380 V / 50 Hz) / 4 600 kg",
          "ar": "27.7 kW (380 V / 50 Hz) / 4 600 kg",
          "en": "27.7 kW (380 V / 50 Hz) / 4 600 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "6 900 × 4 950 × 1 820 mm",
          "ar": "6 900 × 4 950 × 1 820 mm",
          "en": "6 900 × 4 950 × 1 820 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npt280.pdf",
    "images": [
      {
        "src": "assets/images/machines/npt280_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPT280",
          "ar": "المنظر العام — NANXING NPT280",
          "en": "Main view — NANXING NPT280"
        }
      },
      {
        "src": "assets/images/machines/npt280_d1.jpg",
        "cap": {
          "fr": "Châssis cadre lourd haute rigidité",
          "ar": "هيكل فولاذي ثقيل عالي الصلابة",
          "en": "Heavy-duty high-rigidity frame"
        }
      },
      {
        "src": "assets/images/machines/npt280_d2.jpg",
        "cap": {
          "fr": "Chariot de scie monobloc intégré",
          "ar": "عربة المنشار المدمجة",
          "en": "Integrated saw carriage"
        }
      }
    ]
  },
  {
    "id": "nc649lp",
    "code": "NC649LP",
    "prevCode": "NCG2812L",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-alul",
    "catLabel": {
      "fr": "Nesting CNC avec AL+UL",
      "ar": "Nesting مع AL+UL",
      "en": "CNC Nesting with AL+UL"
    },
    "subtitle": {
      "fr": "Cellule Nesting CNC haute vitesse – Broche Hiteco 12 kW HSK-F63 & 80 m/min",
      "ar": "خلية Nesting CNC فائقة السرعة – مغزل Hiteco 12 كيلوواط HSK-F63",
      "en": "High-speed AL+UL CNC nesting – Hiteco 12 kW HSK-F63 & 80 m/min"
    },
    "summary": {
      "fr": "Cellule de Nesting CNC haut de gamme équipée d'une broche italienne Hiteco 12 kW HSK-F63, magasin servo 12 positions, bloc 10/21V, étiquetage rotatif suiveur et aspiration sans poussière.",
      "ar": "خلية Nesting CNC متطورة بمغزل إيطالي Hiteco 12 كيلوواط، مخزن أدوات سيرفو 12 موضعاً، ولصق ملصقات دوّار وتفصيل بدون غبار.",
      "en": "Premium AL+UL nesting cell with 12 kW Italian Hiteco HSK-F63 spindle, 12-pos servo ATC, 10/21V drill block, following rotary labeling, and dust-free nesting."
    },
    "highlights": {
      "fr": [
        "Broche italienne Hiteco 12 kW à attachement HSK-F63.",
        "Magasin rotatif servo 12 positions + bloc perçage 10 ou 21 mèches.",
        "Vitesses rapides X/Y/Z : 80 / 80 / 20 m/min.",
        "Étiquetage rotatif suiveur et système de nesting sans poussière."
      ],
      "ar": [
        "مغزل إيطالي Hiteco بقوة 12 كيلوواط مع حامل HSK-F63.",
        "مخزن أدوات دوّار بالسيرفو 12 موضعاً + وحدة تثقيب 10 أو 21 ريشة.",
        "سرعات محاور عالية 80 / 80 / 20 م/دقيقة.",
        "لصق ملصقات دوّار ونظام شفط غبار فائق الفعالية."
      ],
      "en": [
        "12 kW imported Italian Hiteco spindle with HSK-F63 tool holder.",
        "12-position servo tool magazine + 10/21V vertical drilling unit.",
        "High-speed 80 / 80 / 20 m/min X/Y/Z travel.",
        "Following-type rotary labeling and dust-free nesting."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Table / Vitesses",
          "ar": "الطاولة / السرعة",
          "en": "Table / Speed"
        },
        "v": {
          "fr": "2 800×1 220 · 80 m/min",
          "ar": "2 800×1 220 · 80 m/min",
          "en": "2 800×1 220 · 80 m/min"
        }
      },
      {
        "k": {
          "fr": "Broche / Perçage",
          "ar": "المغزل / التثقيب",
          "en": "Spindle / Drill"
        },
        "v": {
          "fr": "12 kW HSK-F63 · 10/21V",
          "ar": "12 kW HSK-F63 · 10/21V",
          "en": "12 kW HSK-F63 · 10/21V"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "4 800 kg / 32 kW",
          "ar": "4 800 kg / 32 kW",
          "en": "4 800 kg / 32 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions table / Vitesses X/Y/Z",
          "ar": "أبعاد الطاولة / سرعات المحاور",
          "en": "Table size / X-Y-Z speeds"
        },
        {
          "fr": "2 800 × 1 220 mm / 80 / 80 / 20 m/min",
          "ar": "2 800 × 1 220 mm / 80 / 80 / 20 m/min",
          "en": "2 800 × 1 220 mm / 80 / 80 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broche principale / ATC",
          "ar": "المغزل الرئيسي / مخزن الأدوات ATC",
          "en": "Main spindle / ATC"
        },
        {
          "fr": "12 kW Hiteco HSK-F63 / 12 positions servo",
          "ar": "12 كيلوواط Hiteco HSK-F63 / 12 موضعاً بالسيرفو",
          "en": "12 kW Hiteco HSK-F63 / 12-pos servo ATC"
        }
      ],
      [
        {
          "fr": "Groupe de perçage vertical",
          "ar": "وحدة التثقيب العمودي",
          "en": "Vertical drilling unit"
        },
        {
          "fr": "10 / 21 mèches (4 000 tr/min)",
          "ar": "10 / 21 ريشة (4000 دورة/دقيقة)",
          "en": "10 / 21 bits (4,000 rpm)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "32 kW (380 V / 50 Hz) / 4 800 kg",
          "ar": "32 kW (380 V / 50 Hz) / 4 800 kg",
          "en": "32 kW (380 V / 50 Hz) / 4 800 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 300 × 2 700 × 2 500 mm",
          "ar": "11 300 × 2 700 × 2 500 mm",
          "en": "11 300 × 2 700 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc649lp.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc649lp_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC649LP",
          "ar": "المنظر العام — NANXING NC649LP",
          "en": "Main view — NANXING NC649LP"
        }
      },
      {
        "src": "assets/images/machines/nc649lp_d1.jpg",
        "cap": {
          "fr": "Broche italienne Hiteco 12 kW HSK-F63",
          "ar": "مغزل Hiteco إيطالي 12 كيلوواط",
          "en": "Italian Hiteco 12 kW HSK-F63 spindle"
        }
      },
      {
        "src": "assets/images/machines/nc649lp_d2.jpg",
        "cap": {
          "fr": "Magasin rotatif servo 12 positions",
          "ar": "مخزن أدوات دوّار بالسيرفو 12 موضعاً",
          "en": "12-position servo tool magazine"
        }
      },
      {
        "src": "assets/images/machines/nc649lp_d3.jpg",
        "cap": {
          "fr": "Unité d'étiquetage rotatif suiveur",
          "ar": "وحدة لصق الملصقات الدوّارة",
          "en": "Following-type rotary labeling unit"
        }
      },
      {
        "src": "assets/images/machines/nc649lp_d4.jpg",
        "cap": {
          "fr": "Résultat de nesting propre sans poussière",
          "ar": "تفصيل نظيف بدون غبار",
          "en": "Dust-free nesting finish"
        }
      }
    ]
  },
  {
    "id": "nc549lp",
    "code": "NC549LP",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-alul",
    "catLabel": {
      "fr": "Nesting CNC avec AL+UL",
      "ar": "Nesting مع AL+UL",
      "en": "CNC Nesting with AL+UL"
    },
    "subtitle": {
      "fr": "Cellule de Nesting CNC 2,8 × 1,22 m – AL+UL, étiquetage & ATC 12",
      "ar": "خلية Nesting CNC مقاس 2.8×1.22م – تحميل وتفريغ تلقائي و ATC 12",
      "en": "2.8 × 1.22 m CNC nesting cell – AL+UL, labeling & 12-slot linear ATC"
    },
    "summary": {
      "fr": "Cellule de Nesting CNC polyvalente avec chargement automatique, étiquetage, broche ATC 9 kW ISO30 (opt. 12 kW), magasin linéaire 12 positions et convoyeur de déchargement.",
      "ar": "خلية Nesting مرنة مع تحميل وتفريغ تلقائي، ملصقات، مغزل 9 كيلوواط (خيار 12 كيلوواط) ومخزن خطي 12 أداة.",
      "en": "Versatile AL+UL CNC nesting cell with 9 kW (opt. 12 kW) ISO30 spindle, 12-position linear ATC, auto labeling, and unloading conveyor."
    },
    "highlights": {
      "fr": [
        "Broche rapide ATC 9 kW ISO30 (option 12 kW) + magasin linéaire 12 outils.",
        "Cycle automatisé AL+UL avec table élévatrice et étiquetage auto.",
        "Vitesses rapides 60 / 60 / 20 m/min et option pompe à vide Inverter.",
        "Déclinaisons disponibles : NC549L et NC549."
      ],
      "ar": [
        "مغزل 9 كيلوواط ISO30 (خيار 12 كيلوواط) ومخزن 12 أداة.",
        "دورة مؤتمتة كاملة للتحميل والملصقات والتفريغ.",
        "سرعة 60 / 60 / 20 م/دقيقة مع خيار مضخة تفريغ بتردد متغير.",
        "متوفرة أيضاً بنسخ NC549L و NC549."
      ],
      "en": [
        "9 kW (opt. 12 kW) ISO30 ATC spindle + 12-position linear magazine.",
        "Full AL+UL cycle with lifting table and auto labeling.",
        "60 / 60 / 20 m/min speed and optional VFD vacuum pump.",
        "Also available as NC549L and standalone NC549."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Table",
          "ar": "الطاولة",
          "en": "Table"
        },
        "v": {
          "fr": "2 800 × 1 220 mm",
          "ar": "2 800 × 1 220 mm",
          "en": "2 800 × 1 220 mm"
        }
      },
      {
        "k": {
          "fr": "Broche / ATC",
          "ar": "المغزل / ATC",
          "en": "Spindle / ATC"
        },
        "v": {
          "fr": "9 (opt. 12) kW · ATC 12",
          "ar": "9 (خيار 12) كيلوواط · ATC 12",
          "en": "9 (opt. 12) kW · 12-slot ATC"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "4 300 kg / 28 kW",
          "ar": "4 300 kg / 28 kW",
          "en": "4 300 kg / 28 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions table / Vitesses X/Y/Z",
          "ar": "أبعاد الطاولة / سرعات المحاور",
          "en": "Table size / X-Y-Z speeds"
        },
        {
          "fr": "2 800 × 1 220 mm / 60 / 60 / 20 m/min",
          "ar": "2 800 × 1 220 mm / 60 / 60 / 20 m/min",
          "en": "2 800 × 1 220 mm / 60 / 60 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broche principale / ATC",
          "ar": "المغزل الرئيسي / مخزن الأدوات ATC",
          "en": "Main spindle / ATC"
        },
        {
          "fr": "9 kW (opt. 12 kW) ISO30 / 12 positions linéaire",
          "ar": "9 كيلوواط (خيار 12) ISO30 / 12 موضعاً خطياً",
          "en": "9 kW (opt. 12 kW) ISO30 / 12-pos linear ATC"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "28 kW (380 V / 50 Hz) / 4 300 kg",
          "ar": "28 kW (380 V / 50 Hz) / 4 300 kg",
          "en": "28 kW (380 V / 50 Hz) / 4 300 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 430 × 2 180 × 2 500 mm",
          "ar": "11 430 × 2 180 × 2 500 mm",
          "en": "11 430 × 2 180 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc549lp.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc549lp_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC549LP",
          "ar": "المنظر العام — NANXING NC549LP",
          "en": "Main view — NANXING NC549LP"
        }
      },
      {
        "src": "assets/images/machines/nc549lp_d1.jpg",
        "cap": {
          "fr": "Broche rapide ATC 9/12 kW ISO30",
          "ar": "المغزل السريع 9/12 كيلوواط ISO30",
          "en": "9/12 kW ISO30 ATC spindle"
        }
      },
      {
        "src": "assets/images/machines/nc549lp_d2.jpg",
        "cap": {
          "fr": "Magasin linéaire 12 positions",
          "ar": "مخزن الأدوات الخطي 12 موضعاً",
          "en": "12-position linear tool magazine"
        }
      }
    ]
  },
  {
    "id": "nc549mlp",
    "code": "NC549MLP",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-alul",
    "catLabel": {
      "fr": "Nesting CNC avec AL+UL",
      "ar": "Nesting مع AL+UL",
      "en": "CNC Nesting with AL+UL"
    },
    "subtitle": {
      "fr": "Cellule Nesting CNC à préhension intégrale par ventouses (sans rayure)",
      "ar": "خلية Nesting CNC برفع كامل للوح بالشفط بدون خدش",
      "en": "AL+UL CNC nesting with full-sheet vacuum gripper loading (scratch-free)"
    },
    "summary": {
      "fr": "Cellule de Nesting AL+UL équipée d'un système de chargement soulevant le panneau entier par ventouses sans traînage, idéale pour les panneaux laqués, super-mats et surfaces sensibles.",
      "ar": "خلية Nesting مجهزة برافع شفط كامل للوح بدون سحب لحماية الألواح اللامعة والحساسة من أي خدش.",
      "en": "AL+UL nesting cell using full-sheet vacuum gripper loading to lift panels without dragging—ideal for high-gloss, PET, and super-matte boards."
    },
    "highlights": {
      "fr": [
        "Chargement intégral par ventouses sans traînage ni rayure.",
        "Broche 9 kW (opt. 12 kW) ISO30 + magasin linéaire 12 positions.",
        "Table élévatrice, étiquetage auto et convoyeur de déchargement.",
        "Option pompe à vide à variateur de fréquence."
      ],
      "ar": [
        "رفع كامل للوح بالشفط بدون سحب ولا خدوش.",
        "مغزل 9 (خيار 12) كيلوواط مع مخزن خطي 12 أداة.",
        "طاولة رفع، لصق ملصقات تلقائي وسير تفريغ.",
        "خيار مضخة تفريغ بتردد متغير لتوفير الطاقة."
      ],
      "en": [
        "Full-sheet vacuum gripper loading—no dragging, scratch-free.",
        "9 kW (opt. 12 kW) ISO30 spindle + 12-position linear ATC.",
        "Lifting table, auto labeling, and unloading conveyor.",
        "Optional variable-frequency vacuum pump."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Chargement",
          "ar": "التحميل",
          "en": "Loading"
        },
        "v": {
          "fr": "Ventouses intégrales (0 rayure)",
          "ar": "شفط كامل للوح (بدون خدش)",
          "en": "Full-sheet vacuum (scratch-free)"
        }
      },
      {
        "k": {
          "fr": "Table",
          "ar": "الطاولة",
          "en": "Table"
        },
        "v": {
          "fr": "2 800 × 1 220 mm",
          "ar": "2 800 × 1 220 mm",
          "en": "2 800 × 1 220 mm"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "4 300 kg / 28 kW",
          "ar": "4 300 kg / 28 kW",
          "en": "4 300 kg / 28 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions table / Vitesses X/Y/Z",
          "ar": "أبعاد الطاولة / سرعات المحاور",
          "en": "Table size / X-Y-Z speeds"
        },
        {
          "fr": "2 800 × 1 220 mm / 60 / 60 / 20 m/min",
          "ar": "2 800 × 1 220 mm / 60 / 60 / 20 m/min",
          "en": "2 800 × 1 220 mm / 60 / 60 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Chargement",
          "ar": "نظام التحميل",
          "en": "Loading system"
        },
        {
          "fr": "Préhension intégrale par ventouses (sans frottement)",
          "ar": "رفع كامل للوح بالشفط الهوائي (بدون احتكاك)",
          "en": "Full-sheet vacuum gripper loading (frictionless)"
        }
      ],
      [
        {
          "fr": "Broche principale / ATC",
          "ar": "المغزل الرئيسي / مخزن الأدوات ATC",
          "en": "Main spindle / ATC"
        },
        {
          "fr": "9 kW (opt. 12 kW) ISO30 / 12 positions",
          "ar": "9 كيلوواط (خيار 12) ISO30 / 12 موضعاً",
          "en": "9 kW (opt. 12 kW) ISO30 / 12 positions"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "28 kW (380 V / 50 Hz) / 4 300 kg",
          "ar": "28 kW (380 V / 50 Hz) / 4 300 kg",
          "en": "28 kW (380 V / 50 Hz) / 4 300 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 430 × 2 180 × 2 500 mm",
          "ar": "11 430 × 2 180 × 2 500 mm",
          "en": "11 430 × 2 180 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc549mlp.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc549mlp_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC549MLP",
          "ar": "المنظر العام — NANXING NC549MLP",
          "en": "Main view — NANXING NC549MLP"
        }
      },
      {
        "src": "assets/images/machines/nc549mlp_d1.jpg",
        "cap": {
          "fr": "Portique de chargement intégral par ventouses",
          "ar": "نظام الرفع الكامل للوح بالشفط",
          "en": "Full-sheet vacuum gripper loading"
        }
      },
      {
        "src": "assets/images/machines/nc549mlp_d2.jpg",
        "cap": {
          "fr": "Option pompe à vide à variateur de fréquence",
          "ar": "مضخة تفريغ بتردد متغير (اختياري)",
          "en": "Optional variable-frequency vacuum pump"
        }
      }
    ]
  },
  {
    "id": "nc5710lp",
    "code": "NC5710LP",
    "prevCode": "NCG3021LE",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-alul",
    "catLabel": {
      "fr": "Nesting CNC avec AL+UL",
      "ar": "Nesting مع AL+UL",
      "en": "CNC Nesting with AL+UL"
    },
    "subtitle": {
      "fr": "Cellule Nesting CNC 3 100 × 2 150 mm – Table 10 zones, bloc 10V & AL+UL",
      "ar": "خلية Nesting CNC بمقاس 3100×2150 مم – 10 مناطق تفريغ ووحدة 10 ريش",
      "en": "3,100 × 2,150 mm AL+UL CNC nesting – 10 vacuum zones & 10V drill block"
    },
    "summary": {
      "fr": "Cellule de Nesting CNC grand format 3 100 × 2 150 mm (ancien code NCG3021LE) avec table à vide 10 zones, broche 9/12 kW (ATC 12), bloc de perçage 10V et chargement/déchargement automatiques.",
      "ar": "خلية Nesting للمقاسات الكبيرة 3100×2150 مم (الرمز السابق NCG3021LE) بـ 10 مناطق تفريغ ووحدة تثقيب 10 ريش.",
      "en": "Large-format 3,100 × 2,150 mm AL+UL nesting cell (formerly NCG3021LE) with 10 vacuum zones, 9/12 kW spindle, 12-slot ATC, and 10V drill block."
    },
    "highlights": {
      "fr": [
        "Table 3 100 × 2 150 mm divisée en 10 zones de vide indépendantes.",
        "Broche 9 kW (opt. 12 kW) + ATC 12 + bloc perçage 10V (4 000 tr/min).",
        "Automatisation complète AL+UL avec table élévatrice et étiquetage.",
        "Ancien code constructeur : NCG3021LE."
      ],
      "ar": [
        "طاولة 3100×2150 مم مقسمة إلى 10 مناطق تفريغ مستقلة.",
        "مغزل 9 (خيار 12) كيلوواط + ATC 12 + وحدة تثقيب 10 ريش.",
        "تحميل، ملصقات وتفريغ تلقائي كامل AL+UL.",
        "الرمز السابق: NCG3021LE."
      ],
      "en": [
        "3,100 × 2,150 mm table with 10 independent vacuum zones.",
        "9 kW (opt. 12 kW) spindle + 12-slot ATC + 10V drill block (4,000 rpm).",
        "Full AL+UL automation with lift table and auto-labeling.",
        "Previous model code: NCG3021LE."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Table / Zones",
          "ar": "الطاولة / المناطق",
          "en": "Table / Zones"
        },
        "v": {
          "fr": "3 100×2 150 mm (10 zones)",
          "ar": "3100 × 2150 مم (10 مناطق)",
          "en": "3,100 × 2,150 mm (10 zones)"
        }
      },
      {
        "k": {
          "fr": "Ancien code",
          "ar": "الرمز السابق",
          "en": "Prev. code"
        },
        "v": {
          "fr": "NCG3021LE",
          "ar": "NCG3021LE",
          "en": "NCG3021LE"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "6 000 kg / 37 kW",
          "ar": "6 000 kg / 37 kW",
          "en": "6 000 kg / 37 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Référence / Ancien code",
          "ar": "المرجع / الرمز السابق",
          "en": "Model / Previous code"
        },
        {
          "fr": "NC5710LP (ex NCG3021LE)",
          "ar": "NC5710LP (سابقاً NCG3021LE)",
          "en": "NC5710LP (formerly NCG3021LE)"
        }
      ],
      [
        {
          "fr": "Table de travail / Zones vide",
          "ar": "طاولة العمل / مناطق التفريغ",
          "en": "Work table / Vacuum zones"
        },
        {
          "fr": "3 100 × 2 150 mm / 10 zones indépendantes",
          "ar": "3100 × 2150 مم / 10 مناطق تفريغ مستقلة",
          "en": "3,100 × 2,150 mm / 10 independent zones"
        }
      ],
      [
        {
          "fr": "Vitesses X/Y/Z / Broche",
          "ar": "سرعات المحاور / المغزل",
          "en": "X/Y/Z speeds / Spindle"
        },
        {
          "fr": "60 / 60 / 20 m/min / 9 kW (opt. 12 kW)",
          "ar": "60 / 60 / 20 م/دقيقة / 9 كيلوواط (خيار 12)",
          "en": "60 / 60 / 20 m/min / 9 kW (opt. 12 kW)"
        }
      ],
      [
        {
          "fr": "ATC / Perçage vertical",
          "ar": "مخزن الأدوات / التثقيب العمودي",
          "en": "ATC / Vertical drilling"
        },
        {
          "fr": "12 positions / Bloc 10V (4 000 tr/min)",
          "ar": "12 موضعاً / وحدة 10 ريش (4000 دورة/دقيقة)",
          "en": "12 positions / 10V block (4,000 rpm)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "37 kW (380 V / 50 Hz) / 6 000 kg",
          "ar": "37 kW (380 V / 50 Hz) / 6 000 kg",
          "en": "37 kW (380 V / 50 Hz) / 6 000 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "12 500 × 3 135 × 2 500 mm",
          "ar": "12 500 × 3 135 × 2 500 mm",
          "en": "12 500 × 3 135 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc5710lp.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc5710lp_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC5710LP",
          "ar": "المنظر العام — NANXING NC5710LP",
          "en": "Main view — NANXING NC5710LP"
        }
      },
      {
        "src": "assets/images/machines/det_nest_1.jpg",
        "cap": {
          "fr": "Table à vide multi-zones & chargement automatique",
          "ar": "طاولة التفريغ متعددة المناطق والتحميل التلقائي",
          "en": "Multi-zone vacuum table & auto loading"
        }
      },
      {
        "src": "assets/images/machines/det_nest_2.jpg",
        "cap": {
          "fr": "Tête CNC ATC, étiquetage & convoyeur de sortie",
          "ar": "رأس CNC وملصقات تلقائية وسير التفريغ",
          "en": "ATC CNC head, labeling & outfeed conveyor"
        }
      }
    ]
  },
  {
    "id": "nc549slp",
    "code": "NC549SLP",
    "prevCode": "NC519SLP",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-alul",
    "catLabel": {
      "fr": "Nesting CNC avec AL+UL",
      "ar": "Nesting مع AL+UL",
      "en": "CNC Nesting with AL+UL"
    },
    "subtitle": {
      "fr": "Cellule Nesting CNC haute précision – Transmission 3 axes par vis à billes",
      "ar": "خلية Nesting CNC عالية الدقة – نقل حركة بالبراغي الكروية على 3 محاور",
      "en": "High-precision AL+UL CNC nesting – 3-axis ball screw drive"
    },
    "summary": {
      "fr": "Cellule AL+UL à transmission par vis à billes haute précision sur les 3 axes X, Y et Z, offrant un excellent état de surface pour la découpe et le profilage de portes.",
      "ar": "خلية Nesting بنقل حركة دقيق عبر البراغي الكروية على المحاور الثلاثة X و Y و Z لتشطيب فائق للأبواب والواجهات.",
      "en": "AL+UL CNC nesting cell equipped with 3-axis high-precision ball screw drives for superior routing smoothness and dimensional accuracy."
    },
    "highlights": {
      "fr": [
        "Transmission 3 axes X/Y/Z par vis à billes haute précision.",
        "Broche ATC 9 kW (opt. 12 kW) + magasin linéaire 12 positions.",
        "Ligne AL+UL complète avec chargement, étiquetage et convoyeur.",
        "Disponible aussi en NC549SL et NC549S."
      ],
      "ar": [
        "نقل حركة بالبراغي الكروية عالية الدقة على المحاور الثلاثة.",
        "مغزل 9 (خيار 12) كيلوواط مع مخزن خطي 12 أداة.",
        "تحميل وتفريغ ولصق ملصقات تلقائي.",
        "متوفرة أيضاً بنسخ NC549SL و NC549S."
      ],
      "en": [
        "Three-axis high-precision ball screw drive (X/Y/Z).",
        "9 kW (opt. 12 kW) ATC spindle + 12-slot linear magazine.",
        "Full AL+UL loading, labeling, and unloading line.",
        "Also available as NC549SL and NC549S."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Transmission",
          "ar": "نقل الحركة",
          "en": "Drive"
        },
        "v": {
          "fr": "Vis à billes 3 axes X/Y/Z",
          "ar": "براغي كروية على 3 محاور X/Y/Z",
          "en": "3-axis X/Y/Z ball screws"
        }
      },
      {
        "k": {
          "fr": "Table",
          "ar": "الطاولة",
          "en": "Table"
        },
        "v": {
          "fr": "2 800 × 1 220 mm",
          "ar": "2 800 × 1 220 mm",
          "en": "2 800 × 1 220 mm"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "4 500 kg / 28 kW",
          "ar": "4 500 kg / 28 kW",
          "en": "4 500 kg / 28 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions table / Transmission",
          "ar": "أبعاد الطاولة / نظام نقل الحركة",
          "en": "Table size / Drive system"
        },
        {
          "fr": "2 800 × 1 220 mm / Vis à billes 3 axes",
          "ar": "2800 × 1220 مم / براغي كروية على 3 محاور",
          "en": "2,800 × 1,220 mm / 3-axis ball screws"
        }
      ],
      [
        {
          "fr": "Vitesses X/Y/Z / Broche",
          "ar": "سرعات المحاور / المغزل",
          "en": "X/Y/Z speeds / Spindle"
        },
        {
          "fr": "30 / 30 / 20 m/min / 9 kW (opt. 12 kW)",
          "ar": "30 / 30 / 20 م/دقيقة / 9 كيلوواط (خيار 12)",
          "en": "30 / 30 / 20 m/min / 9 kW (opt. 12 kW)"
        }
      ],
      [
        {
          "fr": "Magasin d'outils (ATC)",
          "ar": "مخزن الأدوات الآلي (ATC)",
          "en": "Automatic tool changer (ATC)"
        },
        {
          "fr": "Linéaire 12 positions",
          "ar": "خطي 12 موضعاً",
          "en": "12-position linear"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "28 kW (380 V / 50 Hz) / 4 500 kg",
          "ar": "28 kW (380 V / 50 Hz) / 4 500 kg",
          "en": "28 kW (380 V / 50 Hz) / 4 500 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 540 × 2 260 × 2 500 mm",
          "ar": "11 540 × 2 260 × 2 500 mm",
          "en": "11 540 × 2 260 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc549slp.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc549slp_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC549SLP",
          "ar": "المنظر العام — NANXING NC549SLP",
          "en": "Main view — NANXING NC549SLP"
        }
      },
      {
        "src": "assets/images/machines/nc549slp_d1.jpg",
        "cap": {
          "fr": "Entraînement 3 axes par vis à billes haute précision",
          "ar": "نقل حركة بالبراغي الكروية عالية الدقة",
          "en": "3-axis high-precision ball screw drive"
        }
      },
      {
        "src": "assets/images/machines/nc549slp_d2.jpg",
        "cap": {
          "fr": "Magasin linéaire 12 positions",
          "ar": "مخزن خطي 12 موضعاً",
          "en": "12-position linear tool magazine"
        }
      }
    ]
  },
  {
    "id": "nc549",
    "code": "NC549",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-std",
    "catLabel": {
      "fr": "Nesting CNC standard",
      "ar": "Nesting CNC قياسية",
      "en": "CNC Nesting Machine"
    },
    "subtitle": {
      "fr": "Machine de Nesting CNC autonome 2 800 × 1 220 mm – Compacte & 60 m/min",
      "ar": "ماكينة Nesting CNC مستقلة 2800×1220 مم – مدمجة وسريعة 60 م/دقيقة",
      "en": "Standalone 2,800 × 1,220 mm CNC nesting machine – Compact & 60 m/min"
    },
    "summary": {
      "fr": "Centre de Nesting CNC autonome au format compact (4,14 m), offrant une broche ATC 9/12 kW, magasin 12 outils et vitesses rapides de 60 m/min pour les ateliers en croissance.",
      "ar": "ماكينة Nesting مستقلة بحجم مدمج (4.14 م) ومغزل 9/12 كيلوواط ومخزن 12 أداة وسرعة 60 م/دقيقة.",
      "en": "Compact 4.14 m standalone CNC nesting center with 9/12 kW spindle, 12-slot ATC, and 60 m/min travel speeds."
    },
    "highlights": {
      "fr": [
        "Emprise compacte (4 140 × 2 180 mm) adaptée aux ateliers standards.",
        "Broche ATC 9 kW (opt. 12 kW) ISO30 + magasin linéaire 12 positions.",
        "Vitesses rapides X/Y/Z de 60 / 60 / 20 m/min.",
        "Évolutive vers les configurations NC549L / NC549LP."
      ],
      "ar": [
        "مساحة مدمجة (4140×2180 مم) مناسبة لمختلف الورش.",
        "مغزل 9 (خيار 12) كيلوواط مع مخزن 12 أداة.",
        "سرعات عالية 60 / 60 / 20 م/دقيقة.",
        "قابلة للتطوير لاحقاً إلى خط NC549LP."
      ],
      "en": [
        "Compact 4,140 × 2,180 mm footprint for any workshop.",
        "9 kW (opt. 12 kW) ISO30 spindle + 12-slot linear ATC.",
        "60 / 60 / 20 m/min rapid travel speeds.",
        "Upgrade path to automated NC549L / NC549LP lines."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Table",
          "ar": "الطاولة",
          "en": "Table"
        },
        "v": {
          "fr": "2 800 × 1 220 mm",
          "ar": "2 800 × 1 220 mm",
          "en": "2 800 × 1 220 mm"
        }
      },
      {
        "k": {
          "fr": "Broche / ATC",
          "ar": "المغزل / ATC",
          "en": "Spindle / ATC"
        },
        "v": {
          "fr": "9 (opt. 12) kW · ATC 12",
          "ar": "9 (خيار 12) كيلوواط · ATC 12",
          "en": "9 (opt. 12) kW · 12-slot ATC"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "2 500 kg / 23 kW",
          "ar": "2 500 kg / 23 kW",
          "en": "2 500 kg / 23 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions table / Vitesses X/Y/Z",
          "ar": "أبعاد الطاولة / سرعات المحاور",
          "en": "Table size / X-Y-Z speeds"
        },
        {
          "fr": "2 800 × 1 220 mm / 60 / 60 / 20 m/min",
          "ar": "2 800 × 1 220 mm / 60 / 60 / 20 m/min",
          "en": "2 800 × 1 220 mm / 60 / 60 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broche principale / ATC",
          "ar": "المغزل الرئيسي / مخزن الأدوات ATC",
          "en": "Main spindle / ATC"
        },
        {
          "fr": "9 kW (opt. 12 kW) ISO30 / 12 positions",
          "ar": "9 كيلوواط (خيار 12) ISO30 / 12 موضعاً",
          "en": "9 kW (opt. 12 kW) ISO30 / 12 positions"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "23 kW (380 V / 50 Hz) / 2 500 kg",
          "ar": "23 kW (380 V / 50 Hz) / 2 500 kg",
          "en": "23 kW (380 V / 50 Hz) / 2 500 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "4 140 × 2 180 × 2 500 mm",
          "ar": "4 140 × 2 180 × 2 500 mm",
          "en": "4 140 × 2 180 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc549.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc549lp_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC549",
          "ar": "المنظر العام — NANXING NC549",
          "en": "Main view — NANXING NC549"
        }
      },
      {
        "src": "assets/images/machines/det_nest_1.jpg",
        "cap": {
          "fr": "Table à vide multi-zones & chargement automatique",
          "ar": "طاولة التفريغ متعددة المناطق والتحميل التلقائي",
          "en": "Multi-zone vacuum table & auto loading"
        }
      },
      {
        "src": "assets/images/machines/det_nest_2.jpg",
        "cap": {
          "fr": "Tête CNC ATC, étiquetage & convoyeur de sortie",
          "ar": "رأس CNC وملصقات تلقائية وسير التفريغ",
          "en": "ATC CNC head, labeling & outfeed conveyor"
        }
      }
    ]
  },
  {
    "id": "nc549d",
    "code": "NC549D",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-std",
    "catLabel": {
      "fr": "Nesting CNC double broche",
      "ar": "Nesting CNC بمغزلين مستقلين",
      "en": "Dual-Spindle CNC Nesting"
    },
    "subtitle": {
      "fr": "Centre de Nesting CNC à double broche indépendante (9 kW × 2) – 2,8 × 1,22 m",
      "ar": "ماكينة Nesting CNC بمغزلين مستقلين (9×2 كيلوواط) – 2.8×1.22م",
      "en": "Dual independent spindle CNC nesting machine (9 kW × 2)"
    },
    "summary": {
      "fr": "Centre de Nesting CNC compact doté de deux broches indépendantes (9 kW × 2, option 12 kW × 2) et d'un magasin 12 outils pour réduire les temps de changement d'outils en production de portes et meubles.",
      "ar": "ماكينة Nesting CNC بمغزلين مستقلين (9×2 كيلوواط) لرفع الإنتاجية وتقليص زمن تبديل الأدوات للأبواب والأثاث.",
      "en": "Compact dual independent spindle CNC nesting machine (9 kW × 2, opt. 12 kW × 2) minimizing tool-change downtime in door and cabinet production."
    },
    "highlights": {
      "fr": [
        "Double broche indépendante 9 kW × 2 (option 12 kW × 2).",
        "Magasin 12 outils et vitesses rapides 60 / 60 / 20 m/min.",
        "Option chargement/déchargement et étiquetage automatiques.",
        "Emprise compacte : 4 240 × 2 200 × 2 500 mm."
      ],
      "ar": [
        "مغزلان مستقلان 9×2 كيلوواط (خيار 12×2 كيلوواط).",
        "مخزن 12 أداة وسرعة محاور 60 / 60 / 20 م/دقيقة.",
        "خيار إضافة التحميل والتفريغ والملصقات التلقائية.",
        "أبعاد مدمجة 4240×2200 مم."
      ],
      "en": [
        "Dual independent spindles 9 kW × 2 (optional 12 kW × 2).",
        "12-slot tool magazine and 60 / 60 / 20 m/min speeds.",
        "Optional automatic loading, unloading, and labeling.",
        "Compact footprint: 4,240 × 2,200 × 2,500 mm."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Broches",
          "ar": "المغازل",
          "en": "Spindles"
        },
        "v": {
          "fr": "2 × 9 kW (opt. 2 × 12 kW)",
          "ar": "2 × 9 كيلوواط (خيار 2 × 12)",
          "en": "2 × 9 kW (opt. 2 × 12 kW)"
        }
      },
      {
        "k": {
          "fr": "Table",
          "ar": "الطاولة",
          "en": "Table"
        },
        "v": {
          "fr": "2 800 × 1 220 mm",
          "ar": "2 800 × 1 220 mm",
          "en": "2 800 × 1 220 mm"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "2 400 kg / 35 kW",
          "ar": "2 400 kg / 35 kW",
          "en": "2 400 kg / 35 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions table / Vitesses X/Y/Z",
          "ar": "أبعاد الطاولة / سرعات المحاور",
          "en": "Table size / X-Y-Z speeds"
        },
        {
          "fr": "2 800 × 1 220 mm / 60 / 60 / 20 m/min",
          "ar": "2 800 × 1 220 mm / 60 / 60 / 20 m/min",
          "en": "2 800 × 1 220 mm / 60 / 60 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broches principales / ATC",
          "ar": "المغازل الرئيسية / مخزن الأدوات ATC",
          "en": "Main spindles / ATC"
        },
        {
          "fr": "9 kW × 2 (opt. 12 kW × 2) / 12 positions",
          "ar": "9×2 كيلوواط (خيار 12×2) / 12 موضعاً",
          "en": "9 kW × 2 (opt. 12 kW × 2) / 12 positions"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "35 kW (380 V / 50 Hz) / 2 400 kg",
          "ar": "35 kW (380 V / 50 Hz) / 2 400 kg",
          "en": "35 kW (380 V / 50 Hz) / 2 400 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "4 240 × 2 200 × 2 500 mm",
          "ar": "4 240 × 2 200 × 2 500 mm",
          "en": "4 240 × 2 200 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc549d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc549d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC549D",
          "ar": "المنظر العام — NANXING NC549D",
          "en": "Main view — NANXING NC549D"
        }
      },
      {
        "src": "assets/images/machines/det_nest_1.jpg",
        "cap": {
          "fr": "Table à vide multi-zones & chargement automatique",
          "ar": "طاولة التفريغ متعددة المناطق والتحميل التلقائي",
          "en": "Multi-zone vacuum table & auto loading"
        }
      },
      {
        "src": "assets/images/machines/det_nest_2.jpg",
        "cap": {
          "fr": "Tête CNC ATC, étiquetage & convoyeur de sortie",
          "ar": "رأس CNC وملصقات تلقائية وسير التفريغ",
          "en": "ATC CNC head, labeling & outfeed conveyor"
        }
      }
    ]
  },
  {
    "id": "nc5710p",
    "code": "NC5710P",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "cnc-nesting",
    "catL3": "nesting-std",
    "catLabel": {
      "fr": "Nesting CNC grand format",
      "ar": "Nesting CNC مقاس كبير",
      "en": "Large-Format CNC Nesting"
    },
    "subtitle": {
      "fr": "Centre Nesting CNC 3 100 × 2 150 mm – Broche + bloc 10V & étiquetage axe Y",
      "ar": "ماكينة Nesting CNC مقاس 3100×2150 مم – مغزل + وحدة 10 ريش وملصقات على المحور Y",
      "en": "3,100 × 2,150 mm CNC nesting – Spindle + 10V drill block & Y-axis labeler"
    },
    "summary": {
      "fr": "Machine de Nesting CNC grand format 3 100 × 2 150 mm au gabarit compact (4,35 m), équipée d'une broche ATC 9/12 kW, d'un bloc de perçage 10V et d'un module d'étiquetage intégré sur l'axe Y.",
      "ar": "ماكينة Nesting مستقلة للمقاسات الكبيرة 3100×2150 مم مع وحدة تثقيب 10 ريش ووحدة لصق ملصقات ثابتة على المحور Y.",
      "en": "Compact standalone 3,100 × 2,150 mm CNC nesting machine combining 9/12 kW spindle, 10V vertical drill block, and fixed Y-axis labeling module."
    },
    "highlights": {
      "fr": [
        "Grand format 3 100 × 2 150 mm dans une longueur réduite (4,35 m).",
        "Broche ATC 9/12 kW + magasin 12 outils + bloc de perçage 10V.",
        "Module d'étiquetage fixe intégré sur le chariot de l'axe Y.",
        "Vitesses rapides X/Y/Z : 60 / 60 / 20 m/min."
      ],
      "ar": [
        "طاولة كبيرة 3100×2150 مم بطول آلة مدمج 4.35 م.",
        "مغزل 9/12 كيلوواط + مخزن 12 أداة + وحدة تثقيب 10 ريش.",
        "وحدة لصق ملصقات مدمجة على عربة المحور Y.",
        "سرعات 60 / 60 / 20 م/دقيقة."
      ],
      "en": [
        "3,100 × 2,150 mm large table in a compact 4.35 m footprint.",
        "9/12 kW ATC spindle + 12-slot magazine + 10V drilling unit.",
        "Fixed automatic labeling module mounted on the Y-axis carriage.",
        "60 / 60 / 20 m/min rapid speeds."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Table",
          "ar": "الطاولة",
          "en": "Table"
        },
        "v": {
          "fr": "3 100 × 2 150 mm",
          "ar": "3 100 × 2 150 mm",
          "en": "3 100 × 2 150 mm"
        }
      },
      {
        "k": {
          "fr": "Perçage / Étiquette",
          "ar": "التثقيب / الملصق",
          "en": "Drill / Label"
        },
        "v": {
          "fr": "Bloc 10V + module axe Y",
          "ar": "وحدة 10 ريش + ملصقات المحور Y",
          "en": "10V drill block + Y-axis labeler"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "3 500 kg / 32 kW",
          "ar": "3 500 kg / 32 kW",
          "en": "3 500 kg / 32 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Dimensions table / Vitesses X/Y/Z",
          "ar": "أبعاد الطاولة / سرعات المحاور",
          "en": "Table size / X-Y-Z speeds"
        },
        {
          "fr": "3 100 × 2 150 mm / 60 / 60 / 20 m/min",
          "ar": "3 100 × 2 150 mm / 60 / 60 / 20 m/min",
          "en": "3 100 × 2 150 mm / 60 / 60 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broche principale / ATC",
          "ar": "المغزل الرئيسي / مخزن الأدوات ATC",
          "en": "Main spindle / ATC"
        },
        {
          "fr": "9 kW (opt. 12 kW) / 12 positions",
          "ar": "9 كيلوواط (خيار 12) / 12 موضعاً",
          "en": "9 kW (opt. 12 kW) / 12 positions"
        }
      ],
      [
        {
          "fr": "Perçage vertical / Étiquetage",
          "ar": "التثقيب العمودي / لصق الملصقات",
          "en": "Vertical drilling / Labeling"
        },
        {
          "fr": "10 mèches (4 000 tr/min) / Module fixe axe Y",
          "ar": "10 ريش (4000 دورة/دقيقة) / ملصقات ثابتة على المحور Y",
          "en": "10 bits (4,000 rpm) / Fixed Y-axis labeler"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "32 kW (380 V / 50 Hz) / 3 500 kg",
          "ar": "32 kW (380 V / 50 Hz) / 3 500 kg",
          "en": "32 kW (380 V / 50 Hz) / 3 500 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "4 350 × 3 300 × 2 500 mm",
          "ar": "4 350 × 3 300 × 2 500 mm",
          "en": "4 350 × 3 300 × 2 500 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nc5710p.pdf",
    "images": [
      {
        "src": "assets/images/machines/nc5710p_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NC5710P",
          "ar": "المنظر العام — NANXING NC5710P",
          "en": "Main view — NANXING NC5710P"
        }
      },
      {
        "src": "assets/images/machines/det_nest_1.jpg",
        "cap": {
          "fr": "Table à vide multi-zones & chargement automatique",
          "ar": "طاولة التفريغ متعددة المناطق والتحميل التلقائي",
          "en": "Multi-zone vacuum table & auto loading"
        }
      },
      {
        "src": "assets/images/machines/det_nest_2.jpg",
        "cap": {
          "fr": "Tête CNC ATC, étiquetage & convoyeur de sortie",
          "ar": "رأس CNC وملصقات تلقائية وسير التفريغ",
          "en": "ATC CNC head, labeling & outfeed conveyor"
        }
      }
    ]
  },
  {
    "id": "ncp3109",
    "code": "NCP3109",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-ptp",
    "catLabel": {
      "fr": "Centre d'usinage CNC (Portes & Murs)",
      "ar": "مركز تشغيل CNC للأبواب والجدران",
      "en": "CNC Machining Center (PTP)"
    },
    "subtitle": {
      "fr": "Centre d'usinage CNC portes, panneaux muraux & armoires – 3 100 × 900 mm",
      "ar": "مركز تشغيل CNC للأبواب والألواح الجدارية والخزائن – 3100×900 مم",
      "en": "CNC machining center for doors, wall panels & cabinets – 3,100 × 900 mm"
    },
    "summary": {
      "fr": "Centre d'usinage CNC spécialisé portes intérieures et habillages muraux : format 3 100 × 900 mm, grande hauteur Z, table à vide 6 zones (5,5 kW), broche 9 kW et magasin 12 outils.",
      "ar": "مركز تشغيل CNC متخصص للأبواب والألواح الجدارية بمقاس 3100×900 مم، 6 مناطق تفريغ، مغزل 9 كيلوواط ومخزن 12 أداة.",
      "en": "Dedicated CNC machining center for doors, wall panels, and tall fronts with 3,100 × 900 mm range, 6 independent vacuum zones, 9 kW spindle, and 12-slot ATC."
    },
    "highlights": {
      "fr": [
        "Capacité 3 100 × 900 mm parfaitement adaptée aux portes et panneaux muraux.",
        "Broche principale 9 kW + magasin automatique d'outils 12 positions.",
        "Table à vide 6 zones indépendantes (5,5 kW) + serrage mécanique.",
        "Vitesses X/Y/Z de 50 / 50 / 20 m/min et bâti portique rigide."
      ],
      "ar": [
        "مقاس 3100×900 مم مثالي للأبواب والألواح الجدارية.",
        "مغزل 9 كيلوواط ومخزن أدوات آلي 12 موضعاً.",
        "طاولة تفريغ 6 مناطق مستقلة (5.5 كيلوواط) مع مشابك تثبيت.",
        "سرعة محاور 50 / 50 / 20 م/دقيقة."
      ],
      "en": [
        "3,100 × 900 mm capacity tailored for doors and architectural panels.",
        "9 kW main spindle + 12-position automatic tool changer.",
        "6 independent vacuum zones (5.5 kW pump) + clamping bars.",
        "50 / 50 / 20 m/min travel speeds on rigid gantry frame."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Usinage max.",
          "ar": "أقصى تشغيل",
          "en": "Max size"
        },
        "v": {
          "fr": "3 100 × 900 mm",
          "ar": "3 100 × 900 mm",
          "en": "3 100 × 900 mm"
        }
      },
      {
        "k": {
          "fr": "Broche / Vide",
          "ar": "المغزل / التفريغ",
          "en": "Spindle / Vac"
        },
        "v": {
          "fr": "9 kW ATC 12 · 6 zones",
          "ar": "9 كيلوواط ATC 12 · 6 مناطق",
          "en": "9 kW 12-slot ATC · 6 zones"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "2 200 kg / 21 kW",
          "ar": "2 200 kg / 21 kW",
          "en": "2 200 kg / 21 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Capacité d'usinage / Vitesses",
          "ar": "قدرة التشغيل / السرعات",
          "en": "Machining capacity / Speeds"
        },
        {
          "fr": "3 100 × 900 mm / 50 / 50 / 20 m/min",
          "ar": "3 100 × 900 mm / 50 / 50 / 20 m/min",
          "en": "3 100 × 900 mm / 50 / 50 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broche principale / ATC",
          "ar": "المغزل الرئيسي / مخزن الأدوات ATC",
          "en": "Main spindle / ATC"
        },
        {
          "fr": "9 kW / 12 positions",
          "ar": "9 كيلوواط / 12 موضعاً",
          "en": "9 kW / 12 positions"
        }
      ],
      [
        {
          "fr": "Table à vide",
          "ar": "طاولة التفريغ",
          "en": "Vacuum table"
        },
        {
          "fr": "6 zones indépendantes (pompe 5,5 kW)",
          "ar": "6 مناطق تفريغ مستقلة (مضخة 5.5 كيلوواط)",
          "en": "6 independent zones (5.5 kW pump)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "21 kW (380 V / 50 Hz) / 2 200 kg",
          "ar": "21 kW (380 V / 50 Hz) / 2 200 kg",
          "en": "21 kW (380 V / 50 Hz) / 2 200 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "4 400 × 2 250 × 3 350 mm",
          "ar": "4 400 × 2 250 × 3 350 mm",
          "en": "4 400 × 2 250 × 3 350 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ncp3109.pdf",
    "images": [
      {
        "src": "assets/images/machines/ncp3109_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NCP3109",
          "ar": "المنظر العام — NANXING NCP3109",
          "en": "Main view — NANXING NCP3109"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ncg3212",
    "code": "NCG3212",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-ptp",
    "catLabel": {
      "fr": "Centre d'usinage CNC (Portes & Murs)",
      "ar": "مركز تشغيل CNC للأبواب والجدران",
      "en": "CNC Machining Center (PTP)"
    },
    "subtitle": {
      "fr": "Centre d'usinage CNC grand dégagement portes & murs – 3 200 × 1 220 mm / 12 zones",
      "ar": "مركز تشغيل CNC للأبواب والجدران والخزائن – 3200×1220 مم / 12 منطقة",
      "en": "High-clearance CNC machining center for doors & wall panels – 3,200 × 1,220 mm"
    },
    "summary": {
      "fr": "Centre d'usinage CNC grand dégagement Z pour portes, boiseries 3D et panneaux cintrés (3 200 × 1 220 mm), doté de 12 zones de vide indépendantes (7,5 kW) et d'un magasin rotatif suiveur.",
      "ar": "مركز تشغيل CNC بارتفاع Z كبير للأبواب والألواح ثلاثية الأبعاد والمنحنية بمقاس 3200×1220 مم و12 منطقة تفريغ.",
      "en": "High-clearance CNC machining center (3,200 × 1,220 mm) for doors, 3D wall panels, and curved workpieces with 12 independent vacuum zones (7.5 kW)."
    },
    "highlights": {
      "fr": [
        "Table 3 200 × 1 220 mm avec 12 zones de vide indépendantes (7,5 kW).",
        "Grand dégagement sous portique adapté aux portes épaisses et pièces cintrées.",
        "Magasin d'outils carrousel suiveur et pupitre PC indépendant.",
        "Vitesses rapides 50 / 50 / 20 m/min et structure lourde 2 800 kg."
      ],
      "ar": [
        "طاولة 3200×1220 مم بـ 12 منطقة تفريغ مستقلة (7.5 كيلوواط).",
        "ارتفاع تشغيل كبير مناسب للأبواب والقطع المنحنية.",
        "مخزن أدوات دوّار مرافق ولوحة تحكم مستقلة.",
        "هيكل صلب بوزن 2800 كغ."
      ],
      "en": [
        "3,200 × 1,220 mm table with 12 independent vacuum zones (7.5 kW).",
        "High gantry clearance suited for thick doors and arched panels.",
        "Following rotary tool magazine and standalone control console.",
        "50 / 50 / 20 m/min speeds on heavy 2,800 kg frame."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Usinage max.",
          "ar": "أقصى تشغيل",
          "en": "Max size"
        },
        "v": {
          "fr": "3 200 × 1 220 mm",
          "ar": "3 200 × 1 220 mm",
          "en": "3 200 × 1 220 mm"
        }
      },
      {
        "k": {
          "fr": "Table à vide",
          "ar": "التفريغ",
          "en": "Vacuum"
        },
        "v": {
          "fr": "12 zones indép. (7,5 kW)",
          "ar": "12 منطقة تفريغ مستقلة (7.5 كيلوواط)",
          "en": "12 indep. zones (7.5 kW)"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "2 800 kg / 24 kW",
          "ar": "2 800 kg / 24 kW",
          "en": "2 800 kg / 24 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Capacité d'usinage / Vitesses",
          "ar": "قدرة التشغيل / السرعات",
          "en": "Machining capacity / Speeds"
        },
        {
          "fr": "3 200 × 1 220 mm / 50 / 50 / 20 m/min",
          "ar": "3 200 × 1 220 mm / 50 / 50 / 20 m/min",
          "en": "3 200 × 1 220 mm / 50 / 50 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Table à vide",
          "ar": "طاولة التفريغ",
          "en": "Vacuum table"
        },
        {
          "fr": "12 zones indépendantes (pompe 7,5 kW)",
          "ar": "12 منطقة تفريغ مستقلة (مضخة 7.5 كيلوواط)",
          "en": "12 independent zones (7.5 kW pump)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "24 kW (380 V / 50 Hz) / 2 800 kg",
          "ar": "24 kW (380 V / 50 Hz) / 2 800 kg",
          "en": "24 kW (380 V / 50 Hz) / 2 800 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "4 400 × 2 500 × 3 550 mm",
          "ar": "4 400 × 2 500 × 3 550 mm",
          "en": "4 400 × 2 500 × 3 550 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ncg3212.pdf",
    "images": [
      {
        "src": "assets/images/machines/ncg3212_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NCG3212",
          "ar": "المنظر العام — NANXING NCG3212",
          "en": "Main view — NANXING NCG3212"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ncb2808m",
    "code": "NCB2808M",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-ptp",
    "catLabel": {
      "fr": "Perceuse-fraiseuse CNC Portes",
      "ar": "مركز تثقيب وتفريز أبواب CNC",
      "en": "CNC Cabinet Door Center"
    },
    "subtitle": {
      "fr": "Centre de perçage-fraisage CNC portes d'armoires – Multi-broches & Lamello 45°",
      "ar": "مركز تثقيب وتفريز CNC لأبواب الخزائن – مغازل متعددة و Lamello 45°",
      "en": "CNC machining center for cabinet doors – Multi-spindle & 45° Lamello"
    },
    "summary": {
      "fr": "Centre d'usinage spécialisé portes d'armoires réunissant broche verticale ATC 9 kW (carrousel suiveur 8 outils), broches horizontales 6 + 3,5 kW et broches 45° dédiées aux connecteurs Lamello.",
      "ar": "مركز تشغيل متخصص لأبواب الخزائن يجمع مغزل ATC 9 كيلوواط (8 أدوات)، مغازل أفقية 6 + 3.5 كيلوواط ومغازل 45° لـ Lamello.",
      "en": "Specialized cabinet door CNC center uniting a 9 kW ATC spindle (8-slot following carousel), 6 + 3.5 kW horizontal spindles, and 45° Lamello units."
    },
    "highlights": {
      "fr": [
        "Tête multi-broches : 9 kW ATC + 6 & 3,5 kW horiz. + 2,2 kW × 2 à 45° (Lamello).",
        "Magasin carrousel suiveur 8 positions pour changements d'outils rapides.",
        "Pièces étroites dès 30 mm jusqu'à 3 100 × 800 mm, axe X 80 m/min.",
        "Options broche charnières et broche à changement manuel."
      ],
      "ar": [
        "رأس متعدد المغازل: 9 كيلوواط ATC + أفقية 6 و3.5 + 45° لـ Lamello.",
        "مخزن دوّار مرافق 8 مواضع لتبديل فوري للأدوات.",
        "أقل عرض قطعة 30 مم حتى 3100×800 مم وسرعة X 80 م/دقيقة.",
        "خيار مغزل مخصص لمفصلات الأبواب."
      ],
      "en": [
        "Multi-spindle head: 9 kW ATC + 6 & 3.5 kW horizontal + 45° Lamello units.",
        "8-slot following carousel tool changer.",
        "Min. panel width 30 mm up to 3,100 × 800 mm, 80 m/min X speed.",
        "Optional hinge-hole and manual tool-change spindles."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Format",
          "ar": "المقاس",
          "en": "Range"
        },
        "v": {
          "fr": "3 100 × 800 mm (min. 30 mm)",
          "ar": "3100 × 800 مم (أدنى عرض 30 مم)",
          "en": "3,100 × 800 mm (min. 30 mm)"
        }
      },
      {
        "k": {
          "fr": "ATC / Spécial",
          "ar": "ATC / ميزات",
          "en": "ATC / Spec"
        },
        "v": {
          "fr": "8 outils + 45° Lamello",
          "ar": "8 أدوات + Lamello 45°",
          "en": "8 tools + 45° Lamello"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "2 700 kg / 34 kW",
          "ar": "2 700 kg / 34 kW",
          "en": "2 700 kg / 34 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Capacité d'usinage (max / min)",
          "ar": "قدرة التشغيل (أقصى / أدنى)",
          "en": "Machining capacity (max / min)"
        },
        {
          "fr": "3 100 × 800 mm / largeur mini. 30 mm",
          "ar": "3100 × 800 مم / أدنى عرض 30 مم",
          "en": "3,100 × 800 mm / min. width 30 mm"
        }
      ],
      [
        {
          "fr": "Vitesses axes (X / Y / Z)",
          "ar": "سرعات المحاور (X / Y / Z)",
          "en": "Axis speeds (X / Y / Z)"
        },
        {
          "fr": "80 / 20 / 20 m/min",
          "ar": "80 / 20 / 20 m/min",
          "en": "80 / 20 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Broches",
          "ar": "المغازل",
          "en": "Spindles"
        },
        {
          "fr": "9 kW ATC + 6 & 3,5 kW horiz. + 2,2 kW × 2 (45°) + perçage",
          "ar": "9 كيلوواط ATC + أفقية 6 و 3.5 + 2.2×2 (45°) + تثقيب",
          "en": "9 kW ATC + 6 & 3.5 kW horiz. + 2.2 kW × 2 (45°) + drilling"
        }
      ],
      [
        {
          "fr": "Magasin d'outils",
          "ar": "مخزن الأدوات",
          "en": "Tool magazine"
        },
        {
          "fr": "Carrousel suiveur 8 positions",
          "ar": "مخزن دوّار مرافق 8 مواضع",
          "en": "8-position following carousel"
        }
      ],
      [
        {
          "fr": "Puissance totale / Poids net",
          "ar": "القدرة الإجمالية / الوزن الصافي",
          "en": "Total power / Net weight"
        },
        {
          "fr": "34 kW (380 V / 50 Hz) / 2 700 kg",
          "ar": "34 kW (380 V / 50 Hz) / 2 700 kg",
          "en": "34 kW (380 V / 50 Hz) / 2 700 kg"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "5 420 × 2 720 × 2 340 mm",
          "ar": "5 420 × 2 720 × 2 340 mm",
          "en": "5 420 × 2 720 × 2 340 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ncb2808m.pdf",
    "images": [
      {
        "src": "assets/images/machines/ncb2808m_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NCB2808M",
          "ar": "المنظر العام — NANXING NCB2808M",
          "en": "Main view — NANXING NCB2808M"
        }
      },
      {
        "src": "assets/images/machines/ncb2808m_d1.jpg",
        "cap": {
          "fr": "Magasin carrousel suiveur 8 positions",
          "ar": "مخزن أدوات دوّار مرافق 8 مواضع",
          "en": "8-slot following tool changer"
        }
      },
      {
        "src": "assets/images/machines/ncb2808m_d2.jpg",
        "cap": {
          "fr": "Maintien haute précision dès 30 mm de largeur",
          "ar": "تثبيت عالي الدقة بدءاً من عرض 30 مم",
          "en": "High-precision clamping down to 30 mm"
        }
      }
    ]
  },
  {
    "id": "ncg6018-5af",
    "code": "NCG6018-5A F",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-ptp",
    "catLabel": {
      "fr": "Centre d'usinage CNC 5 Axes",
      "ar": "مركز تشغيل CNC خماسي المحاور",
      "en": "CNC 5-Axis Machining Center"
    },
    "subtitle": {
      "fr": "Centre d'usinage CNC 5 Axes Hiteco 12 kW – Table consoles servo 6 000 × 1 850 mm",
      "ar": "مركز تشغيل CNC خماسي المحاور Hiteco 12 كيلوواط – 6000×1850 مم",
      "en": "5-Axis CNC machining center – Hiteco 12 kW & servo pod-and-rail table"
    },
    "summary": {
      "fr": "Centre d'usinage CNC 5 axes interpolés avec tête italienne Hiteco 12 kW, consoles et ventouses à déplacement servo-automatique, magasin 20 outils et bloc de perçage complet. Version 4,3 m NCG4316-5A F/M disponible.",
      "ar": "مركز تشغيل CNC خماسي المحاور برأس Hiteco إيطالي 12 كيلوواط، عوارض وماصات تتحرك تلقائياً بالسيرفو ومخزن 20 أداة.",
      "en": "True 5-axis CNC machining center featuring an Italian 12 kW Hiteco 5-axis head, servo-positioned rails & vacuum pods, 20-tool ATC, and full drill block."
    },
    "highlights": {
      "fr": [
        "Tête 5 axes rotative Hiteco 12 kW pour usinages 3D complexes.",
        "Consoles et ventouses motorisées servo à positionnement automatique.",
        "Bloc perçage (14 vert. + 8 X + 8 Y horiz.) + magasin 20 outils.",
        "Format 6 000 × 1 850 mm ou version 4 300 × 1 650 mm (NCG4316-5A F/M)."
      ],
      "ar": [
        "رأس خماسي المحاور Hiteco بقوة 12 كيلوواط للتشغيل ثلاثي الأبعاد.",
        "عوارض وماصات شفط آلية الحركة بالسيرفو.",
        "وحدة تثقيب متكاملة (14 عمودية + 16 أفقية) ومخزن 20 أداة.",
        "متوفر بمقاس 6000×1850 مم أو 4300×1650 مم (NCG4316-5A)."
      ],
      "en": [
        "Rotatable 12 kW Hiteco 5-axis head for complex 3D contouring.",
        "Servo-driven rail table and vacuum pods for fast setup.",
        "Integrated drilling unit (14V + 8X + 8Y) & 20-slot tool magazine.",
        "6,000 × 1,850 mm or 4,300 × 1,650 mm (NCG4316-5A F/M)."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Format max.",
          "ar": "أقصى تشغيل",
          "en": "Max size"
        },
        "v": {
          "fr": "6 000 × 1 850 mm",
          "ar": "6 000 × 1 850 mm",
          "en": "6 000 × 1 850 mm"
        }
      },
      {
        "k": {
          "fr": "Tête / ATC",
          "ar": "الرأس / ATC",
          "en": "Head / ATC"
        },
        "v": {
          "fr": "5 Axes Hiteco 12 kW · 20 outils",
          "ar": "5 محاور Hiteco 12 كيلوواط · 20 أداة",
          "en": "5-Axis Hiteco 12 kW · 20 tools"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "40,8 kW (pompe 7,5 kW)",
          "ar": "40.8 كيلوواط (مضخة 7.5 كيلوواط)",
          "en": "40.8 kW (7.5 kW pump)"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Capacité d'usinage max.",
          "ar": "أقصى قدرة تشغيل",
          "en": "Max machining capacity"
        },
        {
          "fr": "6 000 × 1 850 mm (NCG4316-5A : 4 300 × 1 650 mm)",
          "ar": "6 000 × 1 850 mm (NCG4316-5A : 4 300 × 1 650 mm)",
          "en": "6 000 × 1 850 mm (NCG4316-5A : 4 300 × 1 650 mm)"
        }
      ],
      [
        {
          "fr": "Vitesses axes (X / Y / Z)",
          "ar": "سرعات المحاور (X / Y / Z)",
          "en": "Axis speeds (X / Y / Z)"
        },
        {
          "fr": "60 / 60 / 15 m/min",
          "ar": "60 / 60 / 15 m/min",
          "en": "60 / 60 / 15 m/min"
        }
      ],
      [
        {
          "fr": "Tête 5 axes / Magasin",
          "ar": "رأس 5 محاور / مخزن الأدوات",
          "en": "5-Axis head / Magazine"
        },
        {
          "fr": "Hiteco 12 kW 5 axes / 20 positions",
          "ar": "Hiteco 12 كيلوواط 5 محاور / 20 موضعاً",
          "en": "Hiteco 12 kW 5-axis / 20 positions"
        }
      ],
      [
        {
          "fr": "Bloc de perçage",
          "ar": "وحدة التثقيب",
          "en": "Drilling block"
        },
        {
          "fr": "14 vert. + horiz. X (2×4) & Y (2×4)",
          "ar": "14 عمودية + أفقية X (2×4) و Y (2×4)",
          "en": "14 vert. + horiz. X (2×4) & Y (2×4)"
        }
      ],
      [
        {
          "fr": "Table / Pompe à vide",
          "ar": "الطاولة / مضخة التفريغ",
          "en": "Table / Vacuum pump"
        },
        {
          "fr": "Consoles & ventouses servo / 7,5 kW",
          "ar": "عوارض وماصات بالسيرفو / 7.5 كيلوواط",
          "en": "Servo rails & vacuum pods / 7.5 kW"
        }
      ],
      [
        {
          "fr": "Puissance / Dimensions",
          "ar": "القدرة / الأبعاد",
          "en": "Power / Dimensions"
        },
        {
          "fr": "40,8 kW / 8 430 × 4 675 × 2 970 mm",
          "ar": "40.8 kW / 8 430 × 4 675 × 2 970 mm",
          "en": "40.8 kW / 8 430 × 4 675 × 2 970 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ncg6018-5af.pdf",
    "images": [
      {
        "src": "assets/images/machines/ncg6018_5af_main.jpg",
        "cap": {
          "fr": "Vue générale — Centre 5 Axes NCG6018-5A F",
          "ar": "المنظر العام — مركز 5 محاور NCG6018-5A F",
          "en": "Main view — 5-Axis NCG6018-5A F"
        }
      },
      {
        "src": "assets/images/machines/ncg6018_5af_d1.jpg",
        "cap": {
          "fr": "Tête 5 axes rotative Hiteco 12 kW",
          "ar": "رأس خماسي المحاور Hiteco 12 كيلوواط",
          "en": "Rotatable Hiteco 5-axis spindle"
        }
      },
      {
        "src": "assets/images/machines/ncg6018_5af_d2.jpg",
        "cap": {
          "fr": "Consoles et ventouses à déplacement servo automatique",
          "ar": "عوارض وماصات شفط آلية بالسيرفو",
          "en": "Automatic servo-positioned rails & pods"
        }
      }
    ]
  },
  {
    "id": "npl440d",
    "code": "NPL440D",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-rear",
    "catLabel": {
      "fr": "Scie CNC chargement arrière",
      "ar": "منشار CNC تغذية خلفية",
      "en": "Rear Feed Beam Saw"
    },
    "subtitle": {
      "fr": "Scie CNC chargement arrière double pousseur grand format 4 400 mm (sans fosse)",
      "ar": "منشار ألواح CNC تغذية خلفية بدافعين للمقاسات الكبرى 4400 مم (بدون حفرة)",
      "en": "4,400 mm large-format rear-feed twin-pusher CNC beam saw (pit-free)"
    },
    "summary": {
      "fr": "Scie à panneaux CNC grand format 4 400 mm à chargement arrière par table 4 colonnes sans fosse (jusqu'à 4 200 × 2 440 mm) et double pousseur indépendant 11+2 pinces.",
      "ar": "منشار ألواح CNC للمقاسات الكبرى 4400 مم بطاولة رفع خلفية 4 أعمدة بدون حفرة ودافعين مستقلين (11+2 ملقط).",
      "en": "4,400 mm heavy rear-feed CNC beam saw with 4-column pit-free lifting table (up to 4,200 × 2,440 mm) and 11+2 independent twin pushers."
    },
    "highlights": {
      "fr": [
        "Coupe grand format 4 400 mm × 120 mm avec double pousseur indépendant.",
        "Chargement arrière jusqu'à 4 200 × 2 440 mm sans fosse.",
        "Chariot rapide 100 / 120 m/min et 11+2 pinces pneumatiques.",
        "Moteur principal 18,5 kW (opt. 22 kW) + inciseur 2,2 kW."
      ],
      "ar": [
        "طول قص 4400 مم وارتفاع 120 مم بدافعين مستقلين.",
        "تغذية خلفية حتى 4200×2440 مم بدون حفرة.",
        "سرعة عربة 100 / 120 م/دقيقة مع 11+2 ملقط.",
        "محرك 18.5 كيلوواط (خيار 22 كيلوواط)."
      ],
      "en": [
        "4,400 × 120 mm max cut with independent twin pushers.",
        "Rear lifting table up to 4,200 × 2,440 mm (pit-free).",
        "100 / 120 m/min carriage speed & 11+2 grippers.",
        "18.5 kW (opt. 22 kW) main motor + 2.2 kW scoring."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "4 400 × 120 mm",
          "ar": "4 400 × 120 mm",
          "en": "4 400 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Format arrière",
          "ar": "التغذية الخلفية",
          "en": "Rear stack"
        },
        "v": {
          "fr": "4 200 × 2 440 mm",
          "ar": "4 200 × 2 440 mm",
          "en": "4 200 × 2 440 mm"
        }
      },
      {
        "k": {
          "fr": "Poids net",
          "ar": "الوزن",
          "en": "Weight"
        },
        "v": {
          "fr": "11 650 – 12 580 kg",
          "ar": "11 650 – 12 580 kg",
          "en": "11 650 – 12 580 kg"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe",
          "ar": "طول / ارتفاع القص",
          "en": "Cutting length / height"
        },
        {
          "fr": "4 400 mm / 120 mm",
          "ar": "4 400 mm / 120 mm",
          "en": "4 400 mm / 120 mm"
        }
      ],
      [
        {
          "fr": "Format max. chargement arrière",
          "ar": "أقصى مقاس تغذية خلفية",
          "en": "Max rear loading size"
        },
        {
          "fr": "4 200 × 2 440 mm",
          "ar": "4 200 × 2 440 mm",
          "en": "4 200 × 2 440 mm"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW (opt. 22 kW) / 2,2 kW",
          "ar": "18.5 كيلوواط (خيار 22) / 2.2 كيلوواط",
          "en": "18.5 kW (opt. 22 kW) / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot / Pousseurs",
          "ar": "سرعة العربة / الدافعين",
          "en": "Carriage / twin pushers speed"
        },
        {
          "fr": "100–120 m/min / 85 & 52 m/min (11+2 pinces)",
          "ar": "100–120 م/دقيقة / 85 و 52 م/دقيقة (11+2 ملقط)",
          "en": "100–120 m/min / 85 & 52 m/min (11+2 clamps)"
        }
      ],
      [
        {
          "fr": "Poids / Encombrement",
          "ar": "الوزن / الأبعاد",
          "en": "Weight / Footprint"
        },
        {
          "fr": "11 650–12 580 kg / 11 700 × 10 800 × 2 020 mm",
          "ar": "11 650–12 580 kg / 11 700 × 10 800 × 2 020 mm",
          "en": "11 650–12 580 kg / 11 700 × 10 800 × 2 020 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npl440d.pdf",
    "images": [
      {
        "src": "assets/images/machines/npl440d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPL440D",
          "ar": "المنظر العام — NANXING NPL440D",
          "en": "Main view — NANXING NPL440D"
        }
      },
      {
        "src": "assets/images/machines/det_rear_1.jpg",
        "cap": {
          "fr": "Table élévatrice arrière & chargement de piles",
          "ar": "طاولة الرفع الخلفية وتغذية الرزم",
          "en": "Rear lifting table & stack infeed"
        }
      },
      {
        "src": "assets/images/machines/det_rear_2.jpg",
        "cap": {
          "fr": "Pinces pneumatiques & chariot de scie servo",
          "ar": "الملاقط الهوائية وعربة المنشار السيرفو",
          "en": "Pneumatic grippers & servo saw carriage"
        }
      }
    ]
  },
  {
    "id": "npl380hg",
    "code": "NPL380HG",
    "prevCode": "",
    "in2026": true,
    "catL1": "sizing",
    "catL2": "panel-dividing-saw",
    "catL3": "saw-rear",
    "catLabel": {
      "fr": "Scie CNC chargement arrière",
      "ar": "منشار CNC تغذية خلفية",
      "en": "Rear Feed Beam Saw"
    },
    "subtitle": {
      "fr": "Scie CNC lourde chargement arrière table sans fosse – 3 800 mm / 120 mm",
      "ar": "منشار ألواح CNC ثقيل بتغذية خلفية بدون حفرة – 3800 مم / 120 مم",
      "en": "Heavy-duty rear-feed CNC beam saw with pit-free lift table – 3,800 mm"
    },
    "summary": {
      "fr": "Scie CNC lourde (11–12 tonnes) à chargement arrière 4 colonnes sans fosse pour formats jusqu'à 3 660 × 2 440 mm et piles de 120 mm.",
      "ar": "منشار CNC ثقيل بتغذية خلفية عبر طاولة 4 أعمدة بدون حفرة لألواح 3660×2440 مم وارتفاع 120 مم.",
      "en": "Heavy-duty 11–12 ton rear-feed beam saw with pit-free 4-column lifting table handling 3,660 × 2,440 mm stacks up to 120 mm."
    },
    "highlights": {
      "fr": [
        "Longueur de coupe 3 800 mm × hauteur 120 mm.",
        "Chargement arrière sans fosse jusqu'à 3 660 × 2 440 mm.",
        "Moteur 18,5 kW (opt. 22 kW), 10 pinces, chariot 90/120 m/min.",
        "Châssis lourd 11 060 – 12 000 kg pour usage posté."
      ],
      "ar": [
        "طول قص 3800 مم وارتفاع 120 مم.",
        "تغذية خلفية بدون حفرة حتى 3660×2440 مم.",
        "محرك 18.5 (خيار 22) كيلوواط و10 ملاقط.",
        "هيكل ثقيل 11–12 طن للعمل المستمر."
      ],
      "en": [
        "3,800 mm cut length × 120 mm height.",
        "Pit-free rear loading up to 3,660 × 2,440 mm.",
        "18.5 kW (opt. 22 kW) motor, 10 clamps, 90/120 m/min.",
        "Heavy 11,060–12,000 kg construction."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Coupe max.",
          "ar": "أقصى قص",
          "en": "Max cut"
        },
        "v": {
          "fr": "3 800 × 120 mm",
          "ar": "3 800 × 120 mm",
          "en": "3 800 × 120 mm"
        }
      },
      {
        "k": {
          "fr": "Format arrière",
          "ar": "التغذية الخلفية",
          "en": "Rear stack"
        },
        "v": {
          "fr": "3 660 × 2 440 mm",
          "ar": "3 660 × 2 440 mm",
          "en": "3 660 × 2 440 mm"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "11 060 kg / 40 kW",
          "ar": "11 060 kg / 40 kW",
          "en": "11 060 kg / 40 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Longueur / Hauteur de coupe",
          "ar": "طول / ارتفاع القص",
          "en": "Cutting length / height"
        },
        {
          "fr": "3 800 mm / 120 mm",
          "ar": "3 800 mm / 120 mm",
          "en": "3 800 mm / 120 mm"
        }
      ],
      [
        {
          "fr": "Format max. chargement arrière",
          "ar": "أقصى مقاس تغذية خلفية",
          "en": "Max rear loading size"
        },
        {
          "fr": "3 660 × 2 440 mm",
          "ar": "3 660 × 2 440 mm",
          "en": "3 660 × 2 440 mm"
        }
      ],
      [
        {
          "fr": "Moteur principal / inciseur",
          "ar": "المحرك الرئيسي / محرك التحزيز",
          "en": "Main / scoring motor"
        },
        {
          "fr": "18,5 kW (opt. 22 kW) / 2,2 kW",
          "ar": "18.5 كيلوواط (خيار 22) / 2.2 كيلوواط",
          "en": "18.5 kW (opt. 22 kW) / 2.2 kW"
        }
      ],
      [
        {
          "fr": "Vitesse chariot / Pinces",
          "ar": "سرعة العربة / الملاقط",
          "en": "Carriage speed / grippers"
        },
        {
          "fr": "90–120 m/min / 10 unités (85 m/min)",
          "ar": "90–120 م/دقيقة / 10 ملاقط (85 م/دقيقة)",
          "en": "90–120 m/min / 10 units (85 m/min)"
        }
      ],
      [
        {
          "fr": "Puissance / Poids / Dimensions",
          "ar": "القدرة / الوزن / الأبعاد",
          "en": "Power / Weight / Dimensions"
        },
        {
          "fr": "40 kW / 11 060–12 000 kg / 11 380 × 6 700 × 2 020 mm",
          "ar": "40 kW / 11 060–12 000 kg / 11 380 × 6 700 × 2 020 mm",
          "en": "40 kW / 11 060–12 000 kg / 11 380 × 6 700 × 2 020 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_npl380hg.pdf",
    "images": [
      {
        "src": "assets/images/machines/npl380hg_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NPL380HG",
          "ar": "المنظر العام — NANXING NPL380HG",
          "en": "Main view — NANXING NPL380HG"
        }
      },
      {
        "src": "assets/images/machines/det_rear_1.jpg",
        "cap": {
          "fr": "Table élévatrice arrière & chargement de piles",
          "ar": "طاولة الرفع الخلفية وتغذية الرزم",
          "en": "Rear lifting table & stack infeed"
        }
      },
      {
        "src": "assets/images/machines/det_rear_2.jpg",
        "cap": {
          "fr": "Pinces pneumatiques & chariot de scie servo",
          "ar": "الملاقط الهوائية وعربة المنشار السيرفو",
          "en": "Pneumatic grippers & servo saw carriage"
        }
      }
    ]
  },
  {
    "id": "nb880h2m",
    "code": "NB880H2M",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse intelligente ultra-rapide 45 m/min – Double 12 pistes servo & double rainurage",
      "ar": "ماكينة لصق حواف ذكية فائقة السرعة 45 م/دقيقة – 24 مسار شريط بالسيرفو",
      "en": "Ultra-fast 45 m/min intelligent edge bander – Dual 12-ch servo feed & top grooving"
    },
    "summary": {
      "fr": "Plaqueuse intelligente ultra-rapide 45 m/min – Double 12 pistes servo & double rainurage. Construction industrielle Nanxing 2026 adaptée à la production continue (25 / 32 / 45 m/min, épaisseur panneaux 9–60 mm, puissance 61,5 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف ذكية فائقة السرعة 45 م/دقيقة – 24 مسار شريط بالسيرفو. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 25 / 32 / 45 m/min، سمك 9–60 mm، قدرة 61,5 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Ultra-fast 45 m/min intelligent edge bander – Dual 12-ch servo feed & top grooving. Heavy-duty 2026 Nanxing industrial platform built for continuous production (25 / 32 / 45 m/min, panel thickness 9–60 mm, total power 61,5 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 25 / 32 / 45 m/min pour panneaux 9–60 mm.",
        "Configuration clé : 45 m/min · 2×12 pistes.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 25 / 32 / 45 m/min لألواح بسمك 9–60 mm.",
        "الميزة الرئيسية: 45 م/دقيقة · 2×12 مسار شريط.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 25 / 32 / 45 m/min for 9–60 mm panels.",
        "Key configuration: 45 m/min · 2×12 tape channels.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "25 / 32 / 45 m/min",
          "ar": "25 / 32 / 45 m/min",
          "en": "25 / 32 / 45 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "45 m/min · 2×12 pistes",
          "ar": "45 م/دقيقة · 2×12 مسار شريط",
          "en": "45 m/min · 2×12 tape channels"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "61,5 kW · 12 800 mm",
          "ar": "61.5 kW · 12 800 mm",
          "en": "61.5 kW · 12 800 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "25 / 32 / 45 m/min",
          "ar": "25 / 32 / 45 m/min",
          "en": "25 / 32 / 45 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–60 mm / 0,4 – 3 mm",
          "ar": "9–60 mm / 0.4 – 3 mm",
          "en": "9–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "61,5 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "61.5 kW / 380 V – 3 Ph – 50 Hz",
          "en": "61.5 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "12 800 × 900 × 1 900 mm",
          "ar": "12 800 × 900 × 1 900 mm",
          "en": "12 800 × 900 × 1 900 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb880h2m.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb880h2m_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB880H2M",
          "ar": "المنظر العام — NANXING NB880H2M",
          "en": "Main view — NANXING NB880H2M"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb870m",
    "code": "NB870M",
    "prevCode": "NB9-Smart",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse intelligente haute vitesse 45 m/min – Double encollage & Full Servo",
      "ar": "ماكينة لصق حواف ذكية 45 م/دقيقة – تغرية مزدوجة وتحكم سيرفو كامل",
      "en": "45 m/min intelligent edge bander – Dual gluing & full servo"
    },
    "summary": {
      "fr": "Plaqueuse intelligente haute vitesse 45 m/min – Double encollage & Full Servo. Construction industrielle Nanxing 2026 adaptée à la production continue (25 / 32 / 45 m/min, épaisseur panneaux 9–60 mm, puissance 61,5 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف ذكية 45 م/دقيقة – تغرية مزدوجة وتحكم سيرفو كامل. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 25 / 32 / 45 m/min، سمك 9–60 mm، قدرة 61,5 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "45 m/min intelligent edge bander – Dual gluing & full servo. Heavy-duty 2026 Nanxing industrial platform built for continuous production (25 / 32 / 45 m/min, panel thickness 9–60 mm, total power 61,5 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 25 / 32 / 45 m/min pour panneaux 9–60 mm.",
        "Configuration clé : 45 m/min · Full Servo.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 25 / 32 / 45 m/min لألواح بسمك 9–60 mm.",
        "الميزة الرئيسية: 45 m/min · Full Servo.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 25 / 32 / 45 m/min for 9–60 mm panels.",
        "Key configuration: 45 m/min · Full Servo.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "25 / 32 / 45 m/min",
          "ar": "25 / 32 / 45 m/min",
          "en": "25 / 32 / 45 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "45 m/min · Full Servo",
          "ar": "45 m/min · Full Servo",
          "en": "45 m/min · Full Servo"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "61,5 kW · 11 500 mm",
          "ar": "61.5 kW · 11 500 mm",
          "en": "61.5 kW · 11 500 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "25 / 32 / 45 m/min",
          "ar": "25 / 32 / 45 m/min",
          "en": "25 / 32 / 45 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–60 mm / 0,4 – 3 mm",
          "ar": "9–60 mm / 0.4 – 3 mm",
          "en": "9–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "61,5 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "61.5 kW / 380 V – 3 Ph – 50 Hz",
          "en": "61.5 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 500 × 900 × 1 900 mm",
          "ar": "11 500 × 900 × 1 900 mm",
          "en": "11 500 × 900 × 1 900 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb870m.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb870m_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB870M",
          "ar": "المنظر العام — NANXING NB870M",
          "en": "Main view — NANXING NB870M"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb871d",
    "code": "NB871D",
    "prevCode": "NB10-Smart",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse intelligente automatique 32 m/min – Coupe servo & copiage de coins",
      "ar": "ماكينة لصق حواف ذكية 32 م/دقيقة – قطع أطراف بالسيرفو وتدوير زوايا",
      "en": "32 m/min intelligent auto edge bander – Servo end cut & corner rounding"
    },
    "summary": {
      "fr": "Plaqueuse intelligente automatique 32 m/min – Coupe servo & copiage de coins. Construction industrielle Nanxing 2026 adaptée à la production continue (20 / 25 / 32 m/min, épaisseur panneaux 9–60 mm, puissance 43,6 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف ذكية 32 م/دقيقة – قطع أطراف بالسيرفو وتدوير زوايا. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 20 / 25 / 32 m/min، سمك 9–60 mm، قدرة 43,6 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "32 m/min intelligent auto edge bander – Servo end cut & corner rounding. Heavy-duty 2026 Nanxing industrial platform built for continuous production (20 / 25 / 32 m/min, panel thickness 9–60 mm, total power 43,6 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 20 / 25 / 32 m/min pour panneaux 9–60 mm.",
        "Configuration clé : 32 m/min · PC Servo.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 20 / 25 / 32 m/min لألواح بسمك 9–60 mm.",
        "الميزة الرئيسية: 32 m/min · PC Servo.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 20 / 25 / 32 m/min for 9–60 mm panels.",
        "Key configuration: 32 m/min · PC Servo.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "20 / 25 / 32 m/min",
          "ar": "20 / 25 / 32 m/min",
          "en": "20 / 25 / 32 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "32 m/min · PC Servo",
          "ar": "32 m/min · PC Servo",
          "en": "32 m/min · PC Servo"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "43,6 kW · 10 400 mm",
          "ar": "43.6 kW · 10 400 mm",
          "en": "43.6 kW · 10 400 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "20 / 25 / 32 m/min",
          "ar": "20 / 25 / 32 m/min",
          "en": "20 / 25 / 32 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–60 mm / 0,4 – 3 mm",
          "ar": "9–60 mm / 0.4 – 3 mm",
          "en": "9–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "43,6 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "43.6 kW / 380 V – 3 Ph – 50 Hz",
          "en": "43.6 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 400 × 900 × 1 900 mm",
          "ar": "10 400 × 900 × 1 900 mm",
          "en": "10 400 × 900 × 1 900 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb871d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb871d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB871D",
          "ar": "المنظر العام — NANXING NB871D",
          "en": "Main view — NANXING NB871D"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb861d",
    "code": "NB861D",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse intelligente automatique 32 m/min – Châssis 8,6 m haute cadence",
      "ar": "ماكينة لصق حواف ذكية 32 م/دقيقة – هيكل 8.6 م للإنتاج العالي",
      "en": "32 m/min intelligent auto edge bander – 8.6 m straight-edge chassis"
    },
    "summary": {
      "fr": "Plaqueuse intelligente automatique 32 m/min – Châssis 8,6 m haute cadence. Construction industrielle Nanxing 2026 adaptée à la production continue (20 / 25 / 32 m/min, épaisseur panneaux 9–60 mm, puissance 40 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف ذكية 32 م/دقيقة – هيكل 8.6 م للإنتاج العالي. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 20 / 25 / 32 m/min، سمك 9–60 mm، قدرة 40 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "32 m/min intelligent auto edge bander – 8.6 m straight-edge chassis. Heavy-duty 2026 Nanxing industrial platform built for continuous production (20 / 25 / 32 m/min, panel thickness 9–60 mm, total power 40 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 20 / 25 / 32 m/min pour panneaux 9–60 mm.",
        "Configuration clé : 32 m/min · 8,6 m.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 20 / 25 / 32 m/min لألواح بسمك 9–60 mm.",
        "الميزة الرئيسية: 32 m/min · 8,6 m.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 20 / 25 / 32 m/min for 9–60 mm panels.",
        "Key configuration: 32 m/min · 8,6 m.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "20 / 25 / 32 m/min",
          "ar": "20 / 25 / 32 m/min",
          "en": "20 / 25 / 32 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "32 m/min · 8,6 m",
          "ar": "32 m/min · 8.6 m",
          "en": "32 m/min · 8.6 m"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "40 kW · 8 600 mm",
          "ar": "40 kW · 8 600 mm",
          "en": "40 kW · 8 600 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "20 / 25 / 32 m/min",
          "ar": "20 / 25 / 32 m/min",
          "en": "20 / 25 / 32 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–60 mm / 0,4 – 3 mm",
          "ar": "9–60 mm / 0.4 – 3 mm",
          "en": "9–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "40 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "40 kW / 380 V – 3 Ph – 50 Hz",
          "en": "40 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 600 × 900 × 1 900 mm",
          "ar": "8 600 × 900 × 1 900 mm",
          "en": "8 600 × 900 × 1 900 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb861d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb861d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB861D",
          "ar": "المنظر العام — NANXING NB861D",
          "en": "Main view — NANXING NB861D"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb783d",
    "code": "NB783D",
    "prevCode": "NB773MF",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse Laser + PUR bi-couleur – Commutation 1 clic chants arrondis / diamant 35°",
      "ar": "ماكينة لصق حواف بالليزر + PUR – تبديل بضغطة زر بين الحواف الدائرية والمائلة 35°",
      "en": "Laser + dual-color PUR edge bander – One-click switch radius & 35° diamond"
    },
    "summary": {
      "fr": "Plaqueuse Laser + PUR bi-couleur – Commutation 1 clic chants arrondis / diamant 35°. Construction industrielle Nanxing 2026 adaptée à la production continue (20 / 32 m/min, épaisseur panneaux 8–60 mm, puissance 42 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف بالليزر + PUR – تبديل بضغطة زر بين الحواف الدائرية والمائلة 35°. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 20 / 32 m/min، سمك 8–60 mm، قدرة 42 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Laser + dual-color PUR edge bander – One-click switch radius & 35° diamond. Heavy-duty 2026 Nanxing industrial platform built for continuous production (20 / 32 m/min, panel thickness 8–60 mm, total power 42 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 20 / 32 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Laser + PUR + 35°.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 20 / 32 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: Laser + PUR + 35°.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 20 / 32 m/min for 8–60 mm panels.",
        "Key configuration: Laser + PUR + 35°.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "20 / 32 m/min",
          "ar": "20 / 32 m/min",
          "en": "20 / 32 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Laser + PUR + 35°",
          "ar": "Laser + PUR + 35°",
          "en": "Laser + PUR + 35°"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "42 kW · 12 700 mm",
          "ar": "42 kW · 12 700 mm",
          "en": "42 kW · 12 700 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "20 / 32 m/min",
          "ar": "20 / 32 m/min",
          "en": "20 / 32 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "42 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "42 kW / 380 V – 3 Ph – 50 Hz",
          "en": "42 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "12 700 × 910 × 1 930 mm",
          "ar": "12 700 × 910 × 1 930 mm",
          "en": "12 700 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb783d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb783d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB783D",
          "ar": "المنظر العام — NANXING NB783D",
          "en": "Main view — NANXING NB783D"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb773d",
    "code": "NB773D",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse Laser + PUR – Courroie V-belt, racleur servo & pièces à encoches",
      "ar": "ماكينة لصق حواف بالليزر + PUR بحزام V-belt بدون خط غراء",
      "en": "Laser + PUR V-belt edge bander – Seamless zero-glue line & cutout panels"
    },
    "summary": {
      "fr": "Plaqueuse Laser + PUR – Courroie V-belt, racleur servo & pièces à encoches. Construction industrielle Nanxing 2026 adaptée à la production continue (18–26 m/min, épaisseur panneaux 8–60 mm, puissance 38,5 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف بالليزر + PUR بحزام V-belt بدون خط غراء. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18–26 m/min، سمك 8–60 mm، قدرة 38,5 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Laser + PUR V-belt edge bander – Seamless zero-glue line & cutout panels. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18–26 m/min, panel thickness 8–60 mm, total power 38,5 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18–26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Laser + PUR · V-belt.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18–26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: Laser + PUR · V-belt.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18–26 m/min for 8–60 mm panels.",
        "Key configuration: Laser + PUR · V-belt.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18–26 m/min",
          "ar": "18–26 m/min",
          "en": "18–26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Laser + PUR · V-belt",
          "ar": "Laser + PUR · V-belt",
          "en": "Laser + PUR · V-belt"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "38,5 kW · 10 100 mm",
          "ar": "38.5 kW · 10 100 mm",
          "en": "38.5 kW · 10 100 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18–26 m/min",
          "ar": "18–26 m/min",
          "en": "18–26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "38,5 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "38.5 kW / 380 V – 3 Ph – 50 Hz",
          "en": "38.5 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 100 × 910 × 1 930 mm",
          "ar": "10 100 × 910 × 1 930 mm",
          "en": "10 100 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb773d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb773d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB773D",
          "ar": "المنظر العام — NANXING NB773D",
          "en": "Main view — NANXING NB773D"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb673dnc",
    "code": "NB673DNC",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse Laser + PUR pour pièces étroites (dès 40 mm) – PC & 4 moteurs copiage",
      "ar": "ماكينة لصق حواف بالليزر + PUR للقطع الضيقة (من 40 مم) بتحكم PC",
      "en": "Laser + PUR narrow-part edge bander (from 40 mm) – PC & 4-motor rounding"
    },
    "summary": {
      "fr": "Plaqueuse Laser + PUR pour pièces étroites (dès 40 mm) – PC & 4 moteurs copiage. Construction industrielle Nanxing 2026 adaptée à la production continue (18–26 m/min, épaisseur panneaux 8–60 mm, puissance 37,5 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف بالليزر + PUR للقطع الضيقة (من 40 مم) بتحكم PC. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18–26 m/min، سمك 8–60 mm، قدرة 37,5 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Laser + PUR narrow-part edge bander (from 40 mm) – PC & 4-motor rounding. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18–26 m/min, panel thickness 8–60 mm, total power 37,5 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18–26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Laser + PUR · Étroit.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18–26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: ليزر + PUR · قطع ضيقة.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18–26 m/min for 8–60 mm panels.",
        "Key configuration: Laser + PUR · Narrow parts.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18–26 m/min",
          "ar": "18–26 m/min",
          "en": "18–26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Laser + PUR · Étroit",
          "ar": "ليزر + PUR · قطع ضيقة",
          "en": "Laser + PUR · Narrow parts"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "37,5 kW · 10 000 mm",
          "ar": "37.5 kW · 10 000 mm",
          "en": "37.5 kW · 10 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18–26 m/min",
          "ar": "18–26 m/min",
          "en": "18–26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "37,5 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "37.5 kW / 380 V – 3 Ph – 50 Hz",
          "en": "37.5 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 000 × 910 × 1 930 mm",
          "ar": "10 000 × 910 × 1 930 mm",
          "en": "10 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb673dnc.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb673dnc_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB673DNC",
          "ar": "المنظر العام — NANXING NB673DNC",
          "en": "Main view — NANXING NB673DNC"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb761m",
    "code": "NB761M",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse haute vitesse V-belt (8,99 m) – Double encollage PUR+EVA & PC",
      "ar": "ماكينة V-belt سريعة (8.99 م) – محطتا تغرية PUR+EVA وتحكم PC",
      "en": "8.99 m V-belt edge bander – Dual gluing (PUR + pre-melt) & PC control"
    },
    "summary": {
      "fr": "Plaqueuse haute vitesse V-belt (8,99 m) – Double encollage PUR+EVA & PC. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 34,5 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة V-belt سريعة (8.99 م) – محطتا تغرية PUR+EVA وتحكم PC. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 34,5 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "8.99 m V-belt edge bander – Dual gluing (PUR + pre-melt) & PC control. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 34,5 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : V-belt · Double colle.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: حزام V-belt · محطتا تغرية.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: V-belt · Dual gluing.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "V-belt · Double colle",
          "ar": "حزام V-belt · محطتا تغرية",
          "en": "V-belt · Dual gluing"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "34,5 kW · 8 990 mm",
          "ar": "34.5 kW · 8 990 mm",
          "en": "34.5 kW · 8 990 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "34,5 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "34.5 kW / 380 V – 3 Ph – 50 Hz",
          "en": "34.5 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 990 × 910 × 1 930 mm",
          "ar": "8 990 × 910 × 1 930 mm",
          "en": "8 990 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb761m.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb761m_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB761M",
          "ar": "المنظر العام — NANXING NB761M",
          "en": "Main view — NANXING NB761M"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb771",
    "code": "NB771",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse haute vitesse V-belt (10,1 m) – Copiage 4 moteurs, PC, PUR & Servo",
      "ar": "ماكينة V-belt سريعة (10.1 م) – 4 محركات زوايا، تحكم PC وغراء PUR",
      "en": "10.1 m V-belt edge bander – 4-motor rounding, PC control, PUR & servo"
    },
    "summary": {
      "fr": "Plaqueuse haute vitesse V-belt (10,1 m) – Copiage 4 moteurs, PC, PUR & Servo. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 28 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة V-belt سريعة (10.1 م) – 4 محركات زوايا، تحكم PC وغراء PUR. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 28 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "10.1 m V-belt edge bander – 4-motor rounding, PC control, PUR & servo. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 28 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : V-belt · PC · 4 fraises.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: حزام V-belt · PC · 4 محركات زوايا.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: V-belt · PC · 4-motor rounding.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "V-belt · PC · 4 fraises",
          "ar": "حزام V-belt · PC · 4 محركات زوايا",
          "en": "V-belt · PC · 4-motor rounding"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "28 kW · 10 100 mm",
          "ar": "28 kW · 10 100 mm",
          "en": "28 kW · 10 100 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "28 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "28 kW / 380 V – 3 Ph – 50 Hz",
          "en": "28 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 100 × 910 × 1 930 mm",
          "ar": "10 100 × 910 × 1 930 mm",
          "en": "10 100 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb771.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb771_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB771",
          "ar": "المنظر العام — NANXING NB771",
          "en": "Main view — NANXING NB771"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb761e",
    "code": "NB761E",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse haute vitesse V-belt (8,1 m) – Coupe 30°+45° & PUR bi-couleur",
      "ar": "ماكينة V-belt سريعة (8.1 م) – قطع أطراف 30°+45° وغراء PUR ثنائي اللون",
      "en": "8.1 m V-belt edge bander – 30°+45° end cutting & dual-color PUR"
    },
    "summary": {
      "fr": "Plaqueuse haute vitesse V-belt (8,1 m) – Coupe 30°+45° & PUR bi-couleur. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 22 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة V-belt سريعة (8.1 م) – قطع أطراف 30°+45° وغراء PUR ثنائي اللون. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 22 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "8.1 m V-belt edge bander – 30°+45° end cutting & dual-color PUR. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 22 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : V-belt · 22 kW.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: V-belt · 22 kW.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: V-belt · 22 kW.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "V-belt · 22 kW",
          "ar": "V-belt · 22 kW",
          "en": "V-belt · 22 kW"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "22 kW · 8 100 mm",
          "ar": "22 kW · 8 100 mm",
          "en": "22 kW · 8 100 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "22 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "22 kW / 380 V – 3 Ph – 50 Hz",
          "en": "22 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 100 × 910 × 1 930 mm",
          "ar": "8 100 × 910 × 1 930 mm",
          "en": "8 100 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb761e.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb761e_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB761E",
          "ar": "المنظر العام — NANXING NB761E",
          "en": "Main view — NANXING NB761E"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb771e",
    "code": "NB771E",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse haute vitesse V-belt (10,1 m) – Coupe 30°+45°, 4 moteurs & PUR",
      "ar": "ماكينة V-belt سريعة (10.1 م) – 4 محركات زوايا، قطع 30°+45° وغراء PUR",
      "en": "10.1 m V-belt edge bander – 30°+45° end cut, 4-motor rounding & PUR"
    },
    "summary": {
      "fr": "Plaqueuse haute vitesse V-belt (10,1 m) – Coupe 30°+45°, 4 moteurs & PUR. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 23 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة V-belt سريعة (10.1 م) – 4 محركات زوايا، قطع 30°+45° وغراء PUR. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 23 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "10.1 m V-belt edge bander – 30°+45° end cut, 4-motor rounding & PUR. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 23 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : V-belt · 4 fraises.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: حزام V-belt · 4 محركات زوايا.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: V-belt · 4-motor rounding.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "V-belt · 4 fraises",
          "ar": "حزام V-belt · 4 محركات زوايا",
          "en": "V-belt · 4-motor rounding"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "23 kW · 10 100 mm",
          "ar": "23 kW · 10 100 mm",
          "en": "23 kW · 10 100 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "23 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "23 kW / 380 V – 3 Ph – 50 Hz",
          "en": "23 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 100 × 910 × 1 930 mm",
          "ar": "10 100 × 910 × 1 930 mm",
          "en": "10 100 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb771e.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb771e_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB771E",
          "ar": "المنظر العام — NANXING NB771E",
          "en": "Main view — NANXING NB771E"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb761em",
    "code": "NB761EM",
    "prevCode": "NB761ME",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse V-belt (8,99 m) – Double poste d'encollage PUR+EVA & coupe 30°+45°",
      "ar": "ماكينة V-belt (8.99 م) – محطتا تغرية PUR+EVA وقطع 30°+45°",
      "en": "8.99 m V-belt edge bander – Dual gluing units & 30°+45° end cutting"
    },
    "summary": {
      "fr": "Plaqueuse V-belt (8,99 m) – Double poste d'encollage PUR+EVA & coupe 30°+45°. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 28,5 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة V-belt (8.99 م) – محطتا تغرية PUR+EVA وقطع 30°+45°. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 28,5 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "8.99 m V-belt edge bander – Dual gluing units & 30°+45° end cutting. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 28,5 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : V-belt · Double colle.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: حزام V-belt · محطتا تغرية.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: V-belt · Dual gluing.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "V-belt · Double colle",
          "ar": "حزام V-belt · محطتا تغرية",
          "en": "V-belt · Dual gluing"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "28,5 kW · 8 990 mm",
          "ar": "28.5 kW · 8 990 mm",
          "en": "28.5 kW · 8 990 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "28,5 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "28.5 kW / 380 V – 3 Ph – 50 Hz",
          "en": "28.5 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 990 × 910 × 1 930 mm",
          "ar": "8 990 × 910 × 1 930 mm",
          "en": "8 990 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb761em.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb761em_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB761EM",
          "ar": "المنظر العام — NANXING NB761EM",
          "en": "Main view — NANXING NB761EM"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb771em",
    "code": "NB771EM",
    "prevCode": "NB577DP-PUR",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-vbelt",
    "catLabel": {
      "fr": "Plaqueuses à courroie V-belt",
      "ar": "لصق الحواف بحزام V-belt",
      "en": "V-Belt Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse V-belt (10,96 m) – Double encollage PUR+EVA, 4 fraises & 30°+45°",
      "ar": "ماكينة V-belt (10.96 م) – محطتا تغرية PUR+EVA وتدوير زوايا 4 محركات",
      "en": "10.96 m V-belt edge bander – Dual gluing PUR+EVA & 4-motor rounding"
    },
    "summary": {
      "fr": "Plaqueuse V-belt (10,96 m) – Double encollage PUR+EVA, 4 fraises & 30°+45°. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 29,5 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة V-belt (10.96 م) – محطتا تغرية PUR+EVA وتدوير زوايا 4 محركات. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 29,5 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "10.96 m V-belt edge bander – Dual gluing PUR+EVA & 4-motor rounding. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 29,5 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : V-belt · 10,96 m.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: V-belt · 10,96 m.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: V-belt · 10,96 m.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "V-belt · 10,96 m",
          "ar": "V-belt · 10.96 m",
          "en": "V-belt · 10.96 m"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "29,5 kW · 10 960 mm",
          "ar": "29.5 kW · 10 960 mm",
          "en": "29.5 kW · 10 960 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "29,5 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "29.5 kW / 380 V – 3 Ph – 50 Hz",
          "en": "29.5 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 960 × 910 × 1 930 mm",
          "ar": "10 960 × 910 × 1 930 mm",
          "en": "10 960 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb771em.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb771em_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB771EM",
          "ar": "المنظر العام — NANXING NB771EM",
          "en": "Main view — NANXING NB771EM"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_1.jpg",
        "cap": {
          "fr": "Presseur supérieur courroie V-belt sur poutre acier",
          "ar": "حزام الضغط العلوي V-belt على عارضة فولاذية",
          "en": "V-belt top presser on steel beam"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_2.jpg",
        "cap": {
          "fr": "Unité de pré-fraisage diamant & encollage PUR",
          "ar": "وحدة التفريز المسبق والتغرية PUR",
          "en": "Diamond pre-milling & PUR gluing unit"
        }
      },
      {
        "src": "assets/images/machines/det_vbelt_3.jpg",
        "cap": {
          "fr": "Coupe en bout haute précision & affleurage",
          "ar": "وحدة قطع الأطراف والتسوية الدقيقة",
          "en": "High-precision end cutting & trimming"
        }
      }
    ]
  },
  {
    "id": "nb661nc",
    "code": "NB661NC",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse pièces étroites (dès 35 mm, 8 m) – PC, coupe servo & PUR",
      "ar": "ماكينة للقطع الضيقة (من 35 مم، 8 م) – تحكم PC وقطع سيرفو و PUR",
      "en": "8 m narrow-part edge bander (from 35 mm) – PC, servo end cut & PUR"
    },
    "summary": {
      "fr": "Plaqueuse pièces étroites (dès 35 mm, 8 m) – PC, coupe servo & PUR. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 25,8 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة للقطع الضيقة (من 35 مم، 8 م) – تحكم PC وقطع سيرفو و PUR. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 25,8 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "8 m narrow-part edge bander (from 35 mm) – PC, servo end cut & PUR. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 25,8 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Min. 35 mm · PC.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: Min. 35 mm · PC.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Min. 35 mm · PC.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Min. 35 mm · PC",
          "ar": "عرض من 35 مم · PC",
          "en": "Min. 35 mm · PC"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "25,8 kW · 8 000 mm",
          "ar": "25.8 kW · 8 000 mm",
          "en": "25.8 kW · 8 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "25,8 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "25.8 kW / 380 V – 3 Ph – 50 Hz",
          "en": "25.8 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 000 × 910 × 1 930 mm",
          "ar": "8 000 × 910 × 1 930 mm",
          "en": "8 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb661nc.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb661nc_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB661NC",
          "ar": "المنظر العام — NANXING NB661NC",
          "en": "Main view — NANXING NB661NC"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb661mnc",
    "code": "NB661MNC",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse pièces étroites (9 m) – Double encollage, PC & coupe servo",
      "ar": "ماكينة للقطع الضيقة (9 م) – محطتا تغرية، تحكم PC وقطع سيرفو",
      "en": "9 m narrow-part edge bander – Dual gluing, PC & servo end cut"
    },
    "summary": {
      "fr": "Plaqueuse pièces étroites (9 m) – Double encollage, PC & coupe servo. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 32,8 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة للقطع الضيقة (9 م) – محطتا تغرية، تحكم PC وقطع سيرفو. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 32,8 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "9 m narrow-part edge bander – Dual gluing, PC & servo end cut. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 32,8 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Min. 35 mm · 2 colles.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: عرض من 35 مم · محطتا تغرية.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Min. 35 mm · Dual glue.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Min. 35 mm · 2 colles",
          "ar": "عرض من 35 مم · محطتا تغرية",
          "en": "Min. 35 mm · Dual glue"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "32,8 kW · 9 000 mm",
          "ar": "32.8 kW · 9 000 mm",
          "en": "32.8 kW · 9 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "32,8 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "32.8 kW / 380 V – 3 Ph – 50 Hz",
          "en": "32.8 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "9 000 × 910 × 1 930 mm",
          "ar": "9 000 × 910 × 1 930 mm",
          "en": "9 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb661mnc.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb661mnc_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB661MNC",
          "ar": "المنظر العام — NANXING NB661MNC",
          "en": "Main view — NANXING NB661MNC"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb671nc",
    "code": "NB671NC",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse pièces étroites (10 m) – PC, coupe servo, 4 moteurs & PUR",
      "ar": "ماكينة للقطع الضيقة (10 م) – تحكم PC، 4 محركات زوايا وغراء PUR",
      "en": "10 m narrow-part edge bander – PC, servo end cut, 4-motor rounding & PUR"
    },
    "summary": {
      "fr": "Plaqueuse pièces étroites (10 m) – PC, coupe servo, 4 moteurs & PUR. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 27 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة للقطع الضيقة (10 م) – تحكم PC، 4 محركات زوايا وغراء PUR. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 27 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "10 m narrow-part edge bander – PC, servo end cut, 4-motor rounding & PUR. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 27 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Min. 35 mm · 4 fraises.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: عرض من 35 مم · 4 محركات زوايا.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Min. 35 mm · 4-motor rounding.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Min. 35 mm · 4 fraises",
          "ar": "عرض من 35 مم · 4 محركات زوايا",
          "en": "Min. 35 mm · 4-motor rounding"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "27 kW · 10 000 mm",
          "ar": "27 kW · 10 000 mm",
          "en": "27 kW · 10 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "27 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "27 kW / 380 V – 3 Ph – 50 Hz",
          "en": "27 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "10 000 × 910 × 1 930 mm",
          "ar": "10 000 × 910 × 1 930 mm",
          "en": "10 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb671nc.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb671nc_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB671NC",
          "ar": "المنظر العام — NANXING NB671NC",
          "en": "Main view — NANXING NB671NC"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb671mnc",
    "code": "NB671MNC",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse pièces étroites (11 m) – Double encollage, PC, servo & 4 fraises",
      "ar": "ماكينة للقطع الضيقة (11 م) – محطتا تغرية، PC، سيرفو و4 محركات زوايا",
      "en": "11 m narrow-part edge bander – Dual gluing, PC, servo & 4-motor rounding"
    },
    "summary": {
      "fr": "Plaqueuse pièces étroites (11 m) – Double encollage, PC, servo & 4 fraises. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 34 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة للقطع الضيقة (11 م) – محطتا تغرية، PC، سيرفو و4 محركات زوايا. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 34 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "11 m narrow-part edge bander – Dual gluing, PC, servo & 4-motor rounding. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 34 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Min. 35 mm · Full.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: Min. 35 mm · Full.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Min. 35 mm · Full.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Min. 35 mm · Full",
          "ar": "عرض من 35 مم · متكاملة",
          "en": "Min. 35 mm · Full config"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "34 kW · 11 000 mm",
          "ar": "34 kW · 11 000 mm",
          "en": "34 kW · 11 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "34 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "34 kW / 380 V – 3 Ph – 50 Hz",
          "en": "34 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 000 × 910 × 1 930 mm",
          "ar": "11 000 × 910 × 1 930 mm",
          "en": "11 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb671mnc.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb671mnc_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB671MNC",
          "ar": "المنظر العام — NANXING NB671MNC",
          "en": "Main view — NANXING NB671MNC"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb661ne",
    "code": "NB661NE",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse pièces étroites (8 m) – Coupe 30°+45° & PUR bi-couleur",
      "ar": "ماكينة للقطع الضيقة (8 م) – قطع أطراف 30°+45° وغراء PUR ثنائي اللون",
      "en": "8 m narrow-part edge bander – 30°+45° end cut & dual-color PUR"
    },
    "summary": {
      "fr": "Plaqueuse pièces étroites (8 m) – Coupe 30°+45° & PUR bi-couleur. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 21,8 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة للقطع الضيقة (8 م) – قطع أطراف 30°+45° وغراء PUR ثنائي اللون. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 21,8 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "8 m narrow-part edge bander – 30°+45° end cut & dual-color PUR. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 21,8 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Min. 35 mm · 21,8 kW.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: Min. 35 mm · 21,8 kW.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Min. 35 mm · 21,8 kW.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Min. 35 mm · 21,8 kW",
          "ar": "عرض من 35 مم · 21.8 كيلوواط",
          "en": "Min. 35 mm · 21.8 kW"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "21,8 kW · 8 000 mm",
          "ar": "21.8 kW · 8 000 mm",
          "en": "21.8 kW · 8 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "21,8 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "21.8 kW / 380 V – 3 Ph – 50 Hz",
          "en": "21.8 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 000 × 910 × 1 930 mm",
          "ar": "8 000 × 910 × 1 930 mm",
          "en": "8 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb661ne.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb661ne_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB661NE",
          "ar": "المنظر العام — NANXING NB661NE",
          "en": "Main view — NANXING NB661NE"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb661mne",
    "code": "NB661MNE",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse pièces étroites (9 m) – Double encollage PUR+EVA & 30°+45°",
      "ar": "ماكينة للقطع الضيقة (9 م) – محطتا تغرية PUR+EVA وقطع 30°+45°",
      "en": "9 m narrow-part edge bander – Dual gluing PUR+EVA & 30°+45° end cut"
    },
    "summary": {
      "fr": "Plaqueuse pièces étroites (9 m) – Double encollage PUR+EVA & 30°+45°. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 28,8 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة للقطع الضيقة (9 م) – محطتا تغرية PUR+EVA وقطع 30°+45°. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 28,8 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "9 m narrow-part edge bander – Dual gluing PUR+EVA & 30°+45° end cut. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 28,8 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Min. 35 mm · 2 colles.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: عرض من 35 مم · محطتا تغرية.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Min. 35 mm · Dual glue.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Min. 35 mm · 2 colles",
          "ar": "عرض من 35 مم · محطتا تغرية",
          "en": "Min. 35 mm · Dual glue"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "28,8 kW · 9 000 mm",
          "ar": "28.8 kW · 9 000 mm",
          "en": "28.8 kW · 9 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "28,8 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "28.8 kW / 380 V – 3 Ph – 50 Hz",
          "en": "28.8 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "9 000 × 910 × 1 930 mm",
          "ar": "9 000 × 910 × 1 930 mm",
          "en": "9 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb661mne.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb661mne_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB661MNE",
          "ar": "المنظر العام — NANXING NB661MNE",
          "en": "Main view — NANXING NB661MNE"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb671mne",
    "code": "NB671MNE",
    "prevCode": "NB671EMN",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse pièces étroites (11 m) – Double encollage, 4 fraises & 30°+45°",
      "ar": "ماكينة للقطع الضيقة (11 م) – محطتا تغرية، 4 محركات زوايا و30°+45°",
      "en": "11 m narrow-part edge bander – Dual gluing, 4-motor rounding & 30°+45°"
    },
    "summary": {
      "fr": "Plaqueuse pièces étroites (11 m) – Double encollage, 4 fraises & 30°+45°. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 30 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة للقطع الضيقة (11 م) – محطتا تغرية، 4 محركات زوايا و30°+45°. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 30 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "11 m narrow-part edge bander – Dual gluing, 4-motor rounding & 30°+45°. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 30 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Min. 35 mm · 11 m.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: Min. 35 mm · 11 m.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Min. 35 mm · 11 m.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Min. 35 mm · 11 m",
          "ar": "عرض من 35 مم · 11 م",
          "en": "Min. 35 mm · 11 m"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "30 kW · 11 000 mm",
          "ar": "30 kW · 11 000 mm",
          "en": "30 kW · 11 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "30 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "30 kW / 380 V – 3 Ph – 50 Hz",
          "en": "30 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 000 × 910 × 1 930 mm",
          "ar": "11 000 × 910 × 1 930 mm",
          "en": "11 000 × 910 × 1 930 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb671mne.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb671mne_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB671MNE",
          "ar": "المنظر العام — NANXING NB671MNE",
          "en": "Main view — NANXING NB671MNE"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb660n",
    "code": "NB660N",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse compacte pièces étroites (5,4 m) – Pré-fraisage & finition complète",
      "ar": "ماكينة مدمجة للقطع الضيقة (5.4 م) – تفريز مسبق وتشطيب كامل",
      "en": "5.4 m compact narrow-part edge bander with pre-milling"
    },
    "summary": {
      "fr": "Plaqueuse compacte pièces étroites (5,4 m) – Pré-fraisage & finition complète. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 22 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 23 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة مدمجة للقطع الضيقة (5.4 م) – تفريز مسبق وتشطيب كامل. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 22 / 26 m/min، سمك 8–60 mm، قدرة 23 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "5.4 m compact narrow-part edge bander with pre-milling. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 22 / 26 m/min, panel thickness 8–60 mm, total power 23 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 22 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Compacte 5,4 m.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 22 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: مدمجة 5.4 م.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 22 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Compact 5.4 m.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Compacte 5,4 m",
          "ar": "مدمجة 5.4 م",
          "en": "Compact 5.4 m"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "23 kW · 5 400 mm",
          "ar": "23 kW · 5 400 mm",
          "en": "23 kW · 5 400 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 22 / 26 m/min",
          "ar": "18 / 22 / 26 m/min",
          "en": "18 / 22 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "23 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "23 kW / 380 V – 3 Ph – 50 Hz",
          "en": "23 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "5 400 × 700 × 1 900 mm",
          "ar": "5 400 × 700 × 1 900 mm",
          "en": "5 400 × 700 × 1 900 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb660n.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb660n_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB660N",
          "ar": "المنظر العام — NANXING NB660N",
          "en": "Main view — NANXING NB660N"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "nb670n",
    "code": "NB670N",
    "prevCode": "NB7CJN",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-narrow",
    "catLabel": {
      "fr": "Plaqueuses pièces étroites",
      "ar": "لصق الحواف للقطع الضيقة",
      "en": "Narrow-Part Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse compacte pièces étroites (6,3 m) – Copiage de coins 2 fraises",
      "ar": "ماكينة مدمجة للقطع الضيقة (6.3 م) – مع تدوير زوايا بمحركين",
      "en": "6.3 m compact narrow-part edge bander with 2-motor corner rounding"
    },
    "summary": {
      "fr": "Plaqueuse compacte pièces étroites (6,3 m) – Copiage de coins 2 fraises. Construction industrielle Nanxing 2026 adaptée à la production continue (18 / 20 / 26 m/min, épaisseur panneaux 8–60 mm, puissance 23,75 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة مدمجة للقطع الضيقة (6.3 م) – مع تدوير زوايا بمحركين. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 18 / 20 / 26 m/min، سمك 8–60 mm، قدرة 23,75 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "6.3 m compact narrow-part edge bander with 2-motor corner rounding. Heavy-duty 2026 Nanxing industrial platform built for continuous production (18 / 20 / 26 m/min, panel thickness 8–60 mm, total power 23,75 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 18 / 20 / 26 m/min pour panneaux 8–60 mm.",
        "Configuration clé : Compacte 6,3 m · 2 fraises.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 18 / 20 / 26 m/min لألواح بسمك 8–60 mm.",
        "الميزة الرئيسية: مدمجة 6.3 م · محركا زوايا.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 18 / 20 / 26 m/min for 8–60 mm panels.",
        "Key configuration: Compact 6.3 m · 2-motor rounding.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "18 / 20 / 26 m/min",
          "ar": "18 / 20 / 26 m/min",
          "en": "18 / 20 / 26 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Compacte 6,3 m · 2 fraises",
          "ar": "مدمجة 6.3 م · محركا زوايا",
          "en": "Compact 6.3 m · 2-motor rounding"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "23,75 kW · 6 300 mm",
          "ar": "23.75 kW · 6 300 mm",
          "en": "23.75 kW · 6 300 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "18 / 20 / 26 m/min",
          "ar": "18 / 20 / 26 m/min",
          "en": "18 / 20 / 26 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "8–60 mm / 0,4 – 3 mm",
          "ar": "8–60 mm / 0.4 – 3 mm",
          "en": "8–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "23,75 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "23.75 kW / 380 V – 3 Ph – 50 Hz",
          "en": "23.75 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "6 300 × 700 × 1 900 mm",
          "ar": "6 300 × 700 × 1 900 mm",
          "en": "6 300 × 700 × 1 900 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb670n.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb670n_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB670N",
          "ar": "المنظر العام — NANXING NB670N",
          "en": "Main view — NANXING NB670N"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_1.jpg",
        "cap": {
          "fr": "Système d'entraînement dédié pièces étroites (dès 35 mm)",
          "ar": "نظام تغذية مخصص للقطع الضيقة (من 35 مم)",
          "en": "Dedicated narrow-part transport (from 35 mm)"
        }
      },
      {
        "src": "assets/images/machines/det_ebnarrow_2.jpg",
        "cap": {
          "fr": "Guide auxiliaire & groupes de finition précision",
          "ar": "موجه مساعد ووحدات تشطيب دقيقة",
          "en": "Auxiliary guide & precision finishing units"
        }
      }
    ]
  },
  {
    "id": "mf80s",
    "code": "MF80S",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-manual",
    "catLabel": {
      "fr": "Plaqueuse manuelle & courbes",
      "ar": "ماكينة لصق حواف يدوية ومنحنية",
      "en": "Manual & Curved Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse de chants manuelle – Pièces droites, cintrées & rayons jusqu'à 80 mm",
      "ar": "ماكينة لصق حواف يدوية – للقطع المستقيمة والمنحنية والدائرية حتى ارتفاع 80 مم",
      "en": "Manual curved & straight edge bander – Straight, arched & radius parts up to 80 mm"
    },
    "summary": {
      "fr": "Plaqueuse de chants manuelle compacte (310 kg) spécialement conçue pour les panneaux courbes, arrondis, plateaux de bureaux, angles spéciaux et pièces droites jusqu'à 80 mm de hauteur de chant. Vitesse réglable de 1 à 18 m/min et faible consommation électrique (2,2 kW).",
      "ar": "ماكينة لصق حواف يدوية مدمجة (310 كغ) مصممة خصيصاً للألواح المنحنية والدائرية وأسطح المكاتب والقطع المستقيمة حتى ارتفاع 80 مم، مع سرعة قابلة للتعديل من 1 إلى 18 م/دقيقة واستهلاك منخفض للطاقة (2.2 كيلوواط).",
      "en": "Compact manual edge bander (310 kg) purpose-built for curved panels, circles, office tops, special radii, and straight parts up to 80 mm edge height, with adjustable 1–18 m/min feed speed and low 2.2 kW power."
    },
    "highlights": {
      "fr": [
        "Plaquage manuel des formes courbes, cercles, rayons intérieurs/extérieurs et panneaux droits.",
        "Grande hauteur de chant jusqu'à 80 mm (épaisseur de bande 0,3 à 3 mm).",
        "Vitesse d'avance réglable en continu de 1 à 18 m/min et coupe du chant intégrée.",
        "Format compact (310 kg, 2,2 kW) simple à prendre en main ; facture proforma PPI sur demande."
      ],
      "ar": [
        "لصق يدوي للأشكال المنحنية والدائرية والأقواس الداخلية والخارجية والألواح المستقيمة.",
        "ارتفاع شريط حافة كبير يصل إلى 80 مم (سمك الشريط 0.3 إلى 3 مم).",
        "سرعة تغذية قابلة للتعديل من 1 إلى 18 م/دقيقة مع قص مدمج للشريط.",
        "تصميم مدمج (310 كغ، 2.2 كيلوواط) سهل الاستخدام؛ الفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Manual edge banding for curved shapes, circles, inner/outer radii, and straight panels.",
        "Extra edge height capacity up to 80 mm (edge tape thickness 0.3 to 3 mm).",
        "Continuously adjustable 1–18 m/min feed speed with integrated tape cut-off.",
        "Compact workshop footprint (310 kg, 2.2 kW); PPI proforma invoice on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "1 – 18 m/min (réglable)",
          "ar": "1 – 18 م/دقيقة (قابل للتعديل)",
          "en": "1 – 18 m/min (adjustable)"
        }
      },
      {
        "k": {
          "fr": "Type",
          "ar": "النوع",
          "en": "Type"
        },
        "v": {
          "fr": "Manuelle · Courbes & Droits",
          "ar": "يدوية · قطع منحنية ومستقيمة",
          "en": "Manual · Curved & Straight"
        }
      },
      {
        "k": {
          "fr": "Poids / Puiss.",
          "ar": "الوزن / القدرة",
          "en": "Weight / Power"
        },
        "v": {
          "fr": "310 kg · 2,2 kW",
          "ar": "310 كغ · 2.2 كيلوواط",
          "en": "310 kg · 2.2 kW"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Mode de fonctionnement",
          "ar": "طريقة التشغيل",
          "en": "Operation mode"
        },
        {
          "fr": "Manuel (pièces courbes, rayons et droites)",
          "ar": "يدوي (قطع منحنية، دائرية ومستقيمة)",
          "en": "Manual (curved, radius & straight parts)"
        }
      ],
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "1 – 18 m/min",
          "ar": "1 – 18 m/min",
          "en": "1 – 18 m/min"
        }
      ],
      [
        {
          "fr": "Hauteur / Épaisseur des chants",
          "ar": "ارتفاع / سمك شريط الحافة",
          "en": "Edge tape height / thickness"
        },
        {
          "fr": "jusqu'à 80 mm / 0,3 – 3 mm",
          "ar": "حتى 80 مم / 0.3 – 3 مم",
          "en": "Up to 80 mm / 0.3 – 3 mm"
        }
      ],
      [
        {
          "fr": "Poids net",
          "ar": "الوزن الصافي",
          "en": "Net weight"
        },
        {
          "fr": "310 kg",
          "ar": "310 kg",
          "en": "310 kg"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "2,2 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "2.2 kW / 380 V – 3 Ph – 50 Hz",
          "en": "2.2 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "1 800 × 1 120 × 1 150 mm",
          "ar": "1 800 × 1 120 × 1 150 mm",
          "en": "1 800 × 1 120 × 1 150 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_mf80s.pdf",
    "images": [
      {
        "src": "assets/images/machines/mf80s_main.jpg",
        "cap": {
          "fr": "Vue générale — Plaqueuse manuelle NANXING MF80S",
          "ar": "المنظر العام — ماكينة لصق الحواف اليدوية NANXING MF80S",
          "en": "Main view — Manual Edge Bander NANXING MF80S"
        }
      }
    ]
  },
  {
    "id": "nb370",
    "code": "NB370",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-inclined",
    "catLabel": {
      "fr": "Profils spéciaux & 45°",
      "ar": "الحواف المائلة و Soft-Forming",
      "en": "Inclined / Soft-Forming"
    },
    "subtitle": {
      "fr": "Plaqueuse automatique chants inclinés 45° & droits – Haute cadence 24 m/min",
      "ar": "ماكينة لصق حواف مائلة 45° ومستقيمة – سرعة حتى 24 م/دقيقة",
      "en": "Automatic 45° bevel & straight edge bander – Up to 24 m/min"
    },
    "summary": {
      "fr": "Plaqueuse automatique chants inclinés 45° & droits – Haute cadence 24 m/min. Construction industrielle Nanxing 2026 adaptée à la production continue (14 / 24 m/min, épaisseur panneaux 9–50 mm, puissance 42 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف مائلة 45° ومستقيمة – سرعة حتى 24 م/دقيقة. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 14 / 24 m/min، سمك 9–50 mm، قدرة 42 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Automatic 45° bevel & straight edge bander – Up to 24 m/min. Heavy-duty 2026 Nanxing industrial platform built for continuous production (14 / 24 m/min, panel thickness 9–50 mm, total power 42 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 14 / 24 m/min pour panneaux 9–50 mm.",
        "Configuration clé : 45° + Droit · 3 900 kg.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 14 / 24 m/min لألواح بسمك 9–50 mm.",
        "الميزة الرئيسية: مائل 45° + مستقيم · 3900 كغ.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 14 / 24 m/min for 9–50 mm panels.",
        "Key configuration: 45° + Straight · 3,900 kg.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "14 / 24 m/min",
          "ar": "14 / 24 m/min",
          "en": "14 / 24 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "45° + Droit · 3 900 kg",
          "ar": "مائل 45° + مستقيم · 3900 كغ",
          "en": "45° + Straight · 3,900 kg"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "42 kW · 9 800 mm",
          "ar": "42 kW · 9 800 mm",
          "en": "42 kW · 9 800 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "14 / 24 m/min",
          "ar": "14 / 24 m/min",
          "en": "14 / 24 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–50 mm / 0,4 – 3 mm",
          "ar": "9–50 mm / 0.4 – 3 mm",
          "en": "9–50 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "42 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "42 kW / 380 V – 3 Ph – 50 Hz",
          "en": "42 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "9 800 × 1 050 × 1 650 mm",
          "ar": "9 800 × 1 050 × 1 650 mm",
          "en": "9 800 × 1 050 × 1 650 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb370.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb370_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB370",
          "ar": "المنظر العام — NANXING NB370",
          "en": "Main view — NANXING NB370"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_1.jpg",
        "cap": {
          "fr": "Fraisage de profil & encollage chants inclinés 45° / courbes",
          "ar": "تفريز وتغرية الحواف المائلة 45° والمنحنية",
          "en": "Profile milling & 45°/soft-forming gluing"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_2.jpg",
        "cap": {
          "fr": "Pressage multi-galets profilés & finition",
          "ar": "ضغط متعدد البكرات للحواف الخاصة والتشطيب",
          "en": "Multi-roller profile pressing & finishing"
        }
      }
    ]
  },
  {
    "id": "nb360",
    "code": "NB360",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-inclined",
    "catLabel": {
      "fr": "Profils spéciaux & 45°",
      "ar": "الحواف المائلة و Soft-Forming",
      "en": "Inclined / Soft-Forming"
    },
    "subtitle": {
      "fr": "Plaqueuse automatique chants inclinés 45° (18 & 25 mm) – Format 7,7 m",
      "ar": "ماكينة لصق حواف مائلة 45° (18 و 25 مم) – طول 7.7 م",
      "en": "Automatic 45° bevel edge bander (18 & 25 mm panels) – 7.7 m"
    },
    "summary": {
      "fr": "Plaqueuse automatique chants inclinés 45° (18 & 25 mm) – Format 7,7 m. Construction industrielle Nanxing 2026 adaptée à la production continue (14 / 16 m/min, épaisseur panneaux 15–25 mm, puissance 33 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف مائلة 45° (18 و 25 مم) – طول 7.7 م. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 14 / 16 m/min، سمك 15–25 mm، قدرة 33 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Automatic 45° bevel edge bander (18 & 25 mm panels) – 7.7 m. Heavy-duty 2026 Nanxing industrial platform built for continuous production (14 / 16 m/min, panel thickness 15–25 mm, total power 33 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 14 / 16 m/min pour panneaux 15–25 mm.",
        "Configuration clé : 45° Biseau · 2 810 kg.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 14 / 16 m/min لألواح بسمك 15–25 mm.",
        "الميزة الرئيسية: مائل 45° · 2810 كغ.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 14 / 16 m/min for 15–25 mm panels.",
        "Key configuration: 45° Bevel · 2,810 kg.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "14 / 16 m/min",
          "ar": "14 / 16 m/min",
          "en": "14 / 16 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "45° Biseau · 2 810 kg",
          "ar": "مائل 45° · 2810 كغ",
          "en": "45° Bevel · 2,810 kg"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "33 kW · 7 700 mm",
          "ar": "33 kW · 7 700 mm",
          "en": "33 kW · 7 700 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "14 / 16 m/min",
          "ar": "14 / 16 m/min",
          "en": "14 / 16 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "15–25 mm / 0,4 – 3 mm",
          "ar": "15–25 mm / 0.4 – 3 mm",
          "en": "15–25 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "33 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "33 kW / 380 V – 3 Ph – 50 Hz",
          "en": "33 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "7 700 × 1 050 × 1 650 mm",
          "ar": "7 700 × 1 050 × 1 650 mm",
          "en": "7 700 × 1 050 × 1 650 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb360.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb360_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB360",
          "ar": "المنظر العام — NANXING NB360",
          "en": "Main view — NANXING NB360"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_1.jpg",
        "cap": {
          "fr": "Fraisage de profil & encollage chants inclinés 45° / courbes",
          "ar": "تفريز وتغرية الحواف المائلة 45° والمنحنية",
          "en": "Profile milling & 45°/soft-forming gluing"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_2.jpg",
        "cap": {
          "fr": "Pressage multi-galets profilés & finition",
          "ar": "ضغط متعدد البكرات للحواف الخاصة والتشطيب",
          "en": "Multi-roller profile pressing & finishing"
        }
      }
    ]
  },
  {
    "id": "nb380",
    "code": "NB380",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-inclined",
    "catLabel": {
      "fr": "Profils spéciaux & 45°",
      "ar": "الحواف المائلة و Soft-Forming",
      "en": "Inclined / Soft-Forming"
    },
    "subtitle": {
      "fr": "Plaqueuse Soft-Forming automatique – Profils poignée en J, en C & biseau",
      "ar": "ماكينة Soft-Forming أوتوماتيكية – بروفايلات مقابض J و C والحواف المائلة",
      "en": "Automatic soft-forming edge bander – J-profile, C-profile & bevel"
    },
    "summary": {
      "fr": "Plaqueuse Soft-Forming automatique – Profils poignée en J, en C & biseau. Construction industrielle Nanxing 2026 adaptée à la production continue (8 m/min, épaisseur panneaux 9–50 mm, puissance 68 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة Soft-Forming أوتوماتيكية – بروفايلات مقابض J و C والحواف المائلة. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 8 m/min، سمك 9–50 mm، قدرة 68 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Automatic soft-forming edge bander – J-profile, C-profile & bevel. Heavy-duty 2026 Nanxing industrial platform built for continuous production (8 m/min, panel thickness 9–50 mm, total power 68 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 8 m/min pour panneaux 9–50 mm.",
        "Configuration clé : Profils J / C · 5 900 kg.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 8 m/min لألواح بسمك 9–50 mm.",
        "الميزة الرئيسية: بروفايلات J و C · 5900 كغ.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 8 m/min for 9–50 mm panels.",
        "Key configuration: J / C Profiles · 5,900 kg.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "8 m/min",
          "ar": "8 m/min",
          "en": "8 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Profils J / C · 5 900 kg",
          "ar": "بروفايلات J و C · 5900 كغ",
          "en": "J / C Profiles · 5,900 kg"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "68 kW · 11 000 mm",
          "ar": "68 kW · 11 000 mm",
          "en": "68 kW · 11 000 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "8 m/min",
          "ar": "8 m/min",
          "en": "8 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–50 mm / 0,4 – 3 mm",
          "ar": "9–50 mm / 0.4 – 3 mm",
          "en": "9–50 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "68 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "68 kW / 380 V – 3 Ph – 50 Hz",
          "en": "68 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 000 × 1 000 × 1 940 mm",
          "ar": "11 000 × 1 000 × 1 940 mm",
          "en": "11 000 × 1 000 × 1 940 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb380.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb380_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB380",
          "ar": "المنظر العام — NANXING NB380",
          "en": "Main view — NANXING NB380"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_1.jpg",
        "cap": {
          "fr": "Fraisage de profil & encollage chants inclinés 45° / courbes",
          "ar": "تفريز وتغرية الحواف المائلة 45° والمنحنية",
          "en": "Profile milling & 45°/soft-forming gluing"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_2.jpg",
        "cap": {
          "fr": "Pressage multi-galets profilés & finition",
          "ar": "ضغط متعدد البكرات للحواف الخاصة والتشطيب",
          "en": "Multi-roller profile pressing & finishing"
        }
      }
    ]
  },
  {
    "id": "nb380d",
    "code": "NB380D",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-inclined",
    "catLabel": {
      "fr": "Profils spéciaux & 45°",
      "ar": "الحواف المائلة و Soft-Forming",
      "en": "Inclined / Soft-Forming"
    },
    "subtitle": {
      "fr": "Plaqueuse Soft-Forming – Chants 1/4 rond, 1/2 rond, bec de canard & 45°",
      "ar": "ماكينة Soft-Forming للألواح السميكة – ربع دائرة، نصف دائرة و45°",
      "en": "Soft-forming edge bander for thick panels (25–60 mm) – Radius & 45°"
    },
    "summary": {
      "fr": "Plaqueuse Soft-Forming – Chants 1/4 rond, 1/2 rond, bec de canard & 45°. Construction industrielle Nanxing 2026 adaptée à la production continue (10 m/min, épaisseur panneaux 25–60 mm, puissance 31 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة Soft-Forming للألواح السميكة – ربع دائرة، نصف دائرة و45°. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 10 m/min، سمك 25–60 mm، قدرة 31 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Soft-forming edge bander for thick panels (25–60 mm) – Radius & 45°. Heavy-duty 2026 Nanxing industrial platform built for continuous production (10 m/min, panel thickness 25–60 mm, total power 31 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 10 m/min pour panneaux 25–60 mm.",
        "Configuration clé : 25–60 mm · 1/4 & 1/2 rond.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 10 m/min لألواح بسمك 25–60 mm.",
        "الميزة الرئيسية: 25–60 مم · ربع ونصف دائرة.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 10 m/min for 25–60 mm panels.",
        "Key configuration: 25–60 mm · 1/4 & 1/2 round.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "10 m/min",
          "ar": "10 m/min",
          "en": "10 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "25–60 mm · 1/4 & 1/2 rond",
          "ar": "25–60 مم · ربع ونصف دائرة",
          "en": "25–60 mm · 1/4 & 1/2 round"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "31 kW · 7 570 mm",
          "ar": "31 kW · 7 570 mm",
          "en": "31 kW · 7 570 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "10 m/min",
          "ar": "10 m/min",
          "en": "10 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "25–60 mm / 0,4 – 3 mm",
          "ar": "25–60 mm / 0.4 – 3 mm",
          "en": "25–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "31 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "31 kW / 380 V – 3 Ph – 50 Hz",
          "en": "31 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "7 570 × 1 000 × 1 850 mm",
          "ar": "7 570 × 1 000 × 1 850 mm",
          "en": "7 570 × 1 000 × 1 850 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb380d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb380d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB380D",
          "ar": "المنظر العام — NANXING NB380D",
          "en": "Main view — NANXING NB380D"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_1.jpg",
        "cap": {
          "fr": "Fraisage de profil & encollage chants inclinés 45° / courbes",
          "ar": "تفريز وتغرية الحواف المائلة 45° والمنحنية",
          "en": "Profile milling & 45°/soft-forming gluing"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_2.jpg",
        "cap": {
          "fr": "Pressage multi-galets profilés & finition",
          "ar": "ضغط متعدد البكرات للحواف الخاصة والتشطيب",
          "en": "Multi-roller profile pressing & finishing"
        }
      }
    ]
  },
  {
    "id": "nbf371",
    "code": "NBF371",
    "prevCode": "NB371E",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-inclined",
    "catLabel": {
      "fr": "Profils spéciaux & 45°",
      "ar": "الحواف المائلة و Soft-Forming",
      "en": "Inclined / Soft-Forming"
    },
    "subtitle": {
      "fr": "Plaqueuse spéciale panneaux nid d'abeille aluminium-bois & 4 fraises",
      "ar": "ماكينة لصق حواف مخصصة لألواح الألمنيوم-خشب (قرص العسل) مع 4 محركات",
      "en": "Edge bander for aluminum honeycomb composite boards – 4-motor rounding"
    },
    "summary": {
      "fr": "Plaqueuse spéciale panneaux nid d'abeille aluminium-bois & 4 fraises. Construction industrielle Nanxing 2026 adaptée à la production continue (14–24 m/min, épaisseur panneaux 9–60 mm, puissance 37,5 + 10 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف مخصصة لألواح الألمنيوم-خشب (قرص العسل) مع 4 محركات. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 14–24 m/min، سمك 9–60 mm، قدرة 37,5 + 10 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Edge bander for aluminum honeycomb composite boards – 4-motor rounding. Heavy-duty 2026 Nanxing industrial platform built for continuous production (14–24 m/min, panel thickness 9–60 mm, total power 37,5 + 10 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 14–24 m/min pour panneaux 9–60 mm.",
        "Configuration clé : Nid d'abeille Alu.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 14–24 m/min لألواح بسمك 9–60 mm.",
        "الميزة الرئيسية: ألواح قرص العسل الألمنيوم.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 14–24 m/min for 9–60 mm panels.",
        "Key configuration: Aluminum Honeycomb.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "14–24 m/min",
          "ar": "14–24 m/min",
          "en": "14–24 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Nid d'abeille Alu",
          "ar": "ألواح قرص العسل الألمنيوم",
          "en": "Aluminum Honeycomb"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "37,5 + 10 kW · 8 950 mm",
          "ar": "37.5 + 10 kW · 8 950 mm",
          "en": "37.5 + 10 kW · 8 950 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "14–24 m/min",
          "ar": "14–24 m/min",
          "en": "14–24 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–60 mm / 0,4 – 3 mm",
          "ar": "9–60 mm / 0.4 – 3 mm",
          "en": "9–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "37,5 + 10 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "37.5 + 10 kW / 380 V – 3 Ph – 50 Hz",
          "en": "37.5 + 10 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "8 950 × 850 × 1 850 mm",
          "ar": "8 950 × 850 × 1 850 mm",
          "en": "8 950 × 850 × 1 850 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nbf371.pdf",
    "images": [
      {
        "src": "assets/images/machines/nbf371_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NBF371",
          "ar": "المنظر العام — NANXING NBF371",
          "en": "Main view — NANXING NBF371"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_1.jpg",
        "cap": {
          "fr": "Fraisage de profil & encollage chants inclinés 45° / courbes",
          "ar": "تفريز وتغرية الحواف المائلة 45° والمنحنية",
          "en": "Profile milling & 45°/soft-forming gluing"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_2.jpg",
        "cap": {
          "fr": "Pressage multi-galets profilés & finition",
          "ar": "ضغط متعدد البكرات للحواف الخاصة والتشطيب",
          "en": "Multi-roller profile pressing & finishing"
        }
      }
    ]
  },
  {
    "id": "nbm360",
    "code": "NBM360",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "single-sided-eb",
    "catL3": "eb-inclined",
    "catLabel": {
      "fr": "Profils spéciaux & 45°",
      "ar": "الحواف المائلة و Soft-Forming",
      "en": "Inclined / Soft-Forming"
    },
    "subtitle": {
      "fr": "Plaqueuse spécialisée pour portes à feuillure / deux vantaux (profil en L)",
      "ar": "ماكينة لصق حواف مخصصة للأبواب ذات الإفريز (شكل L)",
      "en": "Dedicated edge bander for rebated / L-shape doors"
    },
    "summary": {
      "fr": "Plaqueuse spécialisée pour portes à feuillure / deux vantaux (profil en L). Construction industrielle Nanxing 2026 adaptée à la production continue (12 / 16 / 20 m/min, épaisseur panneaux Portes en L, puissance 52 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف مخصصة للأبواب ذات الإفريز (شكل L). تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 12 / 16 / 20 m/min، سمك أبواب بشكل L، قدرة 52 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Dedicated edge bander for rebated / L-shape doors. Heavy-duty 2026 Nanxing industrial platform built for continuous production (12 / 16 / 20 m/min, panel thickness L-shape doors, total power 52 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 12 / 16 / 20 m/min pour panneaux Portes en L.",
        "Configuration clé : Portes en L · 6 480 kg.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 12 / 16 / 20 m/min لألواح بسمك أبواب بشكل L.",
        "الميزة الرئيسية: أبواب بشكل L · 6480 كغ.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 12 / 16 / 20 m/min for L-shape doors panels.",
        "Key configuration: L-shape doors · 6,480 kg.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "12 / 16 / 20 m/min",
          "ar": "12 / 16 / 20 m/min",
          "en": "12 / 16 / 20 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Portes en L · 6 480 kg",
          "ar": "أبواب بشكل L · 6480 كغ",
          "en": "L-shape doors · 6,480 kg"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "52 kW · 11 200 mm",
          "ar": "52 kW · 11 200 mm",
          "en": "52 kW · 11 200 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "12 / 16 / 20 m/min",
          "ar": "12 / 16 / 20 m/min",
          "en": "12 / 16 / 20 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "Portes en L / 0,4 – 3 mm",
          "ar": "أبواب بشكل L / 0.4 – 3 مم",
          "en": "L-shape doors / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "52 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "52 kW / 380 V – 3 Ph – 50 Hz",
          "en": "52 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "11 200 × 1 050 × 1 850 mm",
          "ar": "11 200 × 1 050 × 1 850 mm",
          "en": "11 200 × 1 050 × 1 850 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nbm360.pdf",
    "images": [
      {
        "src": "assets/images/machines/nbm360_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NBM360",
          "ar": "المنظر العام — NANXING NBM360",
          "en": "Main view — NANXING NBM360"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_1.jpg",
        "cap": {
          "fr": "Fraisage de profil & encollage chants inclinés 45° / courbes",
          "ar": "تفريز وتغرية الحواف المائلة 45° والمنحنية",
          "en": "Profile milling & 45°/soft-forming gluing"
        }
      },
      {
        "src": "assets/images/machines/det_ebincl_2.jpg",
        "cap": {
          "fr": "Pressage multi-galets profilés & finition",
          "ar": "ضغط متعدد البكرات للحواف الخاصة والتشطيب",
          "en": "Multi-roller profile pressing & finishing"
        }
      }
    ]
  },
  {
    "id": "nbg980hls",
    "code": "NBG980HLS",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "double-sided-eb",
    "catL3": "",
    "catLabel": {
      "fr": "Plaqueuses double face",
      "ar": "لصق الحواف ثنائي الجانب",
      "en": "Double-Sided Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse double face lourde 50 m/min – Ouverture 3 000 mm & mise d'équerre",
      "ar": "ماكينة لصق حواف ثنائية الجانب فائقة السرعة 50 م/دقيقة – فتحة 3000 مم",
      "en": "Heavy high-speed double-sided edge bander – 50 m/min & 3,000 mm opening"
    },
    "summary": {
      "fr": "Plaqueuse double face lourde 50 m/min – Ouverture 3 000 mm & mise d'équerre. Construction industrielle Nanxing 2026 adaptée à la production continue (20 – 50 m/min, épaisseur panneaux 9–60 mm, puissance 167 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف ثنائية الجانب فائقة السرعة 50 م/دقيقة – فتحة 3000 مم. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 20 – 50 m/min، سمك 9–60 mm، قدرة 167 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Heavy high-speed double-sided edge bander – 50 m/min & 3,000 mm opening. Heavy-duty 2026 Nanxing industrial platform built for continuous production (20 – 50 m/min, panel thickness 9–60 mm, total power 167 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 20 – 50 m/min pour panneaux 9–60 mm.",
        "Configuration clé : Double Face · 50 m/min.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 20 – 50 m/min لألواح بسمك 9–60 mm.",
        "الميزة الرئيسية: ثنائي الجانب · 50 م/دقيقة.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 20 – 50 m/min for 9–60 mm panels.",
        "Key configuration: Double-Sided · 50 m/min.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "20 – 50 m/min",
          "ar": "20 – 50 m/min",
          "en": "20 – 50 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Double Face · 50 m/min",
          "ar": "ثنائي الجانب · 50 م/دقيقة",
          "en": "Double-Sided · 50 m/min"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "167 kW · 13 265 mm",
          "ar": "167 kW · 13 265 mm",
          "en": "167 kW · 13 265 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "20 – 50 m/min",
          "ar": "20 – 50 m/min",
          "en": "20 – 50 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–60 mm / 0,4 – 3 mm",
          "ar": "9–60 mm / 0.4 – 3 mm",
          "en": "9–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "167 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "167 kW / 380 V – 3 Ph – 50 Hz",
          "en": "167 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "13 265 × 4 960 × 1 950 mm",
          "ar": "13 265 × 4 960 × 1 950 mm",
          "en": "13 265 × 4 960 × 1 950 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nbg980hls.pdf",
    "images": [
      {
        "src": "assets/images/machines/nbg980hls_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NBG980HLS",
          "ar": "المنظر العام — NANXING NBG980HLS",
          "en": "Main view — NANXING NBG980HLS"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebdbl_1.jpg",
        "cap": {
          "fr": "Chaîne lourde type tank à taquets d'équerrage",
          "ar": "سلسلة ثقيلة مع مساند ضبط الزاوية القائمة",
          "en": "Heavy-duty tank chain with squaring cams"
        }
      },
      {
        "src": "assets/images/machines/det_ebdbl_2.jpg",
        "cap": {
          "fr": "Groupes de finition double face haute vitesse",
          "ar": "وحدات التشطيب ثنائية الجانب عالية السرعة",
          "en": "High-speed double-sided finishing units"
        }
      }
    ]
  },
  {
    "id": "nb960l",
    "code": "NB960L",
    "prevCode": "",
    "in2026": true,
    "catL1": "edge-bander",
    "catL2": "double-sided-eb",
    "catL3": "",
    "catLabel": {
      "fr": "Plaqueuses double face",
      "ar": "لصق الحواف ثنائي الجانب",
      "en": "Double-Sided Edge Bander"
    },
    "subtitle": {
      "fr": "Plaqueuse double face automatique V-belt – Ouverture 2 440 mm (opt. NB970HL)",
      "ar": "ماكينة لصق حواف ثنائية الجانب بحزام V-belt – فتحة 2440 مم",
      "en": "Automatic double-sided V-belt edge bander – 2,440 mm opening"
    },
    "summary": {
      "fr": "Plaqueuse double face automatique V-belt – Ouverture 2 440 mm (opt. NB970HL). Construction industrielle Nanxing 2026 adaptée à la production continue (20 / 22 / 24 m/min, épaisseur panneaux 9–60 mm, puissance 55 kW). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة لصق حواف ثنائية الجانب بحزام V-belt – فتحة 2440 مم. تصميم صناعي متين من Nanxing 2026 للإنتاج المستمر (سرعة 20 / 22 / 24 m/min، سمك 9–60 mm، قدرة 55 kW). الفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Automatic double-sided V-belt edge bander – 2,440 mm opening. Heavy-duty 2026 Nanxing industrial platform built for continuous production (20 / 22 / 24 m/min, panel thickness 9–60 mm, total power 55 kW). Compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Vitesse d'avance : 20 / 22 / 24 m/min pour panneaux 9–60 mm.",
        "Configuration clé : Double Face · 12 350 kg.",
        "Groupes de finition complets haute précision (pré-fraisage, racleurs, polissage).",
        "Fiche technique PDF et facture proforma PPI disponibles sur demande."
      ],
      "ar": [
        "سرعة التغذية: 20 / 22 / 24 m/min لألواح بسمك 9–60 mm.",
        "الميزة الرئيسية: ثنائي الجانب · 12350 كغ.",
        "وحدات تشطيب متكاملة عالية الدقة.",
        "البطاقة التقنية والفاتورة الأولية PPI عند الطلب."
      ],
      "en": [
        "Feed speed: 20 / 22 / 24 m/min for 9–60 mm panels.",
        "Key configuration: Double-Sided · 12,350 kg.",
        "Full precision finishing units (pre-milling, scraping, buffing).",
        "Official PDF datasheet & PPI proforma invoice available on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Vitesse",
          "ar": "السرعة",
          "en": "Speed"
        },
        "v": {
          "fr": "20 / 22 / 24 m/min",
          "ar": "20 / 22 / 24 m/min",
          "en": "20 / 22 / 24 m/min"
        }
      },
      {
        "k": {
          "fr": "Atout clé",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Double Face · 12 350 kg",
          "ar": "ثنائي الجانب · 12350 كغ",
          "en": "Double-Sided · 12,350 kg"
        }
      },
      {
        "k": {
          "fr": "Puiss. / Long.",
          "ar": "القدرة / الطول",
          "en": "Power / Len."
        },
        "v": {
          "fr": "55 kW · 9 500 mm",
          "ar": "55 kW · 9 500 mm",
          "en": "55 kW · 9 500 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Vitesse d'avance",
          "ar": "سرعة التغذية",
          "en": "Feed speed"
        },
        {
          "fr": "20 / 22 / 24 m/min",
          "ar": "20 / 22 / 24 m/min",
          "en": "20 / 22 / 24 m/min"
        }
      ],
      [
        {
          "fr": "Épaisseur panneaux / chants",
          "ar": "سمك الألواح / شريط الحافة",
          "en": "Panel / edge thickness"
        },
        {
          "fr": "9–60 mm / 0,4 – 3 mm",
          "ar": "9–60 mm / 0.4 – 3 mm",
          "en": "9–60 mm / 0.4 – 3 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "55 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "55 kW / 380 V – 3 Ph – 50 Hz",
          "en": "55 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Dimensions hors tout",
          "ar": "الأبعاد الخارجية (طول × عرض × ارتفاع)",
          "en": "Overall dimensions"
        },
        {
          "fr": "9 500 × 4 400 × 1 950 mm",
          "ar": "9 500 × 4 400 × 1 950 mm",
          "en": "9 500 × 4 400 × 1 950 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nb960l.pdf",
    "images": [
      {
        "src": "assets/images/machines/nb960l_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NB960L",
          "ar": "المنظر العام — NANXING NB960L",
          "en": "Main view — NANXING NB960L"
        }
      },
      {
        "src": "assets/images/machines/edge_bander_general.jpg",
        "cap": {
          "fr": "Chaîne d'entraînement à patins & support à rouleaux",
          "ar": "سلسلة التغذية وحامل الألواح بالبكر",
          "en": "Track-pad conveyor & roller support"
        }
      },
      {
        "src": "assets/images/machines/det_ebdbl_1.jpg",
        "cap": {
          "fr": "Chaîne lourde type tank à taquets d'équerrage",
          "ar": "سلسلة ثقيلة مع مساند ضبط الزاوية القائمة",
          "en": "Heavy-duty tank chain with squaring cams"
        }
      },
      {
        "src": "assets/images/machines/det_ebdbl_2.jpg",
        "cap": {
          "fr": "Groupes de finition double face haute vitesse",
          "ar": "وحدات التشطيب ثنائية الجانب عالية السرعة",
          "en": "High-speed double-sided finishing units"
        }
      }
    ]
  },
  {
    "id": "nd612ed",
    "code": "ND612ED",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-6sided",
    "catLabel": {
      "fr": "Centres 6 faces CNC",
      "ar": "تثقيب سداسي الأوجه CNC",
      "en": "CNC 6-Sided Drilling"
    },
    "subtitle": {
      "fr": "Centre 6 faces CNC compact (3,96 m) – Double bloc supérieur & bloc inférieur",
      "ar": "مركز تثقيب CNC سداسي الأوجه مدمج (3.96 م) – وحدتان علويتان + وحدة سفلية",
      "en": "Compact 3.96 m 6-sided CNC drilling center – Dual top + bottom blocks"
    },
    "summary": {
      "fr": "Centre 6 faces CNC compact (3,96 m) – Double bloc supérieur & bloc inférieur. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تثقيب CNC سداسي الأوجه مدمج (3.96 م) – وحدتان علويتان + وحدة سفلية. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Compact 3.96 m 6-sided CNC drilling center – Dual top + bottom blocks. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : 2 blocs sup. + 1 inf. (compact 3,96 m).",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: وحدتان علويتان + سفلية (مدمجة 3.96 م).",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: 2 top + 1 bottom block (compact 3.96 m).",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "2 blocs sup. + 1 inf. (compact 3,96 m)",
          "ar": "وحدتان علويتان + سفلية (مدمجة 3.96 م)",
          "en": "2 top + 1 bottom block (compact 3.96 m)"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "23,68 kW",
          "ar": "23.68 kW",
          "en": "23.68 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "3 962 × 3 010 mm",
          "ar": "3 962 × 3 010 mm",
          "en": "3 962 × 3 010 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "2 blocs sup. + 1 inf. (compact 3,96 m)",
          "ar": "وحدتان علويتان + سفلية (مدمجة 3.96 م)",
          "en": "2 top + 1 bottom block (compact 3.96 m)"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "23,68 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "23.68 kW / 380 V – 3 Ph – 50 Hz",
          "en": "23.68 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "3 962 × 3 010 mm",
          "ar": "3 962 × 3 010 mm",
          "en": "3 962 × 3 010 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd612ed.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd612ed_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND612ED",
          "ar": "المنظر العام — NANXING ND612ED",
          "en": "Main view — NANXING ND612ED"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nd612",
    "code": "ND612",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-6sided",
    "catLabel": {
      "fr": "Centres 6 faces CNC",
      "ar": "تثقيب سداسي الأوجه CNC",
      "en": "CNC 6-Sided Drilling"
    },
    "subtitle": {
      "fr": "Centre 6 faces CNC – 1 bloc sup. (19V) + 1 bloc inf. (9V) & 2 broches 3,5 kW",
      "ar": "مركز تثقيب CNC سداسي الأوجه – وحدة علوية 19 ريشة + سفلية 9 ريش + مغزلين",
      "en": "CNC 6-sided drilling center – 19V top + 9V bottom + dual 3.5 kW spindles"
    },
    "summary": {
      "fr": "Centre 6 faces CNC – 1 bloc sup. (19V) + 1 bloc inf. (9V) & 2 broches 3,5 kW. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تثقيب CNC سداسي الأوجه – وحدة علوية 19 ريشة + سفلية 9 ريش + مغزلين. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "CNC 6-sided drilling center – 19V top + 9V bottom + dual 3.5 kW spindles. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : 19V sup. + 9V inf. + 2×3,5 kW.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: 19 ريشة علوية + 9 سفلية + 2×3.5 كيلوواط.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: 19V top + 9V bottom + 2×3.5 kW.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "19V sup. + 9V inf. + 2×3,5 kW",
          "ar": "19 ريشة علوية + 9 سفلية + 2×3.5 كيلوواط",
          "en": "19V top + 9V bottom + 2×3.5 kW"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "18,03 kW",
          "ar": "18.03 kW",
          "en": "18.03 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "6 150 × 2 275 mm",
          "ar": "6 150 × 2 275 mm",
          "en": "6 150 × 2 275 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "19V sup. + 9V inf. + 2×3,5 kW",
          "ar": "19 ريشة علوية + 9 سفلية + 2×3.5 كيلوواط",
          "en": "19V top + 9V bottom + 2×3.5 kW"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "18,03 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "18.03 kW / 380 V – 3 Ph – 50 Hz",
          "en": "18.03 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "6 150 × 2 275 mm",
          "ar": "6 150 × 2 275 mm",
          "en": "6 150 × 2 275 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd612.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd612_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND612",
          "ar": "المنظر العام — NANXING ND612",
          "en": "Main view — NANXING ND612"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nd612d",
    "code": "ND612D",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-6sided",
    "catLabel": {
      "fr": "Centres 6 faces CNC",
      "ar": "تثقيب سداسي الأوجه CNC",
      "en": "CNC 6-Sided Drilling"
    },
    "subtitle": {
      "fr": "Centre 6 faces CNC – Double bloc supérieur (38V) + bloc inférieur 9V",
      "ar": "مركز تثقيب CNC سداسي الأوجه – وحدتان علويتان (38 ريشة) + سفلية 9 ريش",
      "en": "CNC 6-sided drilling center – Dual top drill blocks (38V) + 9V bottom"
    },
    "summary": {
      "fr": "Centre 6 faces CNC – Double bloc supérieur (38V) + bloc inférieur 9V. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تثقيب CNC سداسي الأوجه – وحدتان علويتان (38 ريشة) + سفلية 9 ريش. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "CNC 6-sided drilling center – Dual top drill blocks (38V) + 9V bottom. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : 19×2 V sup. + 9V inf..",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: 19×2 ريشة علوية + 9 سفلية.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: 19×2 V top + 9V bottom.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "19×2 V sup. + 9V inf.",
          "ar": "19×2 ريشة علوية + 9 سفلية",
          "en": "19×2 V top + 9V bottom"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "21,93 kW",
          "ar": "21.93 kW",
          "en": "21.93 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "6 150 × 3 010 mm",
          "ar": "6 150 × 3 010 mm",
          "en": "6 150 × 3 010 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "19×2 V sup. + 9V inf.",
          "ar": "19×2 ريشة علوية + 9 سفلية",
          "en": "19×2 V top + 9V bottom"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "21,93 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "21.93 kW / 380 V – 3 Ph – 50 Hz",
          "en": "21.93 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "6 150 × 3 010 mm",
          "ar": "6 150 × 3 010 mm",
          "en": "6 150 × 3 010 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd612d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd612d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND612D",
          "ar": "المنظر العام — NANXING ND612D",
          "en": "Main view — NANXING ND612D"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nd612dl",
    "code": "ND612DL",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-through-center",
    "catLabel": {
      "fr": "Centres traversants CNC",
      "ar": "مراكز التثقيب المستمرة CNC",
      "en": "Throughfeed Drilling Center"
    },
    "subtitle": {
      "fr": "Centre 6 faces CNC traversant (Throughfeed) – Flux continu entrée avant / sortie arrière",
      "ar": "مركز تثقيب CNC سداسي الأوجه بتمرير مستمر – دخول أمامي وخروج خلفي",
      "en": "Throughfeed 6-sided CNC drilling center – Continuous inline flow"
    },
    "summary": {
      "fr": "Centre 6 faces CNC traversant (Throughfeed) – Flux continu entrée avant / sortie arrière. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تثقيب CNC سداسي الأوجه بتمرير مستمر – دخول أمامي وخروج خلفي. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Throughfeed 6-sided CNC drilling center – Continuous inline flow. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Traversant · 19×2 V + 9V.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: تمرير مستمر · 19×2 علوية + 9 سفلية.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: Throughfeed · 19×2 V + 9V.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Traversant · 19×2 V + 9V",
          "ar": "تمرير مستمر · 19×2 علوية + 9 سفلية",
          "en": "Throughfeed · 19×2 V + 9V"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "24,18 kW",
          "ar": "24.18 kW",
          "en": "24.18 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "7 440 × 3 010 mm",
          "ar": "7 440 × 3 010 mm",
          "en": "7 440 × 3 010 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Traversant · 19×2 V + 9V",
          "ar": "تمرير مستمر · 19×2 علوية + 9 سفلية",
          "en": "Throughfeed · 19×2 V + 9V"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "24,18 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "24.18 kW / 380 V – 3 Ph – 50 Hz",
          "en": "24.18 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "7 440 × 3 010 mm",
          "ar": "7 440 × 3 010 mm",
          "en": "7 440 × 3 010 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd612dl.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd612dl_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND612DL",
          "ar": "المنظر العام — NANXING ND612DL",
          "en": "Main view — NANXING ND612DL"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nd612dctl",
    "code": "ND612DCTL",
    "prevCode": "ND612CTL",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-through-center",
    "catLabel": {
      "fr": "Centres traversants CNC",
      "ar": "مراكز التثقيب المستمرة CNC",
      "en": "Throughfeed Drilling Center"
    },
    "subtitle": {
      "fr": "Centre 6 faces CNC traversant – Axe C, agrégats Lamello & ATC 8+2",
      "ar": "مركز تثقيب CNC سداسي الأوجه مستمر – محور C، مجمّعات Lamello و ATC 8+2",
      "en": "Throughfeed 6-sided CNC center – C-axis Lamello aggregates & ATC 8+2"
    },
    "summary": {
      "fr": "Centre 6 faces CNC traversant – Axe C, agrégats Lamello & ATC 8+2. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تثقيب CNC سداسي الأوجه مستمر – محور C، مجمّعات Lamello و ATC 8+2. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Throughfeed 6-sided CNC center – C-axis Lamello aggregates & ATC 8+2. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Traversant · Axe C + ATC 8+2.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: تمرير مستمر · محور C + ATC 8+2.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: Throughfeed · C-Axis + ATC 8+2.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Traversant · Axe C + ATC 8+2",
          "ar": "تمرير مستمر · محور C + ATC 8+2",
          "en": "Throughfeed · C-Axis + ATC 8+2"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "32,08 kW",
          "ar": "32.08 kW",
          "en": "32.08 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "7 440 × 3 840 mm",
          "ar": "7 440 × 3 840 mm",
          "en": "7 440 × 3 840 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Traversant · Axe C + ATC 8+2",
          "ar": "تمرير مستمر · محور C + ATC 8+2",
          "en": "Throughfeed · C-Axis + ATC 8+2"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "32,08 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "32.08 kW / 380 V – 3 Ph – 50 Hz",
          "en": "32.08 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "7 440 × 3 840 mm",
          "ar": "7 440 × 3 840 mm",
          "en": "7 440 × 3 840 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd612dctl.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd612dctl_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND612DCTL",
          "ar": "المنظر العام — NANXING ND612DCTL",
          "en": "Main view — NANXING ND612DCTL"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nd712d",
    "code": "ND712D",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-6sided",
    "catLabel": {
      "fr": "Centres 6 faces CNC",
      "ar": "تثقيب سداسي الأوجه CNC",
      "en": "CNC 6-Sided Drilling"
    },
    "subtitle": {
      "fr": "Centre 6 faces CNC double poste – Usinage simultané de 2 panneaux",
      "ar": "مركز تثقيب CNC سداسي الأوجه مزدوج المحطة – تشغيل لوحين في آن واحد",
      "en": "Double-workstation 6-sided CNC drilling center – Simultaneous dual-panel"
    },
    "summary": {
      "fr": "Centre 6 faces CNC double poste – Usinage simultané de 2 panneaux. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تثقيب CNC سداسي الأوجه مزدوج المحطة – تشغيل لوحين في آن واحد. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Double-workstation 6-sided CNC drilling center – Simultaneous dual-panel. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Double poste · 4 blocs sup. + 2 inf..",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: محطتان · 4 وحدات علوية + وحدتان سفليتان.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: Dual station · 4 top + 2 bottom blocks.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Double poste · 4 blocs sup. + 2 inf.",
          "ar": "محطتان · 4 وحدات علوية + وحدتان سفليتان",
          "en": "Dual station · 4 top + 2 bottom blocks"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "43,46 kW",
          "ar": "43.46 kW",
          "en": "43.46 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "6 600 × 4 620 mm",
          "ar": "6 600 × 4 620 mm",
          "en": "6 600 × 4 620 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Double poste · 4 blocs sup. + 2 inf.",
          "ar": "محطتان · 4 وحدات علوية + وحدتان سفليتان",
          "en": "Dual station · 4 top + 2 bottom blocks"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "43,46 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "43.46 kW / 380 V – 3 Ph – 50 Hz",
          "en": "43.46 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "6 600 × 4 620 mm",
          "ar": "6 600 × 4 620 mm",
          "en": "6 600 × 4 620 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd712d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd712d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND712D",
          "ar": "المنظر العام — NANXING ND712D",
          "en": "Main view — NANXING ND712D"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nd712dtl",
    "code": "ND712DTL",
    "prevCode": "ND712DCTL",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-through-center",
    "catLabel": {
      "fr": "Centres traversants CNC",
      "ar": "مراكز التثقيب المستمرة CNC",
      "en": "Throughfeed Drilling Center"
    },
    "subtitle": {
      "fr": "Centre 6 faces CNC double poste traversant – ATC 8×2 & très haut débit",
      "ar": "مركز تثقيب CNC مزدوج المحطة بتمرير مستمر – مخزن أدوات ATC 8×2",
      "en": "Throughfeed double-workstation 6-sided CNC center – Dual 8×2 ATC"
    },
    "summary": {
      "fr": "Centre 6 faces CNC double poste traversant – ATC 8×2 & très haut débit. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تثقيب CNC مزدوج المحطة بتمرير مستمر – مخزن أدوات ATC 8×2. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Throughfeed double-workstation 6-sided CNC center – Dual 8×2 ATC. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Double poste traversant · ATC 8×2.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: محطتان بتمرير مستمر · ATC 8×2.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: Throughfeed dual station · ATC 8×2.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Double poste traversant · ATC 8×2",
          "ar": "محطتان بتمرير مستمر · ATC 8×2",
          "en": "Throughfeed dual station · ATC 8×2"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "52,36 kW",
          "ar": "52.36 kW",
          "en": "52.36 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "7 440 × 4 620 mm",
          "ar": "7 440 × 4 620 mm",
          "en": "7 440 × 4 620 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Double poste traversant · ATC 8×2",
          "ar": "محطتان بتمرير مستمر · ATC 8×2",
          "en": "Throughfeed dual station · ATC 8×2"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "52,36 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "52.36 kW / 380 V – 3 Ph – 50 Hz",
          "en": "52.36 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "7 440 × 4 620 mm",
          "ar": "7 440 × 4 620 mm",
          "en": "7 440 × 4 620 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nd712dtl.pdf",
    "images": [
      {
        "src": "assets/images/machines/nd712dtl_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING ND712DTL",
          "ar": "المنظر العام — NANXING ND712DTL",
          "en": "Main view — NANXING ND712DTL"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ncp3312z2",
    "code": "NCP3312Z2",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-ptp",
    "catLabel": {
      "fr": "Centres d'usinage PTP",
      "ar": "مراكز التشغيل PTP",
      "en": "CNC Machining Center (PTP)"
    },
    "subtitle": {
      "fr": "Centre d'usinage & perçage-fraisage CNC (PTP) – Consoles, ventouses & ATC",
      "ar": "مركز تشغيل وتثقيب CNC (PTP) بطاولة عوارض وماصات تفريغ",
      "en": "CNC Point-to-Point (PTP) machining & boring center with pods & rails"
    },
    "summary": {
      "fr": "Centre d'usinage & perçage-fraisage CNC (PTP) – Consoles, ventouses & ATC. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تشغيل وتثقيب CNC (PTP) بطاولة عوارض وماصات تفريغ. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "CNC Point-to-Point (PTP) machining & boring center with pods & rails. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Centre PTP multi-usages.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: مركز تشغيل PTP متعدد الاستخدامات.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: Multi-purpose PTP center.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Centre PTP multi-usages",
          "ar": "مركز تشغيل PTP متعدد الاستخدامات",
          "en": "Multi-purpose PTP center"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "Sur config.",
          "ar": "حسب التكوين",
          "en": "By configuration"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "Consoles & Ventouses",
          "ar": "عوارض وماصات شفط",
          "en": "Pods & Rails"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Centre PTP multi-usages",
          "ar": "مركز تشغيل PTP متعدد الاستخدامات",
          "en": "Multi-purpose PTP center"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "Sur config. / 380 V – 3 Ph – 50 Hz",
          "ar": "حسب التكوين / 380V – 3Ph – 50Hz",
          "en": "By config. / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "Consoles & Ventouses",
          "ar": "عوارض وماصات شفط",
          "en": "Pods & Rails"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ncp3312z2.pdf",
    "images": [
      {
        "src": "assets/images/machines/ncp3312z2_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NCP3312Z2",
          "ar": "المنظر العام — NANXING NCP3312Z2",
          "en": "Main view — NANXING NCP3312Z2"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ncb2808",
    "code": "NCB2808",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-side",
    "catLabel": {
      "fr": "Perçage latéral CNC",
      "ar": "تثقيب جانبي CNC",
      "en": "CNC Side Drilling"
    },
    "subtitle": {
      "fr": "Perceuse-fraiseuse CNC latérale spécial portes, serrures & charnières",
      "ar": "ماكينة تثقيب وتفريز جانبي CNC للأبواب والأقفال والمفصلات",
      "en": "CNC side drilling & milling machine for doors, locks & hinges"
    },
    "summary": {
      "fr": "Perceuse-fraiseuse CNC latérale spécial portes, serrures & charnières. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تثقيب وتفريز جانبي CNC للأبواب والأقفال والمفصلات. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "CNC side drilling & milling machine for doors, locks & hinges. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Serrures, charnières & chants.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: الأقفال، المفصلات والحواف.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: Locks, hinges & edges.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Serrures, charnières & chants",
          "ar": "الأقفال، المفصلات والحواف",
          "en": "Locks, hinges & edges"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "Sur config.",
          "ar": "حسب التكوين",
          "en": "By configuration"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "Portes & Chants",
          "ar": "الأبواب والحواف",
          "en": "Doors & Edges"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Serrures, charnières & chants",
          "ar": "الأقفال، المفصلات والحواف",
          "en": "Locks, hinges & edges"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "Sur config. / 380 V – 3 Ph – 50 Hz",
          "ar": "حسب التكوين / 380V – 3Ph – 50Hz",
          "en": "By config. / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "Portes & Chants",
          "ar": "الأبواب والحواف",
          "en": "Doors & Edges"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ncb2808.pdf",
    "images": [
      {
        "src": "assets/images/machines/ncb2808_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NCB2808",
          "ar": "المنظر العام — NANXING NCB2808",
          "en": "Main view — NANXING NCB2808"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "n2508",
    "code": "N2508",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-through-center",
    "catLabel": {
      "fr": "Centres traversants CNC",
      "ar": "مراكز التثقيب المستمرة CNC",
      "en": "Throughfeed Drilling Center"
    },
    "subtitle": {
      "fr": "Centre de perçage CNC traversant haute cadence – Lignes industrielles",
      "ar": "مركز تثقيب CNC مستمر عالي السرعة لخطوط الإنتاج",
      "en": "High-speed throughfeed CNC drilling center for automated lines"
    },
    "summary": {
      "fr": "Centre de perçage CNC traversant haute cadence – Lignes industrielles. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "مركز تثقيب CNC مستمر عالي السرعة لخطوط الإنتاج. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "High-speed throughfeed CNC drilling center for automated lines. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Centre traversant haute cadence.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: مركز تثقيب مستمر عالي السرعة.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: High-speed throughfeed center.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Centre traversant haute cadence",
          "ar": "مركز تثقيب مستمر عالي السرعة",
          "en": "High-speed throughfeed center"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "Sur config.",
          "ar": "حسب التكوين",
          "en": "By configuration"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "Flux traversant CNC",
          "ar": "تمرير مستمر CNC",
          "en": "CNC throughfeed flow"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Centre traversant haute cadence",
          "ar": "مركز تثقيب مستمر عالي السرعة",
          "en": "High-speed throughfeed center"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "Sur config. / 380 V – 3 Ph – 50 Hz",
          "ar": "حسب التكوين / 380V – 3Ph – 50Hz",
          "en": "By config. / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "Flux traversant CNC",
          "ar": "تمرير مستمر CNC",
          "en": "CNC throughfeed flow"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_n2508.pdf",
    "images": [
      {
        "src": "assets/images/machines/n2508_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING N2508",
          "ar": "المنظر العام — NANXING N2508",
          "en": "Main view — NANXING N2508"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ndc742a",
    "code": "NDC742A",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "drill-servo-tf",
    "catL3": "",
    "catLabel": {
      "fr": "Perceuses multibroches",
      "ar": "ماكينات التثقيب المتعدد",
      "en": "Through-Feed Drilling"
    },
    "subtitle": {
      "fr": "Perceuse multibroches CNC traversante servo – Haute cadence 24 pcs/min",
      "ar": "ماكينة تثقيب متعدد مستمر بالسيرفو – إنتاجية عالية حتى 24 قطعة/دقيقة",
      "en": "High-speed servo throughfeed multi-boring machine – Up to 24 pcs/min"
    },
    "summary": {
      "fr": "Perceuse multibroches CNC traversante servo – Haute cadence 24 pcs/min. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تثقيب متعدد مستمر بالسيرفو – إنتاجية عالية حتى 24 قطعة/دقيقة. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "High-speed servo throughfeed multi-boring machine – Up to 24 pcs/min. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Jusqu'à 24 pcs/min · 7 800 kg.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: حتى 24 قطعة/دقيقة · 7800 كغ.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: Up to 24 pcs/min · 7,800 kg.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Jusqu'à 24 pcs/min · 7 800 kg",
          "ar": "حتى 24 قطعة/دقيقة · 7800 كغ",
          "en": "Up to 24 pcs/min · 7,800 kg"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "60 kW",
          "ar": "60 kW",
          "en": "60 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "5 540 × 3 660 mm",
          "ar": "5 540 × 3 660 mm",
          "en": "5 540 × 3 660 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Jusqu'à 24 pcs/min · 7 800 kg",
          "ar": "حتى 24 قطعة/دقيقة · 7800 كغ",
          "en": "Up to 24 pcs/min · 7,800 kg"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "60 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "60 kW / 380 V – 3 Ph – 50 Hz",
          "en": "60 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "5 540 × 3 660 mm",
          "ar": "5 540 × 3 660 mm",
          "en": "5 540 × 3 660 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ndc742a.pdf",
    "images": [
      {
        "src": "assets/images/machines/ndc742a_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NDC742A",
          "ar": "المنظر العام — NANXING NDC742A",
          "en": "Main view — NANXING NDC742A"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ndc642",
    "code": "NDC642",
    "prevCode": "NDC662A",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "drill-servo-tf",
    "catL3": "",
    "catLabel": {
      "fr": "Perceuses multibroches",
      "ar": "ماكينات التثقيب المتعدد",
      "en": "Through-Feed Drilling"
    },
    "subtitle": {
      "fr": "Perceuse multibroches CNC traversante servo – 6 rangées PC Control",
      "ar": "ماكينة تثقيب متعدد مستمر بالسيرفو – 6 صفوف بتحكم PC",
      "en": "6-row servo-driven throughfeed drilling machine – PC Control"
    },
    "summary": {
      "fr": "Perceuse multibroches CNC traversante servo – 6 rangées PC Control. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تثقيب متعدد مستمر بالسيرفو – 6 صفوف بتحكم PC. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "6-row servo-driven throughfeed drilling machine – PC Control. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : 6 rangées servo · 7 100 kg.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: 6 صفوف بالسيرفو · 7100 كغ.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: 6 servo rows · 7,100 kg.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "6 rangées servo · 7 100 kg",
          "ar": "6 صفوف بالسيرفو · 7100 كغ",
          "en": "6 servo rows · 7,100 kg"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "47 kW",
          "ar": "47 kW",
          "en": "47 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "5 540 × 3 660 mm",
          "ar": "5 540 × 3 660 mm",
          "en": "5 540 × 3 660 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "6 rangées servo · 7 100 kg",
          "ar": "6 صفوف بالسيرفو · 7100 كغ",
          "en": "6 servo rows · 7,100 kg"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "47 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "47 kW / 380 V – 3 Ph – 50 Hz",
          "en": "47 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "5 540 × 3 660 mm",
          "ar": "5 540 × 3 660 mm",
          "en": "5 540 × 3 660 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ndc642.pdf",
    "images": [
      {
        "src": "assets/images/machines/ndc642_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NDC642",
          "ar": "المنظر العام — NANXING NDC642",
          "en": "Main view — NANXING NDC642"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ndc011d1",
    "code": "NDC011D1",
    "prevCode": "WDC011D1",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "drill-servo-tf",
    "catL3": "",
    "catLabel": {
      "fr": "Perceuses multibroches",
      "ar": "ماكينات التثقيب المتعدد",
      "en": "Through-Feed Drilling"
    },
    "subtitle": {
      "fr": "Perceuse & tourillonneuse CNC automatique (perçage + encollage + tourillons)",
      "ar": "ماكينة تثقيب وتغرية وتركيب الخوابير CNC أوتوماتيكياً",
      "en": "CNC boring, gluing & automatic dowel insertion machine"
    },
    "summary": {
      "fr": "Perceuse & tourillonneuse CNC automatique (perçage + encollage + tourillons). Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تثقيب وتغرية وتركيب الخوابير CNC أوتوماتيكياً. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "CNC boring, gluing & automatic dowel insertion machine. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : Perçage, colle & tourillons auto.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: تثقيب، تغرية وتركيب خوابير آلياً.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: Auto boring, gluing & dowel insertion.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "Perçage, colle & tourillons auto",
          "ar": "تثقيب، تغرية وتركيب خوابير آلياً",
          "en": "Auto boring, gluing & dowel insertion"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "Sur config.",
          "ar": "حسب التكوين",
          "en": "By configuration"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "Perçage + Tourillons",
          "ar": "تثقيب + تركيب خوابير",
          "en": "Drilling + Dowels"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Perçage, colle & tourillons auto",
          "ar": "تثقيب، تغرية وتركيب خوابير آلياً",
          "en": "Auto boring, gluing & dowel insertion"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "Sur config. / 380 V – 3 Ph – 50 Hz",
          "ar": "حسب التكوين / 380V – 3Ph – 50Hz",
          "en": "By config. / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "Perçage + Tourillons",
          "ar": "تثقيب + تركيب خوابير",
          "en": "Drilling + Dowels"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ndc011d1.pdf",
    "images": [
      {
        "src": "assets/images/machines/ndc011d1_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NDC011D1",
          "ar": "المنظر العام — NANXING NDC011D1",
          "en": "Main view — NANXING NDC011D1"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ndb402",
    "code": "NDB402",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "drill-tf",
    "catL3": "",
    "catLabel": {
      "fr": "Perceuses multibroches",
      "ar": "ماكينات التثقيب المتعدد",
      "en": "Through-Feed Drilling"
    },
    "subtitle": {
      "fr": "Perceuse multibroches 4 rangées – Largeur 2 850 mm / Épaisseur 70 mm",
      "ar": "ماكينة تثقيب متعدد 4 صفوف – عرض حتى 2850 مم وسمك 70 مم",
      "en": "4-row multi-spindle drilling machine – 2,850 mm width / 70 mm thickness"
    },
    "summary": {
      "fr": "Perceuse multibroches 4 rangées – Largeur 2 850 mm / Épaisseur 70 mm. Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تثقيب متعدد 4 صفوف – عرض حتى 2850 مم وسمك 70 مم. مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "4-row multi-spindle drilling machine – 2,850 mm width / 70 mm thickness. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : 4 rangées · 2 850 × 70 mm.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: 4 صفوف · 2850×70 مم.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: 4 rows · 2,850 × 70 mm.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "4 rangées · 2 850 × 70 mm",
          "ar": "4 صفوف · 2850×70 مم",
          "en": "4 rows · 2,850 × 70 mm"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "13,4 kW",
          "ar": "13.4 kW",
          "en": "13.4 kW"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "4 800 × 2 835 mm",
          "ar": "4 800 × 2 835 mm",
          "en": "4 800 × 2 835 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "4 rangées · 2 850 × 70 mm",
          "ar": "4 صفوف · 2850×70 مم",
          "en": "4 rows · 2,850 × 70 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "13,4 kW / 380 V – 3 Ph – 50 Hz",
          "ar": "13.4 kW / 380 V – 3 Ph – 50 Hz",
          "en": "13.4 kW / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "4 800 × 2 835 mm",
          "ar": "4 800 × 2 835 mm",
          "en": "4 800 × 2 835 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ndb402.pdf",
    "images": [
      {
        "src": "assets/images/machines/ndb402_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NDB402",
          "ar": "المنظر العام — NANXING NDB402",
          "en": "Main view — NANXING NDB402"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "ndb201c",
    "code": "NDB201C",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "drill-tf",
    "catL3": "",
    "catLabel": {
      "fr": "Perceuses multibroches",
      "ar": "ماكينات التثقيب المتعدد",
      "en": "Through-Feed Drilling"
    },
    "subtitle": {
      "fr": "Perceuse multibroches compacte 2 rangées – Largeur 1 700 mm (opt. NDB301)",
      "ar": "ماكينة تثقيب متعدد مدمجة بصفين – عرض 1700 مم (خيار NDB301)",
      "en": "Compact 2-row multi-spindle drilling machine – 1,700 mm width"
    },
    "summary": {
      "fr": "Perceuse multibroches compacte 2 rangées – Largeur 1 700 mm (opt. NDB301). Conçue pour la précision industrielle (entraxe 32 mm, commande CNC / PC selon modèle). Fiche technique complète et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تثقيب متعدد مدمجة بصفين – عرض 1700 مم (خيار NDB301). مصممة للدقة الصناعية والإنتاجية العالية. البطاقة التقنية الكاملة والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Compact 2-row multi-spindle drilling machine – 1,700 mm width. Engineered for industrial accuracy and high throughput. Complete technical datasheet and compliant PPI proforma issued on request."
    },
    "highlights": {
      "fr": [
        "Configuration clé : 2 rangées · 1 700 × 70 mm.",
        "Compatibilité standards ameublement (entraxe 32 mm, formats MPR/DXF/BPP/XML sur modèles CNC).",
        "Forte rigidité mécanique et maintenance simplifiée.",
        "Facture proforma PPI et étude technique fournies sur demande."
      ],
      "ar": [
        "التكوين الرئيسي: صفان · 1700×70 مم.",
        "توافق كامل مع معايير صناعة الأثاث (مسافة 32 مم وصيغ CNC).",
        "صلابة ميكانيكية عالية وسهولة في الصيانة.",
        "فاتورة أولية PPI ودراسة تقنية عند الطلب."
      ],
      "en": [
        "Key configuration: 2 rows · 1,700 × 70 mm.",
        "Full furniture industry compatibility (32 mm pitch; open CAD/CAM formats on CNC models).",
        "Heavy-duty frame rigidity and low maintenance.",
        "Official PPI proforma invoice and workshop sizing on request."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Configuration",
          "ar": "التكوين",
          "en": "Config"
        },
        "v": {
          "fr": "2 rangées · 1 700 × 70 mm",
          "ar": "صفان · 1700×70 مم",
          "en": "2 rows · 1,700 × 70 mm"
        }
      },
      {
        "k": {
          "fr": "Puissance",
          "ar": "القدرة",
          "en": "Power"
        },
        "v": {
          "fr": "Compacte",
          "ar": "مدمجة",
          "en": "Compact"
        }
      },
      {
        "k": {
          "fr": "Encombrement",
          "ar": "الأبعاد",
          "en": "Size"
        },
        "v": {
          "fr": "2 550 × 2 835 mm",
          "ar": "2 550 × 2 835 mm",
          "en": "2 550 × 2 835 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "2 rangées · 1 700 × 70 mm",
          "ar": "صفان · 1700×70 مم",
          "en": "2 rows · 1,700 × 70 mm"
        }
      ],
      [
        {
          "fr": "Puissance totale / Alimentation",
          "ar": "القدرة الإجمالية / التغذية الكهربائية",
          "en": "Total power / Power supply"
        },
        {
          "fr": "Compacte / 380 V – 3 Ph – 50 Hz",
          "ar": "مدمجة / 380V – 3Ph – 50Hz",
          "en": "Compact / 380 V – 3 Ph – 50 Hz"
        }
      ],
      [
        {
          "fr": "Encombrement indicatif",
          "ar": "الأبعاد التقريبية",
          "en": "Approx. footprint"
        },
        {
          "fr": "2 550 × 2 835 mm",
          "ar": "2 550 × 2 835 mm",
          "en": "2 550 × 2 835 mm"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ndb201c.pdf",
    "images": [
      {
        "src": "assets/images/machines/ndb201c_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NDB201C",
          "ar": "المنظر العام — NANXING NDB201C",
          "en": "Main view — NANXING NDB201C"
        }
      },
      {
        "src": "assets/images/machines/det_drill_1.jpg",
        "cap": {
          "fr": "Blocs de perçage multibroches à changement rapide",
          "ar": "وحدات تثقيب سريعة التغيير (مسافة 32 مم)",
          "en": "Quick-change multi-spindle drilling blocks"
        }
      },
      {
        "src": "assets/images/machines/det_drill_2.jpg",
        "cap": {
          "fr": "Système de positionnement & serrage pneumatique",
          "ar": "نظام التثبيت الهوائي والدقة العالية",
          "en": "Precision positioning & pneumatic clamping"
        }
      }
    ]
  },
  {
    "id": "nkp25h",
    "code": "NKP25H (BZX-3500)",
    "prevCode": "BZX-3500",
    "in2026": true,
    "catL1": "packing",
    "catL2": "",
    "catL3": "",
    "catLabel": {
      "fr": "Emballage & Découpe Carton",
      "ar": "تقطيع الكرتون والتغليف",
      "en": "Cardboard Box Cutting"
    },
    "subtitle": {
      "fr": "Découpeuse CNC de cartons sur mesure haute vitesse – Couteaux japonais & 6–12 magasins",
      "ar": "ماكينة تقطيع الكرتون CNC حسب المقاس – شفرات يابانية و 6–12 مخزن كرتون",
      "en": "High-speed custom CNC cardboard box cutting machine – Japanese knives & 6–12 magazines"
    },
    "summary": {
      "fr": "Découpeuse CNC de cartons sur mesure haute vitesse – Couteaux japonais & 6–12 magasins. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تقطيع الكرتون CNC حسب المقاس – شفرات يابانية و 6–12 مخزن كرتون. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "High-speed custom CNC cardboard box cutting machine – Japanese knives & 6–12 magazines. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : 6–13 cartons/min.",
        "Capacité / Architecture : 15,7 kW / ~3 000 kg · 6–12 magasins carton.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: 6–13 كرتونة/دقيقة.",
        "القدرة / البنية: 15,7 kW / ~3 000 kg · 6–12 مخزن كرتون.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: 6–13 boxes/min.",
        "Capacity / Architecture: 15,7 kW / ~3 000 kg · 6–12 cardboard magazines.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "6–13 cartons/min",
          "ar": "6–13 كرتونة/دقيقة",
          "en": "6–13 boxes/min"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "15,7 kW / ~3 000 kg",
          "ar": "15.7 kW / ~3 000 kg",
          "en": "15.7 kW / ~3 000 kg"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "6–12 magasins carton",
          "ar": "6–12 مخزن كرتون",
          "en": "6–12 cardboard magazines"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "6–13 cartons/min",
          "ar": "6–13 كرتونة/دقيقة",
          "en": "6–13 boxes/min"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "15,7 kW / ~3 000 kg",
          "ar": "15.7 kW / ~3 000 kg",
          "en": "15.7 kW / ~3 000 kg"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "6–12 magasins carton",
          "ar": "6–12 مخزن كرتون",
          "en": "6–12 cardboard magazines"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nkp25h.pdf",
    "images": [
      {
        "src": "assets/images/machines/nkp25h_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NKP25H (BZX-3500)",
          "ar": "المنظر العام — NANXING NKP25H (BZX-3500)",
          "en": "Main view — NANXING NKP25H (BZX-3500)"
        }
      }
    ]
  },
  {
    "id": "nkp16d",
    "code": "NKP16D (DM160)",
    "prevCode": "DM160",
    "in2026": true,
    "catL1": "packing",
    "catL2": "",
    "catL3": "",
    "catLabel": {
      "fr": "Emballage & Découpe Carton",
      "ar": "تقطيع الكرتون والتغليف",
      "en": "Cardboard Box Cutting"
    },
    "subtitle": {
      "fr": "Découpeuse CNC compacte de cartons sur mesure – Faible consommation (5 kW)",
      "ar": "ماكينة تقطيع كرتون CNC مدمجة حسب المقاس – استهلاك منخفض (5 كيلوواط)",
      "en": "Compact custom CNC cardboard cutting machine – Low 5 kW installed power"
    },
    "summary": {
      "fr": "Découpeuse CNC compacte de cartons sur mesure – Faible consommation (5 kW). Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تقطيع كرتون CNC مدمجة حسب المقاس – استهلاك منخفض (5 كيلوواط). حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Compact custom CNC cardboard cutting machine – Low 5 kW installed power. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Largeur 120–1 500 mm.",
        "Capacité / Architecture : 5,0 kW / ~1 500 kg · Compacte sur-mesure.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: عرض 120–1500 مم.",
        "القدرة / البنية: 5,0 kW / ~1 500 kg · مدمجة حسب المقاس.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Width 120–1,500 mm.",
        "Capacity / Architecture: 5,0 kW / ~1 500 kg · Compact custom-size.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Largeur 120–1 500 mm",
          "ar": "عرض 120–1500 مم",
          "en": "Width 120–1,500 mm"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "5,0 kW / ~1 500 kg",
          "ar": "5.0 kW / ~1 500 kg",
          "en": "5.0 kW / ~1 500 kg"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Compacte sur-mesure",
          "ar": "مدمجة حسب المقاس",
          "en": "Compact custom-size"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Largeur 120–1 500 mm",
          "ar": "عرض 120–1500 مم",
          "en": "Width 120–1,500 mm"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "5,0 kW / ~1 500 kg",
          "ar": "5.0 kW / ~1 500 kg",
          "en": "5.0 kW / ~1 500 kg"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Compacte sur-mesure",
          "ar": "مدمجة حسب المقاس",
          "en": "Compact custom-size"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nkp16d.pdf",
    "images": [
      {
        "src": "assets/images/machines/nkp16d_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NKP16D (DM160)",
          "ar": "المنظر العام — NANXING NKP16D (DM160)",
          "en": "Main view — NANXING NKP16D (DM160)"
        }
      }
    ]
  },
  {
    "id": "nkp2812",
    "code": "NKP2812 (BZL-2800)",
    "prevCode": "NKB2812 / BZL-2800",
    "in2026": true,
    "catL1": "packing",
    "catL2": "",
    "catL3": "",
    "catLabel": {
      "fr": "Emballage & Fermeture Carton",
      "ar": "إغلاق وتغرية الكرتون",
      "en": "Cardboard Box Closing"
    },
    "subtitle": {
      "fr": "Fermeuse-colleuse de cartons automatique – Adaptation servo & rouleaux anti-colle",
      "ar": "ماكينة إغلاق وتغرية الكرتون أوتوماتيكياً بالتكيف الذكي بالسيرفو",
      "en": "Automatic servo-adaptive cardboard box closing & gluing machine"
    },
    "summary": {
      "fr": "Fermeuse-colleuse de cartons automatique – Adaptation servo & rouleaux anti-colle. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة إغلاق وتغرية الكرتون أوتوماتيكياً بالتكيف الذكي بالسيرفو. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Automatic servo-adaptive cardboard box closing & gluing machine. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : 4–8 colis/min.",
        "Capacité / Architecture : 16 kW / ~5 000 kg · Colis 300–2 900 mm.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: 4–8 طرود/دقيقة.",
        "القدرة / البنية: 16 kW / ~5 000 kg · طرود 300–2900 مم.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: 4–8 packs/min.",
        "Capacity / Architecture: 16 kW / ~5 000 kg · Packs 300–2,900 mm.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "4–8 colis/min",
          "ar": "4–8 طرود/دقيقة",
          "en": "4–8 packs/min"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "16 kW / ~5 000 kg",
          "ar": "16 kW / ~5 000 kg",
          "en": "16 kW / ~5 000 kg"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Colis 300–2 900 mm",
          "ar": "طرود 300–2900 مم",
          "en": "Packs 300–2,900 mm"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "4–8 colis/min",
          "ar": "4–8 طرود/دقيقة",
          "en": "4–8 packs/min"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "16 kW / ~5 000 kg",
          "ar": "16 kW / ~5 000 kg",
          "en": "16 kW / ~5 000 kg"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Colis 300–2 900 mm",
          "ar": "طرود 300–2900 مم",
          "en": "Packs 300–2,900 mm"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nkp2812.pdf",
    "images": [
      {
        "src": "assets/images/machines/nkp2812_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NKP2812 (BZL-2800)",
          "ar": "المنظر العام — NANXING NKP2812 (BZL-2800)",
          "en": "Main view — NANXING NKP2812 (BZL-2800)"
        }
      }
    ]
  },
  {
    "id": "jcp2418",
    "code": "JCP-2418",
    "prevCode": "",
    "in2026": true,
    "catL1": "packing",
    "catL2": "",
    "catL3": "",
    "catLabel": {
      "fr": "Station d'Emballage Intelligente",
      "ar": "محطة التغليف الذكية",
      "en": "Intelligent Packing Line"
    },
    "subtitle": {
      "fr": "Station d'emballage intelligente complète – Mesure CCD, découpe & fermeture auto",
      "ar": "محطة تغليف ذكية متكاملة – قياس تلقائي، تقطيع وإغلاق حتى 80,000 م²/شهر",
      "en": "Complete intelligent packaging workstation – CCD measuring, cutting & sealing"
    },
    "summary": {
      "fr": "Station d'emballage intelligente complète – Mesure CCD, découpe & fermeture auto. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "محطة تغليف ذكية متكاملة – قياس تلقائي، تقطيع وإغلاق حتى 80,000 م²/شهر. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Complete intelligent packaging workstation – CCD measuring, cutting & sealing. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : 60 000–80 000 m²/mois.",
        "Capacité / Architecture : Ligne complète · CCD + NKP25H + NKB2812.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: 60,000 – 80,000 م²/شهر.",
        "القدرة / البنية: خط إنتاج متكامل · CCD + NKP25H + NKB2812.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: 60,000 – 80,000 m²/month.",
        "Capacity / Architecture: Complete line · CCD + NKP25H + NKB2812.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "60 000–80 000 m²/mois",
          "ar": "60,000 – 80,000 م²/شهر",
          "en": "60,000 – 80,000 m²/month"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "Ligne complète",
          "ar": "خط إنتاج متكامل",
          "en": "Complete line"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "CCD + NKP25H + NKB2812",
          "ar": "CCD + NKP25H + NKB2812",
          "en": "CCD + NKP25H + NKB2812"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "60 000–80 000 m²/mois",
          "ar": "60,000 – 80,000 م²/شهر",
          "en": "60,000 – 80,000 m²/month"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "Ligne complète",
          "ar": "خط إنتاج متكامل",
          "en": "Complete line"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "CCD + NKP25H + NKB2812",
          "ar": "CCD + NKP25H + NKB2812",
          "en": "CCD + NKP25H + NKB2812"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_jcp2418.pdf",
    "images": [
      {
        "src": "assets/images/machines/jcp2418_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING JCP-2418",
          "ar": "المنظر العام — NANXING JCP-2418",
          "en": "Main view — NANXING JCP-2418"
        }
      }
    ]
  },
  {
    "id": "jcp2415",
    "code": "JCO-03 / JCP-2415 / JCP-06 / JCP-247",
    "prevCode": "",
    "in2026": true,
    "catL1": "packing",
    "catL2": "",
    "catL3": "",
    "catLabel": {
      "fr": "Postes d'Emballage Modulaires",
      "ar": "محطات التغليف المرنة",
      "en": "Modular Packing Stations"
    },
    "subtitle": {
      "fr": "Postes d'emballage intelligents modulaires (JCO-03, JCP-06, JCP-247, JCP-2415)",
      "ar": "محطات التغليف الذكية المرنة (JCO-03 و JCP-06 و JCP-247 و JCP-2415)",
      "en": "Modular intelligent packaging workstations tailored to factory layouts"
    },
    "summary": {
      "fr": "Postes d'emballage intelligents modulaires (JCO-03, JCP-06, JCP-247, JCP-2415). Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "محطات التغليف الذكية المرنة (JCO-03 و JCP-06 و JCP-247 و JCP-2415). حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Modular intelligent packaging workstations tailored to factory layouts. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Implantation I / L / U.",
        "Capacité / Architecture : Modulaire · 4 configurations.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: تخطيط على شكل I أو L أو U.",
        "القدرة / البنية: معياري مرن · 4 تكوينات.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: I / L / U layout.",
        "Capacity / Architecture: Modular · 4 configurations.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Implantation I / L / U",
          "ar": "تخطيط على شكل I أو L أو U",
          "en": "I / L / U layout"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "Modulaire",
          "ar": "معياري مرن",
          "en": "Modular"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "4 configurations",
          "ar": "4 تكوينات",
          "en": "4 configurations"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Implantation I / L / U",
          "ar": "تخطيط على شكل I أو L أو U",
          "en": "I / L / U layout"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "Modulaire",
          "ar": "معياري مرن",
          "en": "Modular"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "4 configurations",
          "ar": "4 تكوينات",
          "en": "4 configurations"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_jcp2415.pdf",
    "images": [
      {
        "src": "assets/images/machines/jcp2415_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING JCO-03 / JCP-2415 / JCP-06 / JCP-247",
          "ar": "المنظر العام — NANXING JCO-03 / JCP-2415 / JCP-06 / JCP-247",
          "en": "Main view — NANXING JCO-03 / JCP-2415 / JCP-06 / JCP-247"
        }
      },
      {
        "src": "assets/images/machines/jco03_main.jpg",
        "cap": {
          "fr": "Poste d'emballage JCO-03",
          "ar": "محطة التغليف JCO-03",
          "en": "JCO-03 Packaging Workstation"
        }
      },
      {
        "src": "assets/images/machines/jcp06_main.jpg",
        "cap": {
          "fr": "Poste d'emballage JCP-06",
          "ar": "محطة التغليف JCP-06",
          "en": "JCP-06 Packaging Workstation"
        }
      },
      {
        "src": "assets/images/machines/jcp247_main.jpg",
        "cap": {
          "fr": "Poste d'emballage JCP-247",
          "ar": "محطة التغليف JCP-247",
          "en": "JCP-247 Packaging Workstation"
        }
      }
    ]
  },
  {
    "id": "naslmj3",
    "code": "NASLMJ3",
    "prevCode": "LG4091-S2",
    "in2026": true,
    "catL1": "automation",
    "catL2": "feeder-stacker",
    "catL3": "gantry-fs",
    "catLabel": {
      "fr": "Chargeur / Empileur Portique",
      "ar": "التغذية والتكديس القنطري",
      "en": "Gantry Feeder & Stacker"
    },
    "subtitle": {
      "fr": "Chargeur / Empileur automatique à portique haute cadence par ventouses",
      "ar": "وحدة تغذية وتكديس أوتوماتيكية قنطرية بالشفط الهوائي عالي السرعة",
      "en": "High-speed automatic gantry vacuum feeder & stacker"
    },
    "summary": {
      "fr": "Chargeur / Empileur automatique à portique haute cadence par ventouses. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "وحدة تغذية وتكديس أوتوماتيكية قنطرية بالشفط الهوائي عالي السرعة. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "High-speed automatic gantry vacuum feeder & stacker. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Portique ventouses.",
        "Capacité / Architecture : 380 V / 50 Hz · Chargement & Empilage.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: قنطري بالشفط الهوائي.",
        "القدرة / البنية: 380 V / 50 Hz · التحميل والتكديس.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Vacuum gantry.",
        "Capacity / Architecture: 380 V / 50 Hz · Feeding & Stacking.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Portique ventouses",
          "ar": "قنطري بالشفط الهوائي",
          "en": "Vacuum gantry"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Chargement & Empilage",
          "ar": "التحميل والتكديس",
          "en": "Feeding & Stacking"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Portique ventouses",
          "ar": "قنطري بالشفط الهوائي",
          "en": "Vacuum gantry"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Chargement & Empilage",
          "ar": "التحميل والتكديس",
          "en": "Feeding & Stacking"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_naslmj3.pdf",
    "images": [
      {
        "src": "assets/images/machines/naslmj3_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NASLMJ3",
          "ar": "المنظر العام — NANXING NASLMJ3",
          "en": "Main view — NANXING NASLMJ3"
        }
      }
    ]
  },
  {
    "id": "naslj24z",
    "code": "NASLJ24Z",
    "prevCode": "CLS409",
    "in2026": true,
    "catL1": "automation",
    "catL2": "feeder-stacker",
    "catL3": "cantilever-fs",
    "catLabel": {
      "fr": "Chargeur / Empileur Porte-à-faux",
      "ar": "التغذية والتكديس الكابولي",
      "en": "Cantilever Feeder & Stacker"
    },
    "subtitle": {
      "fr": "Chargeur / Empileur colonne en porte-à-faux (Cantilever) – Compact & accès 3 côtés",
      "ar": "وحدة تغذية وتكديس عمودية كابولية مدمجة بوصول مفتوح من 3 جهات",
      "en": "Compact cantilever column feeder & stacker with 3-side forklift access"
    },
    "summary": {
      "fr": "Chargeur / Empileur colonne en porte-à-faux (Cantilever) – Compact & accès 3 côtés. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "وحدة تغذية وتكديس عمودية كابولية مدمجة بوصول مفتوح من 3 جهات. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Compact cantilever column feeder & stacker with 3-side forklift access. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Accès ouvert 3 côtés.",
        "Capacité / Architecture : 380 V / 50 Hz · Colonne compacte.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: وصول مفتوح من 3 جهات.",
        "القدرة / البنية: 380 V / 50 Hz · عمود مدمج.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: 3-side open access.",
        "Capacity / Architecture: 380 V / 50 Hz · Compact column.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Accès ouvert 3 côtés",
          "ar": "وصول مفتوح من 3 جهات",
          "en": "3-side open access"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Colonne compacte",
          "ar": "عمود مدمج",
          "en": "Compact column"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Accès ouvert 3 côtés",
          "ar": "وصول مفتوح من 3 جهات",
          "en": "3-side open access"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Colonne compacte",
          "ar": "عمود مدمج",
          "en": "Compact column"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_naslj24z.pdf",
    "images": [
      {
        "src": "assets/images/machines/naslj24z_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NASLJ24Z",
          "ar": "المنظر العام — NANXING NASLJ24Z",
          "en": "Main view — NANXING NASLJ24Z"
        }
      }
    ]
  },
  {
    "id": "js90",
    "code": "JS90",
    "prevCode": "TSC090 / TB090L",
    "in2026": true,
    "catL1": "automation",
    "catL2": "turner-eq",
    "catL3": "",
    "catLabel": {
      "fr": "Retourneur / Transfert 90°",
      "ar": "وحدات التدوير 90°",
      "en": "Turner Equipment"
    },
    "subtitle": {
      "fr": "Unité de transfert rotatif 90° longitudinal / transversal pour lignes continues",
      "ar": "وحدة تدوير ونقل أوتوماتيكي بزاوية 90° لخطوط الإنتاج المستمرة",
      "en": "Automated 90° longitudinal/cross rotary transfer unit for inline production"
    },
    "summary": {
      "fr": "Unité de transfert rotatif 90° longitudinal / transversal pour lignes continues. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "وحدة تدوير ونقل أوتوماتيكي بزاوية 90° لخطوط الإنتاج المستمرة. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Automated 90° longitudinal/cross rotary transfer unit for inline production. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Rotation 90° auto.",
        "Capacité / Architecture : 380 V / 50 Hz · Lignes 4 côtés.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: تدوير آلي بزاوية 90°.",
        "القدرة / البنية: 380 V / 50 Hz · خطوط 4 جهات.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Auto 90° rotation.",
        "Capacity / Architecture: 380 V / 50 Hz · 4-sided lines.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Rotation 90° auto",
          "ar": "تدوير آلي بزاوية 90°",
          "en": "Auto 90° rotation"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Lignes 4 côtés",
          "ar": "خطوط 4 جهات",
          "en": "4-sided lines"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Rotation 90° auto",
          "ar": "تدوير آلي بزاوية 90°",
          "en": "Auto 90° rotation"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Lignes 4 côtés",
          "ar": "خطوط 4 جهات",
          "en": "4-sided lines"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_js90.pdf",
    "images": [
      {
        "src": "assets/images/machines/js90_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING JS90",
          "ar": "المنظر العام — NANXING JS90",
          "en": "Main view — NANXING JS90"
        }
      }
    ]
  },
  {
    "id": "smd8026py",
    "code": "SMD8026PY",
    "prevCode": "C3015 / CC3015",
    "in2026": true,
    "catL1": "automation",
    "catL2": "conveyor-eq",
    "catL3": "",
    "catLabel": {
      "fr": "Tables & Convoyeurs",
      "ar": "طاولات وسيور النقل",
      "en": "Conveyor Table"
    },
    "subtitle": {
      "fr": "Table de convoyage & d'alimentation motorisée synchronisable inter-machines",
      "ar": "طاولة وسير نقل مؤتمت لربط الماكينات في خطوط الإنتاج",
      "en": "Motorized feeding & synchronizing conveyor table for production lines"
    },
    "summary": {
      "fr": "Table de convoyage & d'alimentation motorisée synchronisable inter-machines. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "طاولة وسير نقل مؤتمت لربط الماكينات في خطوط الإنتاج. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Motorized feeding & synchronizing conveyor table for production lines. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Convoyage synchronisé.",
        "Capacité / Architecture : 380 V / 50 Hz · Rouleaux / Bandes.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: نقل متزامن.",
        "القدرة / البنية: 380 V / 50 Hz · بكرات / سيور.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Synchronized conveying.",
        "Capacity / Architecture: 380 V / 50 Hz · Rollers / Belts.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Convoyage synchronisé",
          "ar": "نقل متزامن",
          "en": "Synchronized conveying"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Rouleaux / Bandes",
          "ar": "بكرات / سيور",
          "en": "Rollers / Belts"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Convoyage synchronisé",
          "ar": "نقل متزامن",
          "en": "Synchronized conveying"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Rouleaux / Bandes",
          "ar": "بكرات / سيور",
          "en": "Rollers / Belts"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_smd8026py.pdf",
    "images": [
      {
        "src": "assets/images/machines/smd8026py_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING SMD8026PY",
          "ar": "المنظر العام — NANXING SMD8026PY",
          "en": "Main view — NANXING SMD8026PY"
        }
      }
    ]
  },
  {
    "id": "ncl210",
    "code": "NCL210 / NCL210H / NCL211H",
    "prevCode": "NCL200",
    "in2026": true,
    "catL1": "workstation",
    "catL2": "ws-nesting",
    "catL3": "",
    "catLabel": {
      "fr": "Station de Nesting Intelligente",
      "ar": "محطة Nesting الذكية",
      "en": "Nesting Workstation"
    },
    "subtitle": {
      "fr": "Station de Nesting intelligente – Robot 4 axes sans fosse + 2 centres CNC",
      "ar": "محطة Nesting ذكية بروبوت 4 محاور بدون حفرة يغذي مركزين CNC بالتوازي",
      "en": "Intelligent nesting workstation – Pit-free 4-axis robot + dual CNC nesting"
    },
    "summary": {
      "fr": "Station de Nesting intelligente – Robot 4 axes sans fosse + 2 centres CNC. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "محطة Nesting ذكية بروبوت 4 محاور بدون حفرة يغذي مركزين CNC بالتوازي. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Intelligent nesting workstation – Pit-free 4-axis robot + dual CNC nesting. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Robot 4 axes sans fosse.",
        "Capacité / Architecture : Double cellule CNC · Étiquetage rapide.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: روبوت 4 محاور بدون حفرة.",
        "القدرة / البنية: خلية CNC مزدوجة · لصق ملصقات سريع.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Pit-free 4-axis robot.",
        "Capacity / Architecture: Dual CNC cell · High-speed labeling.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Robot 4 axes sans fosse",
          "ar": "روبوت 4 محاور بدون حفرة",
          "en": "Pit-free 4-axis robot"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "Double cellule CNC",
          "ar": "خلية CNC مزدوجة",
          "en": "Dual CNC cell"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Étiquetage rapide",
          "ar": "لصق ملصقات سريع",
          "en": "High-speed labeling"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Robot 4 axes sans fosse",
          "ar": "روبوت 4 محاور بدون حفرة",
          "en": "Pit-free 4-axis robot"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "Double cellule CNC",
          "ar": "خلية CNC مزدوجة",
          "en": "Dual CNC cell"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Étiquetage rapide",
          "ar": "لصق ملصقات سريع",
          "en": "High-speed labeling"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ncl210.pdf",
    "images": [
      {
        "src": "assets/images/machines/ncl210_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NCL210 / NCL210H / NCL211H",
          "ar": "المنظر العام — NANXING NCL210 / NCL210H / NCL211H",
          "en": "Main view — NANXING NCL210 / NCL210H / NCL211H"
        }
      }
    ]
  },
  {
    "id": "ws-nesting",
    "code": "Nesting Work Cell 1 & 2",
    "prevCode": "NCL100 / NCL200",
    "in2026": true,
    "catL1": "workstation",
    "catL2": "ws-nesting",
    "catL3": "",
    "catLabel": {
      "fr": "Cellules de Nesting Automatisées",
      "ar": "خلايا Nesting المؤتمتة",
      "en": "Nesting Workstation"
    },
    "subtitle": {
      "fr": "Cellules de Nesting automatisées modulaires (chargement portique & déchargement)",
      "ar": "خلايا Nesting أوتوماتيكية مرنة مع التحميل القنطري والتفريغ والملصقات",
      "en": "Modular automated nesting work cells with pit-free gantry loading"
    },
    "summary": {
      "fr": "Cellules de Nesting automatisées modulaires (chargement portique & déchargement). Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "خلايا Nesting أوتوماتيكية مرنة مع التحميل القنطري والتفريغ والملصقات. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Modular automated nesting work cells with pit-free gantry loading. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Portique sans fosse.",
        "Capacité / Architecture : Simple ou Double · AL + UL + Étiquetage.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: قنطري بدون حفرة.",
        "القدرة / البنية: مفرد أو مزدوج · AL + UL + لصق ملصقات.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Pit-free gantry.",
        "Capacity / Architecture: Single or Dual · AL + UL + Labeling.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Portique sans fosse",
          "ar": "قنطري بدون حفرة",
          "en": "Pit-free gantry"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "Simple ou Double",
          "ar": "مفرد أو مزدوج",
          "en": "Single or Dual"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "AL + UL + Étiquetage",
          "ar": "AL + UL + لصق ملصقات",
          "en": "AL + UL + Labeling"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Portique sans fosse",
          "ar": "قنطري بدون حفرة",
          "en": "Pit-free gantry"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "Simple ou Double",
          "ar": "مفرد أو مزدوج",
          "en": "Single or Dual"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "AL + UL + Étiquetage",
          "ar": "AL + UL + لصق ملصقات",
          "en": "AL + UL + Labeling"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ws-nesting.pdf",
    "images": [
      {
        "src": "assets/images/machines/ws_nesting1_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING Nesting Work Cell 1 & 2",
          "ar": "المنظر العام — NANXING Nesting Work Cell 1 & 2",
          "en": "Main view — NANXING Nesting Work Cell 1 & 2"
        }
      },
      {
        "src": "assets/images/machines/ws_nesting2_main.jpg",
        "cap": {
          "fr": "Cellule Nesting double avec convoyage automatisé",
          "ar": "خلية Nesting مزدوجة مع سيور النقل",
          "en": "Dual nesting work cell with conveyors"
        }
      }
    ]
  },
  {
    "id": "eb-line-ret",
    "code": "Edge Banding Return Line",
    "prevCode": "",
    "in2026": true,
    "catL1": "workstation",
    "catL2": "ws-edge",
    "catL3": "",
    "catLabel": {
      "fr": "Ligne de Plaquage avec Retourneur",
      "ar": "خط لصق حواف مع مرجع آلي",
      "en": "Edge Banding Line"
    },
    "subtitle": {
      "fr": "Ligne de plaquage automatique en boucle fermée avec retourneur de panneaux",
      "ar": "خط لصق حواف أوتوماتيكي بمُرجِع ألواح للعمل بعامل واحد فقط",
      "en": "Closed-loop single-operator automatic edge banding return line"
    },
    "summary": {
      "fr": "Ligne de plaquage automatique en boucle fermée avec retourneur de panneaux. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "خط لصق حواف أوتوماتيكي بمُرجِع ألواح للعمل بعامل واحد فقط. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Closed-loop single-operator automatic edge banding return line. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : 1 seul opérateur.",
        "Capacité / Architecture : Boucle fermée · Compatible NB6/NB7/NB8.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: عامل واحد فقط.",
        "القدرة / البنية: دورة مغلقة · متوافق مع NB6/NB7/NB8.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: 1 operator only.",
        "Capacity / Architecture: Closed loop · Compatible with NB6/NB7/NB8.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "1 seul opérateur",
          "ar": "عامل واحد فقط",
          "en": "1 operator only"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "Boucle fermée",
          "ar": "دورة مغلقة",
          "en": "Closed loop"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Compatible NB6/NB7/NB8",
          "ar": "متوافق مع NB6/NB7/NB8",
          "en": "Compatible with NB6/NB7/NB8"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "1 seul opérateur",
          "ar": "عامل واحد فقط",
          "en": "1 operator only"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "Boucle fermée",
          "ar": "دورة مغلقة",
          "en": "Closed loop"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Compatible NB6/NB7/NB8",
          "ar": "متوافق مع NB6/NB7/NB8",
          "en": "Compatible with NB6/NB7/NB8"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_eb-line-ret.pdf",
    "images": [
      {
        "src": "assets/images/machines/eb_line_ret_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING Edge Banding Return Line",
          "ar": "المنظر العام — NANXING Edge Banding Return Line",
          "en": "Main view — NANXING Edge Banding Return Line"
        }
      }
    ]
  },
  {
    "id": "eb-line-flex",
    "code": "Flexible Edge Banding Line (L+R / NBL4791)",
    "prevCode": "NBL4567 / NBL2366N",
    "in2026": true,
    "catL1": "workstation",
    "catL2": "ws-edge",
    "catL3": "",
    "catLabel": {
      "fr": "Ligne de Plaquage Flexible",
      "ar": "خط لصق الحواف المرن",
      "en": "Edge Banding Line"
    },
    "subtitle": {
      "fr": "Ligne flexible de plaquage 4 côtés – 2 ou 4 plaqueuses interconnectées (Gauche + Droite)",
      "ar": "خط لصق حواف مرن من 2 أو 4 ماكينات مترابطة (يمين + يسار) للأوجه الأربعة",
      "en": "Flexible 4-sided edge banding line connecting 2 or 4 L+R machines"
    },
    "summary": {
      "fr": "Ligne flexible de plaquage 4 côtés – 2 ou 4 plaqueuses interconnectées (Gauche + Droite). Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "خط لصق حواف مرن من 2 أو 4 ماكينات مترابطة (يمين + يسار) للأوجه الأربعة. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Flexible 4-sided edge banding line connecting 2 or 4 L+R machines. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : 2 ou 4 machines (L+R).",
        "Capacité / Architecture : Jusqu'à 45 m/min · 4 chants en continu.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: ماكينتان أو 4 ماكينات (يمين + يسار).",
        "القدرة / البنية: حتى 45 م/دقيقة · لصق 4 حواف بشكل مستمر.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: 2 or 4 machines (L+R).",
        "Capacity / Architecture: Up to 45 m/min · Continuous 4-sided banding.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "2 ou 4 machines (L+R)",
          "ar": "ماكينتان أو 4 ماكينات (يمين + يسار)",
          "en": "2 or 4 machines (L+R)"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "Jusqu'à 45 m/min",
          "ar": "حتى 45 م/دقيقة",
          "en": "Up to 45 m/min"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "4 chants en continu",
          "ar": "لصق 4 حواف بشكل مستمر",
          "en": "Continuous 4-sided banding"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "2 ou 4 machines (L+R)",
          "ar": "ماكينتان أو 4 ماكينات (يمين + يسار)",
          "en": "2 or 4 machines (L+R)"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "Jusqu'à 45 m/min",
          "ar": "حتى 45 م/دقيقة",
          "en": "Up to 45 m/min"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "4 chants en continu",
          "ar": "لصق 4 حواف بشكل مستمر",
          "en": "Continuous 4-sided banding"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_eb-line-flex.pdf",
    "images": [
      {
        "src": "assets/images/machines/eb_line_flex1_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING Flexible Edge Banding Line (L+R / NBL4791)",
          "ar": "المنظر العام — NANXING Flexible Edge Banding Line (L+R / NBL4791)",
          "en": "Main view — NANXING Flexible Edge Banding Line (L+R / NBL4791)"
        }
      },
      {
        "src": "assets/images/machines/eb_line_flex2_main.jpg",
        "cap": {
          "fr": "Variante ligne de plaquage flexible 4 machines",
          "ar": "نموذج خط لصق حواف مرن بـ 4 ماكينات",
          "en": "4-machine flexible edge banding line"
        }
      },
      {
        "src": "assets/images/machines/eb_line_lr_main.jpg",
        "cap": {
          "fr": "Configuration Gauche + Droite (L+R)",
          "ar": "تكوين يمين + يسار (L+R)",
          "en": "Left + Right (L+R) edge banding line"
        }
      }
    ]
  },
  {
    "id": "eb-line-ds",
    "code": "Double Sided Edge Banding Line",
    "prevCode": "NB960L / NBG980HLS",
    "in2026": true,
    "catL1": "workstation",
    "catL2": "ws-edge",
    "catL3": "",
    "catLabel": {
      "fr": "Ligne Double Face 4 Côtés",
      "ar": "خط لصق حواف ثنائي الجانب",
      "en": "Edge Banding Line"
    },
    "subtitle": {
      "fr": "Ligne industrielle 4 côtés à double plaqueuse double face & robots",
      "ar": "خط صناعي فائق السرعة بآلتين ثنائيتي الجانب وروبوتات تحميل وتفريغ",
      "en": "Ultra-high-speed 4-sided double-sided edge banding line with robots"
    },
    "summary": {
      "fr": "Ligne industrielle 4 côtés à double plaqueuse double face & robots. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "خط صناعي فائق السرعة بآلتين ثنائيتي الجانب وروبوتات تحميل وتفريغ. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Ultra-high-speed 4-sided double-sided edge banding line with robots. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : 20–50 m/min.",
        "Capacité / Architecture : 47 m à 75 m · Robots + Retourneurs 90°.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: 20–50 m/min.",
        "القدرة / البنية: 47 م إلى 75 م · روبوتات + وحدات تدوير 90°.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: 20–50 m/min.",
        "Capacity / Architecture: 47 m to 75 m · Robots + 90° turners.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "20–50 m/min",
          "ar": "20–50 m/min",
          "en": "20–50 m/min"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "47 m à 75 m",
          "ar": "47 m à 75 m",
          "en": "47 m à 75 m"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Robots + Retourneurs 90°",
          "ar": "روبوتات + وحدات تدوير 90°",
          "en": "Robots + 90° turners"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "20–50 m/min",
          "ar": "20–50 m/min",
          "en": "20–50 m/min"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "47 m à 75 m",
          "ar": "47 m à 75 m",
          "en": "47 m à 75 m"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Robots + Retourneurs 90°",
          "ar": "روبوتات + وحدات تدوير 90°",
          "en": "Robots + 90° turners"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_eb-line-ds.pdf",
    "images": [
      {
        "src": "assets/images/machines/eb_line_ds_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING Double Sided Edge Banding Line",
          "ar": "المنظر العام — NANXING Double Sided Edge Banding Line",
          "en": "Main view — NANXING Double Sided Edge Banding Line"
        }
      }
    ]
  },
  {
    "id": "ws-drilling",
    "code": "NDL1800 / NDL2800 / NDL3200 / NDL1227",
    "prevCode": "Drilling Work Cells",
    "in2026": true,
    "catL1": "workstation",
    "catL2": "ws-drilling",
    "catL3": "",
    "catLabel": {
      "fr": "Stations de Perçage Intelligentes",
      "ar": "محطات التثقيب الذكية",
      "en": "Drilling Workstation"
    },
    "subtitle": {
      "fr": "Îlots de perçage CNC 6 faces interconnectés – Routage intelligent & jusqu'à 900 pcs/h",
      "ar": "محطات تثقيب ذكية متعددة الآلات مع مسح باركود وتوجيه آلي حتى 900 قطعة/ساعة",
      "en": "Intelligent multi-machine 6-sided drilling workstations up to 900 pcs/h"
    },
    "summary": {
      "fr": "Îlots de perçage CNC 6 faces interconnectés – Routage intelligent & jusqu'à 900 pcs/h. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "محطات تثقيب ذكية متعددة الآلات مع مسح باركود وتوجيه آلي حتى 900 قطعة/ساعة. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Intelligent multi-machine 6-sided drilling workstations up to 900 pcs/h. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Jusqu'à 900 pcs/h.",
        "Capacité / Architecture : Scan code-barres · Tri auto + MES.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: حتى 900 قطعة/ساعة.",
        "القدرة / البنية: مسح الباركود تلقائياً · فرز آلي + MES.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Up to 900 pcs/h.",
        "Capacity / Architecture: Auto barcode scan · Auto sorting + MES.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Jusqu'à 900 pcs/h",
          "ar": "حتى 900 قطعة/ساعة",
          "en": "Up to 900 pcs/h"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "Scan code-barres",
          "ar": "مسح الباركود تلقائياً",
          "en": "Auto barcode scan"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Tri auto + MES",
          "ar": "فرز آلي + MES",
          "en": "Auto sorting + MES"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Jusqu'à 900 pcs/h",
          "ar": "حتى 900 قطعة/ساعة",
          "en": "Up to 900 pcs/h"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "Scan code-barres",
          "ar": "مسح الباركود تلقائياً",
          "en": "Auto barcode scan"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Tri auto + MES",
          "ar": "فرز آلي + MES",
          "en": "Auto sorting + MES"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ws-drilling.pdf",
    "images": [
      {
        "src": "assets/images/machines/ws_drill1_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NDL1800 / NDL2800 / NDL3200 / NDL1227",
          "ar": "المنظر العام — NANXING NDL1800 / NDL2800 / NDL3200 / NDL1227",
          "en": "Main view — NANXING NDL1800 / NDL2800 / NDL3200 / NDL1227"
        }
      },
      {
        "src": "assets/images/machines/ws_drill2_main.jpg",
        "cap": {
          "fr": "Îlot de perçage double poste avec routage auto",
          "ar": "محطة تثقيب مزدوجة بالتوجيه التلقائي",
          "en": "Dual-station drilling cell with auto routing"
        }
      },
      {
        "src": "assets/images/machines/ws_drill3_main.jpg",
        "cap": {
          "fr": "Cellule de perçage multi-machines haute capacité",
          "ar": "خلية تثقيب متعددة الماكينات عالية الإنتاجية",
          "en": "High-capacity multi-machine drilling cell"
        }
      }
    ]
  },
  {
    "id": "smart-factory",
    "code": "Smart Factory 4.0 Solution",
    "prevCode": "",
    "in2026": true,
    "catL1": "workstation",
    "catL2": "ws-nesting",
    "catL3": "",
    "catLabel": {
      "fr": "Usine Intelligente 4.0",
      "ar": "المصنع الذكي 4.0",
      "en": "Smart Factory 4.0"
    },
    "subtitle": {
      "fr": "Solutions d'usines complètes clés en main – Mobilier sur mesure, série & bureau",
      "ar": "حلول المصانع الذكية المتكاملة تسليم مفتاح للأثاث المفصل والإنتاج الكمي",
      "en": "Turnkey Industry 4.0 smart factory solutions from storage to packaging"
    },
    "summary": {
      "fr": "Solutions d'usines complètes clés en main – Mobilier sur mesure, série & bureau. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "حلول المصانع الذكية المتكاملة تسليم مفتاح للأثاث المفصل والإنتاج الكمي. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Turnkey Industry 4.0 smart factory solutions from storage to packaging. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Clés en main.",
        "Capacité / Architecture : MES / ERP / IoT · Full-House & Série.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: تسليم مفتاح.",
        "القدرة / البنية: MES / ERP / IoT · أثاث مفصل وإنتاج كمي.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Turnkey.",
        "Capacity / Architecture: MES / ERP / IoT · Full-House & Mass Production.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Clés en main",
          "ar": "تسليم مفتاح",
          "en": "Turnkey"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "MES / ERP / IoT",
          "ar": "MES / ERP / IoT",
          "en": "MES / ERP / IoT"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Full-House & Série",
          "ar": "أثاث مفصل وإنتاج كمي",
          "en": "Full-House & Mass Production"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Clés en main",
          "ar": "تسليم مفتاح",
          "en": "Turnkey"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "MES / ERP / IoT",
          "ar": "MES / ERP / IoT",
          "en": "MES / ERP / IoT"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Full-House & Série",
          "ar": "أثاث مفصل وإنتاج كمي",
          "en": "Full-House & Mass Production"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_smart-factory.pdf",
    "images": [
      {
        "src": "assets/images/machines/ws_nesting2_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING Smart Factory 4.0 Solution",
          "ar": "المنظر العام — NANXING Smart Factory 4.0 Solution",
          "en": "Main view — NANXING Smart Factory 4.0 Solution"
        }
      }
    ]
  },
  {
    "id": "mf7113",
    "code": "MF7113",
    "prevCode": "",
    "in2026": true,
    "catL1": "automation",
    "catL2": "conveyor-eq",
    "catL3": "",
    "catLabel": {
      "fr": "Équipements Auxiliaires",
      "ar": "معدات مساعدة",
      "en": "Auxiliary Equipment"
    },
    "subtitle": {
      "fr": "Table élévatrice hydraulique à ciseaux – Chargement/déchargement ergonomique",
      "ar": "طاولة رفع هيدروليكية مقصية لتسهيل تحميل وتفريغ رزم الألواح",
      "en": "Industrial hydraulic scissor lifting table for ergonomic stack handling"
    },
    "summary": {
      "fr": "Table élévatrice hydraulique à ciseaux – Chargement/déchargement ergonomique. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "طاولة رفع هيدروليكية مقصية لتسهيل تحميل وتفريغ رزم الألواح. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Industrial hydraulic scissor lifting table for ergonomic stack handling. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Hydraulique ciseaux.",
        "Capacité / Architecture : Ergonomie atelier · Sécurité périmétrique.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: هيدروليكي مقصي.",
        "القدرة / البنية: راحة وأمان العمل · حماية محيطية للأمان.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Hydraulic scissor lift.",
        "Capacity / Architecture: Workshop ergonomics · Perimeter safety bar.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Hydraulique ciseaux",
          "ar": "هيدروليكي مقصي",
          "en": "Hydraulic scissor lift"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "Ergonomie atelier",
          "ar": "راحة وأمان العمل",
          "en": "Workshop ergonomics"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Sécurité périmétrique",
          "ar": "حماية محيطية للأمان",
          "en": "Perimeter safety bar"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Hydraulique ciseaux",
          "ar": "هيدروليكي مقصي",
          "en": "Hydraulic scissor lift"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "Ergonomie atelier",
          "ar": "راحة وأمان العمل",
          "en": "Workshop ergonomics"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Sécurité périmétrique",
          "ar": "حماية محيطية للأمان",
          "en": "Perimeter safety bar"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_mf7113.pdf",
    "images": [
      {
        "src": "assets/images/machines/mf7113_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING MF7113",
          "ar": "المنظر العام — NANXING MF7113",
          "en": "Main view — NANXING MF7113"
        }
      }
    ]
  },
  {
    "id": "nkh2",
    "code": "NKH2",
    "prevCode": "",
    "in2026": true,
    "catL1": "automation",
    "catL2": "conveyor-eq",
    "catL3": "",
    "catLabel": {
      "fr": "Équipements Auxiliaires",
      "ar": "معدات مساعدة",
      "en": "Auxiliary Equipment"
    },
    "subtitle": {
      "fr": "Rainureuse industrielle automatique – Fonds de caissons, tiroirs & panneaux arrière",
      "ar": "ماكينة تحزيز أوتوماتيكية مخصصة لخلفيات الخزائن والأدراج",
      "en": "Dedicated automatic grooving machine for cabinet backs and drawer bottoms"
    },
    "summary": {
      "fr": "Rainureuse industrielle automatique – Fonds de caissons, tiroirs & panneaux arrière. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تحزيز أوتوماتيكية مخصصة لخلفيات الخزائن والأدراج. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Dedicated automatic grooving machine for cabinet backs and drawer bottoms. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Rainurage dédié.",
        "Capacité / Architecture : 380 V / 50 Hz · Fonds & tiroirs.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: تحزيز مخصص عالي الدقة.",
        "القدرة / البنية: 380 V / 50 Hz · خلفيات الخزائن والأدراج.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Dedicated grooving.",
        "Capacity / Architecture: 380 V / 50 Hz · Cabinet backs & drawers.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Rainurage dédié",
          "ar": "تحزيز مخصص عالي الدقة",
          "en": "Dedicated grooving"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Fonds & tiroirs",
          "ar": "خلفيات الخزائن والأدراج",
          "en": "Cabinet backs & drawers"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Rainurage dédié",
          "ar": "تحزيز مخصص عالي الدقة",
          "en": "Dedicated grooving"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Fonds & tiroirs",
          "ar": "خلفيات الخزائن والأدراج",
          "en": "Cabinet backs & drawers"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_nkh2.pdf",
    "images": [
      {
        "src": "assets/images/machines/nkh2_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NKH2",
          "ar": "المنظر العام — NANXING NKH2",
          "en": "Main view — NANXING NKH2"
        }
      }
    ]
  },
  {
    "id": "ncb2806dh",
    "code": "NCB2806DH",
    "prevCode": "",
    "in2026": true,
    "catL1": "drilling",
    "catL2": "cnc-drilling",
    "catL3": "drill-side",
    "catLabel": {
      "fr": "Perceuse CNC Charnières",
      "ar": "مثقاب مفصلات CNC",
      "en": "CNC Hinge Drilling"
    },
    "subtitle": {
      "fr": "Perceuse CNC dédiée aux charnières de portes – Haute répétabilité",
      "ar": "ماكينة تثقيب CNC مخصصة لمفصلات الأبواب بدقة وسرعة عالية",
      "en": "Dedicated CNC door hinge drilling machine with automatic positioning"
    },
    "summary": {
      "fr": "Perceuse CNC dédiée aux charnières de portes – Haute répétabilité. Solution industrielle Nanxing conçue pour automatiser vos flux, réduire la pénibilité et fiabiliser vos cadences. Étude d'implantation et facture proforma PPI disponibles sur demande.",
      "ar": "ماكينة تثقيب CNC مخصصة لمفصلات الأبواب بدقة وسرعة عالية. حل صناعي من Nanxing لرفع الإنتاجية وتقليل الجهد اليدوي. دراسة التخطيط والفاتورة الأولية لملف PPI متوفرة عند الطلب.",
      "en": "Dedicated CNC door hinge drilling machine with automatic positioning. Nanxing industrial automation solution engineered to streamline throughput and reliability. Custom layout study and PPI proforma available on request."
    },
    "highlights": {
      "fr": [
        "Caractéristique clé : Spécial charnières.",
        "Capacité / Architecture : 380 V / 50 Hz · Positionnement CNC.",
        "Intégration fluide avec les machines Nanxing séries NPC, NB, ND et NC.",
        "Étude de dossier PPI et accompagnement technique SISC en Algérie."
      ],
      "ar": [
        "الميزة الرئيسية: مخصص لمفصلات الأبواب.",
        "القدرة / البنية: 380 V / 50 Hz · ضبط رقمي CNC.",
        "تكامل سلس مع جميع ماكينات Nanxing.",
        "مرافقة كاملة لملفات PPI والدراسة التقنية في الجزائر."
      ],
      "en": [
        "Key capability: Door hinges specialist.",
        "Capacity / Architecture: 380 V / 50 Hz · CNC positioning.",
        "Seamless integration with Nanxing NPC, NB, ND, and NC equipment.",
        "Full SISC technical & PPI import dossier support in Algeria."
      ]
    },
    "keyMetrics": [
      {
        "k": {
          "fr": "Performance",
          "ar": "الأداء",
          "en": "Performance"
        },
        "v": {
          "fr": "Spécial charnières",
          "ar": "مخصص لمفصلات الأبواب",
          "en": "Door hinges specialist"
        }
      },
      {
        "k": {
          "fr": "Spécification",
          "ar": "المواصفة",
          "en": "Spec"
        },
        "v": {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      },
      {
        "k": {
          "fr": "Point fort",
          "ar": "الميزة",
          "en": "Highlight"
        },
        "v": {
          "fr": "Positionnement CNC",
          "ar": "ضبط رقمي CNC",
          "en": "CNC positioning"
        }
      }
    ],
    "specs": [
      [
        {
          "fr": "Performance / Mode",
          "ar": "الأداء / نمط العمل",
          "en": "Performance / Mode"
        },
        {
          "fr": "Spécial charnières",
          "ar": "مخصص لمفصلات الأبواب",
          "en": "Door hinges specialist"
        }
      ],
      [
        {
          "fr": "Spécification principale",
          "ar": "المواصفة الرئيسية",
          "en": "Main specification"
        },
        {
          "fr": "380 V / 50 Hz",
          "ar": "380 V / 50 Hz",
          "en": "380 V / 50 Hz"
        }
      ],
      [
        {
          "fr": "Configuration clé",
          "ar": "التكوين الرئيسي",
          "en": "Key configuration"
        },
        {
          "fr": "Positionnement CNC",
          "ar": "ضبط رقمي CNC",
          "en": "CNC positioning"
        }
      ],
      [
        {
          "fr": "Offre commerciale",
          "ar": "العرض التجاري",
          "en": "Commercial offer"
        },
        {
          "fr": "Sur devis / Facture Proforma PPI",
          "ar": "عرض سعر / فاتورة أولية PPI عند الطلب",
          "en": "On request / PPI Proforma Invoice"
        }
      ]
    ],
    "pdf": "assets/pdf/machines/fiche_technique_nanxing_ncb2806dh.pdf",
    "images": [
      {
        "src": "assets/images/machines/ncb2806dh_main.jpg",
        "cap": {
          "fr": "Vue générale — NANXING NCB2806DH",
          "ar": "المنظر العام — NANXING NCB2806DH",
          "en": "Main view — NANXING NCB2806DH"
        }
      }
    ]
  }
];
