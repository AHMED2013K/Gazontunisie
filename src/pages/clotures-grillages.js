const { renderContentPage } = require("../templates/page");
const { localizedPath } = require("../data/i18n");
const { SITE, buildWhatsAppUrl } = require("../data/site");

const PRODUCTS = [
  { key: "simple", slug: "grillage-simple-torsion", fr: "Grillage simple torsion", en: "Chain-link fencing", ar: "شبك سياج بسيط ملتوي", frText: "Solution polyvalente pour jardins, terrains, propriétés et espaces agricoles.", enText: "A versatile solution for gardens, land, properties and agricultural areas.", arText: "حل متعدد الاستعمالات للحدائق والأراضي والملكيات والمناطق الفلاحية." },
  { key: "double", slug: "grillage-double-torsion", fr: "Grillage double torsion", en: "Double-twist fencing", ar: "شبك سياج مزدوج ملتوي", frText: "Une solution métallique adaptée aux clôtures et aux différents besoins de protection.", enText: "A metal fencing solution for boundaries and different protection needs.", arText: "حل معدني للسياج واحتياجات الحماية المختلفة." },
  { key: "triple", slug: "grillage-triple-torsion", fr: "Grillage triple torsion", en: "Triple-twist fencing", ar: "شبك سياج ثلاثي ملتوي", frText: "Grillage à mailles hexagonales pour des applications agricoles et de protection.", enText: "Hexagonal-mesh fencing for agricultural and protection applications.", arText: "شبك بفتحات سداسية للاستعمالات الفلاحية والحماية." },
  { key: "galvanise", slug: "fil-galvanise", fr: "Fil galvanisé", en: "Galvanized wire", ar: "سلك مجلفن للسياج", frText: "Fil métallique destiné à la fixation et aux travaux d’installation de clôtures.", enText: "Metal wire for fixing and installing fencing systems.", arText: "سلك معدني للتثبيت وتركيب أنظمة السياج." },
  { key: "barbele", slug: "fil-barbele", fr: "Fil barbelé", en: "Barbed wire", ar: "سلك شائك للسياج", frText: "Une protection complémentaire pour terrains, limites de propriété et espaces à sécuriser.", enText: "Additional protection for land, property boundaries and areas to secure.", arText: "حماية إضافية للأراضي وحدود الملكية والمساحات التي تحتاج إلى تأمين." },
  { key: "gabions", slug: "gabions", fr: "Gabions", en: "Gabions", ar: "قفف الغابيون", frText: "Cages métalliques pour aménagements paysagers, murs de soutènement et ouvrages de protection.", enText: "Metal cages for landscaping, retaining walls and protection structures.", arText: "قفف معدنية للتهيئة والمنشآت الداعمة وأعمال الحماية." },
];

const TEXT = {
  fr: {
    label: "Clôtures & Grillages", title: "Clôtures, grillages et gabions en Tunisie | Vente et installation", meta: "Vente et installation de grillages, clôtures métalliques, fils galvanisés, fils barbelés et gabions en Tunisie. Prix indicatif de 30 à 45 DT/ml, devis selon le projet.", eyebrow: "Nouvelle solution d’aménagement extérieur", h1: "Vente et installation de grillages, clôtures et gabions en Tunisie", intro: "Découvrez nos solutions de clôture pour terrains, jardins, exploitations agricoles, propriétés privées et espaces professionnels. Fourniture seule ou installation complète selon votre projet.", productsH2: "Nos solutions de clôture et de protection", serviceH2: "Fourniture et installation partout en Tunisie", serviceText: "Vous pouvez demander uniquement la fourniture des matériaux ou une prestation complète avec installation. Le prix final dépend du type de produit, des dimensions, de la longueur, des accessoires et des conditions du terrain.", steps: ["Contactez-nous sur WhatsApp avec votre besoin.", "Indiquez le produit, la longueur approximative et la localisation du terrain.", "Nous étudions votre demande et les conditions d’installation.", "Nous préparons un devis personnalisé.", "Après validation, nous organisons la fourniture et l’installation selon les conditions convenues."], priceH2: "Prix indicatif des projets de clôture", priceText: "À partir de 30 DT/ml jusqu’à 45 DT/ml pour les projets concernés. Le prix exact est communiqué sur devis et ne constitue pas un tarif fixe pour chaque catégorie.", cta: "Obtenir mon devis sur WhatsApp", discover: "Découvrir nos grillages", whatsapp: "Bonjour Gazon Tunisie, je souhaite obtenir un devis pour un projet de clôture. Voici quelques informations sur mon projet :", faqH2: "Questions fréquentes sur les clôtures", faq: [["Quel est le prix d’un grillage en Tunisie ?", "Le prix indicatif des projets concernés commence à 30 DT/ml et peut aller jusqu’à 45 DT/ml. Le prix exact dépend du produit, des dimensions, de la longueur, des accessoires et de l’installation."], ["Vendez-vous uniquement le matériel ?", "Oui, vous pouvez demander uniquement la fourniture des matériaux ou une prestation complète avec installation."], ["Installez-vous les clôtures partout en Tunisie ?", "Nous étudions les demandes selon la localisation, la longueur, l’accès au terrain et les conditions du projet."], ["Comment demander un devis ?", "Envoyez le type de clôture, une longueur approximative, votre ville et si possible une photo ou un plan du terrain sur WhatsApp."]], relatedH2: "Voir les catégories", noPhoto: "Photo réelle à ajouter — produit présenté sur devis" },
  en: {
    label: "Fencing & Wire", title: "Fencing, wire mesh and gabions in Tunisia | Supply and installation", meta: "Supply and installation of chain-link fencing, metal fences, galvanized wire, barbed wire and gabions in Tunisia. Indicative price from 30 to 45 DT per linear metre, quoted by project.", eyebrow: "New outdoor landscaping solution", h1: "Supply and installation of fencing, wire mesh and gabions in Tunisia", intro: "Discover fencing solutions for land, gardens, farms, private properties and professional spaces. Supply only or complete installation according to your project.", productsH2: "Our fencing and protection solutions", serviceH2: "Supply and installation across Tunisia", serviceText: "You may request materials only or a complete supply-and-installation service. The final price depends on the product, dimensions, length, accessories and site conditions.", steps: ["Contact us on WhatsApp with your needs.", "Tell us the product, approximate length and site location.", "We study your request and installation conditions.", "We prepare a tailored quote.", "After approval, we arrange supply and installation under the agreed conditions."], priceH2: "Indicative fencing project price", priceText: "From 30 DT/ml up to 45 DT/ml for relevant projects. The exact price is quoted and is not a fixed price for every category.", cta: "Get my WhatsApp quote", discover: "Discover our fencing", whatsapp: "Hello Gazon Tunisie, I would like a quote for a fencing project. Here is some information about my project:", faqH2: "Fencing frequently asked questions", faq: [["What is the price of fencing in Tunisia?", "The indicative price for relevant projects starts at 30 DT/ml and may reach 45 DT/ml. The exact price depends on the product, dimensions, length, accessories and installation."], ["Do you sell materials only?", "Yes, you can request materials only or a complete supply-and-installation service."], ["Do you install fencing across Tunisia?", "We assess requests according to location, length, access and project conditions."], ["How do I request a quote?", "Send the fencing type, approximate length, city and, if possible, a photo or plan of the site on WhatsApp."]], relatedH2: "Browse categories", noPhoto: "Real photo to be added — product quoted by project" },
  ar: {
    label: "السياج والشبك", title: "تسييج الأراضي والشبك والغابيون في تونس | البيع والتركيب", meta: "بيع وتركيب سياج الأراضي والشبك الحديدي والسياج المعدني والأسلاك المجلفنة والشائكة والغابيون في تونس. السعر الإرشادي من 30 إلى 45 ديناراً للمتر الطولي حسب المشروع.", eyebrow: "حلول تهيئة وحماية الأراضي", h1: "تسييج الأراضي وبيع وتركيب الشبك والغابيون في تونس", intro: "اكتشفوا حلول تسييج الأراضي الفلاحية والخاصة، وسياج الحدائق والملكيات، والشبك الحديدي والغابيون. نوفر المواد فقط أو خدمة كاملة مع التركيب حسب مشروعكم.", productsH2: "حلول تسييج الأراضي والحماية لدينا", serviceH2: "توفير وتركيب السياج في كل تونس", serviceText: "يمكنكم طلب مواد السياج فقط أو خدمة كاملة مع التركيب. يعتمد السعر النهائي على النوع والأبعاد والطول والملحقات وظروف المكان.", steps: ["تواصلوا معنا عبر واتساب مع حاجتكم.", "اذكروا نوع السياج والطول التقريبي وموقع الأرض.", "ندرس طلبكم وظروف تركيب السياج.", "نعد عرض سعر مناسباً لمشروعكم.", "بعد الموافقة ننظم توفير المواد والتركيب حسب الشروط المتفق عليها."], priceH2: "السعر الإرشادي لتسييج الأراضي", priceText: "ابتداءً من 30 ديناراً للمتر الطولي إلى 45 ديناراً للمشاريع المعنية. السعر الدقيق حسب العرض وليس سعراً ثابتاً لكل فئة.", cta: "اطلبوا عرض سعر للسياج عبر واتساب", discover: "اكتشفوا أنواع الشبك والسياج", whatsapp: "مرحباً Gazon Tunisie، أريد عرض سعر لتسييج أرضي. نوع الأرض والمدينة والطول التقريبي:", faqH2: "أسئلة شائعة حول تسييج الأراضي", faq: [["ما هو سعر تسييج الأراضي في تونس؟", "يبدأ السعر الإرشادي للمشاريع المعنية من 30 ديناراً للمتر الطولي وقد يصل إلى 45 ديناراً. يعتمد السعر الدقيق على المنتج والأبعاد والطول والملحقات والتركيب."], ["هل تبيعون الشبك والمواد فقط؟", "نعم، يمكنكم طلب الشبك والمواد فقط أو خدمة كاملة مع توفير وتركيب السياج."], ["هل تركبون سياج الأراضي في كل تونس؟", "ندرس الطلبات حسب الموقع والطول وظروف الوصول وظروف المشروع."], ["كيف أطلب عرض سعر لتسييج أرض؟", "أرسلوا نوع السياج والطول التقريبي والمدينة، وإذا أمكن صورة أو مخطط الأرض عبر واتساب."], ["هل توفرون سياجاً للحدائق والملكيات الخاصة؟", "نعم، ندرس سياج الحدائق والأراضي الفلاحية والملكيات الخاصة والمساحات المهنية حسب الحاجة." ]], relatedH2: "شاهدوا فئات السياج والشبك", noPhoto: "ستضاف صورة حقيقية لاحقاً — المنتج حسب عرض المشروع" },
};

function productCards(lang) {
  const t = TEXT[lang];
  return PRODUCTS.map((product) => ({
    title: product[lang],
    text: product[`${lang}Text`],
    path: localizedPath(`/clotures-grillages/${product.slug}/`, lang),
    lang,
  }));
}

function cta(lang, message) {
  const t = TEXT[lang];
  return { heading: t.cta, text: t.priceText, buttonLabel: t.cta, whatsappMessage: message || t.whatsapp };
}

function mainPage(lang) {
  const t = TEXT[lang];
  return renderContentPage({
    basePath: "/clotures-grillages/", lang, title: t.title, metaDescription: t.meta, eyebrow: t.eyebrow, h1: t.h1, intro: t.intro,
    breadcrumb: [{ label: t.label, path: localizedPath("/clotures-grillages/", lang) }],
    service: {
      name: lang === "fr" ? "Vente et installation de grillages, clôtures et gabions" : lang === "en" ? "Fencing, wire mesh and gabion supply and installation" : "بيع وتركيب السياج والشبك والغابيون",
      description: t.meta,
      path: localizedPath("/clotures-grillages/", lang),
      areaServed: ["Grand Tunis", "Nabeul", "Tunisie"],
    },
    sections: [
      { type: "cta", heading: t.cta, text: t.intro, buttonLabel: t.cta, whatsappMessage: t.whatsapp, secondary: { label: t.discover, path: `#categories` } },
      { type: "cards", id: "categories", h2: t.productsH2, cards: productCards(lang) },
      { type: "text", h2: t.serviceH2, paragraphs: [t.serviceText] },
      { type: "list", h2: lang === "fr" ? "Comment se déroule votre projet ?" : lang === "en" ? "How does your project work?" : "كيف يتم إنجاز مشروعكم؟", items: t.steps, ordered: true },
      { type: "table", h2: t.priceH2, headers: lang === "fr" ? ["Indication", "Conditions"] : lang === "en" ? ["Indication", "Conditions"] : ["المؤشر", "الشروط"], rows: [[lang === "fr" ? "À partir de 30 à 45 DT/ml" : lang === "en" ? "From 30 to 45 DT/ml" : "ابتداءً من 30 إلى 45 ديناراً/م", t.priceText]] },
      { type: "cta", ...cta(lang) },
      { type: "related", h2: t.relatedH2, links: [
        { label: lang === "fr" ? "Grand Tunis" : lang === "en" ? "Greater Tunis" : "تونس الكبرى", path: localizedPath("/livraison/grand-tunis/", lang), description: lang === "fr" ? "Demander une étude selon votre terrain" : lang === "en" ? "Request a project assessment" : "اطلبوا دراسة حسب أرضكم" },
        { label: lang === "fr" ? "Nabeul et Grombalia" : lang === "en" ? "Nabeul and Grombalia" : "نابل وقرمبالية", path: localizedPath("/livraison/nabeul/", lang), description: lang === "fr" ? "Notre base et nos zones proches" : lang === "en" ? "Our base and nearby areas" : "قاعدتنا والمناطق القريبة" },
        { label: lang === "fr" ? "Contact WhatsApp" : lang === "en" ? "WhatsApp contact" : "التواصل عبر واتساب", path: localizedPath("/contact/", lang), description: lang === "fr" ? "Envoyer longueur, ville et photo" : lang === "en" ? "Send length, city and photo" : "أرسلوا الطول والمدينة والصورة" },
      ] },
      { type: "faq", h2: t.faqH2, items: t.faq.map(([q, a]) => ({ q, a })) },
    ],
  });
}

function categoryPage(product, lang) {
  const t = TEXT[lang];
  const name = product[lang];
  const description = product[`${lang}Text`];
  const message = lang === "fr" ? `Bonjour Gazon Tunisie, je souhaite obtenir un devis pour ${name.toLowerCase()}. Pouvez-vous me communiquer vos tarifs pour la fourniture et l'installation ?` : lang === "en" ? `Hello Gazon Tunisie, I would like a quote for ${name.toLowerCase()}. Please tell me your supply and installation prices.` : `مرحباً Gazon Tunisie، أريد عرض سعر لـ ${name}. هل يمكنكم إعلامي بسعر التوفير والتركيب؟`;
  return renderContentPage({
    basePath: `/clotures-grillages/${product.slug}/`, lang,
    title: `${name} ${lang === "fr" ? "en Tunisie | Prix et devis" : lang === "en" ? "in Tunisia | Price and quote" : "في تونس | السعر والعرض"}`,
    metaDescription: `${name} ${lang === "fr" ? "en Tunisie : fourniture, installation et devis selon votre projet." : lang === "en" ? "in Tunisia: supply, installation and project quote." : "في تونس: توفير وتركيب وعرض سعر حسب مشروعكم."}`,
    eyebrow: t.label, h1: `${name} ${lang === "fr" ? "en Tunisie" : lang === "en" ? "in Tunisia" : "في تونس"}`, intro: description,
    breadcrumb: [{ label: t.label, path: localizedPath("/clotures-grillages/", lang) }, { label: name, path: localizedPath(`/clotures-grillages/${product.slug}/`, lang) }],
    sections: [
      { type: "text", h2: name, paragraphs: [description, t.priceText] },
      { type: "list", h2: lang === "fr" ? "Informations à préciser pour le devis" : lang === "en" ? "Information needed for a quote" : "المعلومات اللازمة لعرض السعر", items: [lang === "fr" ? "Type de produit souhaité" : lang === "en" ? "Desired product type" : "نوع المنتج المطلوب", lang === "fr" ? "Longueur approximative et localisation" : lang === "en" ? "Approximate length and location" : "الطول التقريبي والموقع", lang === "fr" ? "Fourniture seule ou fourniture avec installation" : lang === "en" ? "Supply only or supply and installation" : "المواد فقط أو المواد مع التركيب", lang === "fr" ? "Photo ou plan du terrain si disponible" : lang === "en" ? "Photo or plan of the site if available" : "صورة أو مخطط الأرض إن توفر" ] },
      { type: "cta", ...cta(lang, message) },
      { type: "related", h2: t.relatedH2, links: productCards(lang).filter((card) => card.path !== localizedPath(`/clotures-grillages/${product.slug}/`, lang)).map((card) => ({ label: card.title, path: card.path, description: card.text })) },
    ],
  });
}

function build(registerPage, lang) {
  registerPage(localizedPath("/clotures-grillages/", lang), mainPage(lang));
  PRODUCTS.forEach((product) => registerPage(localizedPath(`/clotures-grillages/${product.slug}/`, lang), categoryPage(product, lang)));
}

module.exports = { build };
