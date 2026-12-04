const { renderContentPage } = require("../templates/page");
const { plantesInterieur } = require("../data/produits");
const { localizedPath } = require("../data/i18n");
const { SITE } = require("../data/site");

const HUB_TEXT = {
  fr: {
    label: "Produits",
    title: "Nos produits | Gazon, palmiers et arbres décoratifs en Tunisie - Gazon Tunisie",
    metaDescription: "Découvrez les produits Gazon Tunisie : gazon Paspalum, gazon américain, palmier décoratif, Strelitzia Augusta, olivier bonsaï, compost et marbre blanc, avec disponibilité et livraison sur devis en Tunisie.",
    eyebrow: "Catalogue",
    h1: "Nos produits",
    intro: "Gazon Tunisie propose du gazon Paspalum, du gazon américain, des palmiers décoratifs, des Strelitzia Augusta et des oliviers bonsaï. Les demandes de particuliers, paysagistes et projets professionnels sont étudiées selon les quantités, la disponibilité et l’adresse de livraison.",
    cards: [
      ["Gazon Paspalum", "À partir de 9.9 DT/m² dès 50 m². Sous 50 m² : sur devis.", "/gazon-paspalum/", "/paspalum-04.jpeg", "paspalum"],
      ["Gazon américain", "À partir de 9.9 DT/m² dès 50 m², au même tarif que le Paspalum.", "/gazon-americain/", "/chantier-americain-after.jpeg", "americain"],
      ["Palmier", "500 DT/m, sur devis avec prix de livraison.", "/palmier-tunisie/", "/palmier-classique.jpeg", "palmier"],
      ["Strelitzia Augusta", "À partir de 250 TND, selon disponibilité et emplacement.", "/produits/strelitzia-augusta/", "/strelitzia-augusta.jpeg", "strelitzia"],
      ["Olivier bonsaï", "À partir de 4 000 TND, selon disponibilité et emplacement.", "/produits/olivier-bonsai/", "/olivier-bonsai.jpeg", "olivierBonsai"],
      ["Grain de marbre blanc", "Vendu uniquement avec un chantier Gazon Tunisie. Prix sur devis.", "/produits/", null, "marbreBlanc"],
      ["Compost", "Vendu uniquement avec un chantier Gazon Tunisie. Prix sur devis.", "/produits/", null, "compost"],
    ],
    relatedH2: "Nos pages les plus demandées",
    related: [
      ["Gazon Tunisie", "/gazon-tunisie/", "Prix, zones de livraison, commande"],
      ["Palmier Tunisie", "/palmier-tunisie/", "Prix, livraison, commande"],
      ["Zones de livraison", "/livraison/", "Grand Tunis, Nabeul, Sousse, Sfax..."],
      ["Blog jardinage", "/blog/", "Conseils de pose et d'entretien"],
    ],
    faqH2: "Questions fréquentes sur nos produits",
    faq: [["Quels produits sont disponibles ?", "Le gazon Paspalum, le gazon américain, le palmier décoratif, la Strelitzia Augusta et l'olivier bonsaï sont indiqués comme disponibles. La terre végétale est hors stock depuis le 09/11/2026."], ["Traitez-vous les demandes en quantité ou pour un projet professionnel ?", "Oui. Envoyez la liste des produits, les quantités, votre ville et une photo ou un plan du chantier. Nous confirmons la disponibilité, le transport et le prix selon le projet."], ["Quel est le prix du gazon américain ?", "Le gazon américain est au même tarif que le Paspalum : à partir de 9,9 DT/m² dès 50 m². Les petites surfaces sont sur devis."], ["Comment demander un prix pour un arbre décoratif ?", "Envoyez votre ville, une photo de l'emplacement et le produit souhaité par WhatsApp pour recevoir un devis adapté."]],
  },
  en: {
    label: "Products",
    title: "Our products | Lawn, palms and ornamental trees in Tunisia - Gazon Tunisie",
    metaDescription: "Discover Gazon Tunisie products: Paspalum lawn, American lawn, decorative palms, Strelitzia Augusta, bonsai olive trees, compost and white marble chips, with availability and delivery quoted across Tunisia.",
    eyebrow: "Catalog",
    h1: "Our products",
    intro: "Gazon Tunisie offers Paspalum lawn, American lawn, decorative palms, Strelitzia Augusta and bonsai olive trees. Requests from homeowners, landscapers and professional projects are assessed according to quantities, availability and delivery address.",
    cards: [
      ["Paspalum lawn", "From 9.9 DT/sqm from 50 sqm. Under 50 sqm: quoted.", "/gazon-paspalum/", "/paspalum-04.jpeg", "paspalum"],
      ["American lawn", "From 9.9 DT/sqm from 50 sqm, at the same rate as Paspalum.", "/gazon-americain/", "/chantier-americain-after.jpeg", "americain"],
      ["Palm tree", "500 DT/m, quoted with delivery price.", "/palmier-tunisie/", "/palmier-classique.jpeg", "palmier"],
      ["Strelitzia Augusta", "From 250 TND, subject to availability and location.", "/produits/strelitzia-augusta/", "/strelitzia-augusta.jpeg", "strelitzia"],
      ["Bonsai olive tree", "From 4,000 TND, subject to availability and location.", "/produits/olivier-bonsai/", "/olivier-bonsai.jpeg", "olivierBonsai"],
      ["White marble chips", "Sold only with a Gazon Tunisie project. Price by quote.", "/produits/", null, "marbreBlanc"],
      ["Compost", "Sold only with a Gazon Tunisie project. Price by quote.", "/produits/", null, "compost"],
    ],
    relatedH2: "Our most requested pages",
    related: [
      ["Lawn Tunisia", "/gazon-tunisie/", "Price, delivery zones, ordering"],
      ["Palm Tree Tunisia", "/palmier-tunisie/", "Price, delivery, ordering"],
      ["Delivery zones", "/livraison/", "Greater Tunis, Nabeul, Sousse, Sfax..."],
      ["Gardening blog", "/blog/", "Laying and care advice"],
    ],
    faqH2: "Frequently asked questions about our products",
    faq: [["Which products are available?", "Paspalum lawn, American lawn, decorative palms, Strelitzia Augusta and bonsai olive trees are marked available. Topsoil has been out of stock since 09/11/2026."], ["Do you handle quantity orders or professional projects?", "Yes. Send the product list, quantities, city and a photo or plan of the site. We confirm availability, transport and pricing according to the project."], ["What is the American lawn price?", "American lawn has the same rate as Paspalum: from 9.9 DT/sqm from 50 sqm. Smaller areas are quoted."], ["How do I request a price for an ornamental tree?", "Send your city, a photo of the location and the product you want on WhatsApp for a tailored quote."]],
  },
  ar: {
    label: "المنتجات",
    title: "منتجاتنا | عشب ونخيل وأشجار زينة في تونس - Gazon Tunisie",
    metaDescription: "اكتشفوا منتجات Gazon Tunisie: عشب باسبالوم، عشب أمريكي، نخيل زينة، ستريليتزيا أوغوستا، زيتون بونساي، سماد عضوي وحبيبات رخام أبيض، مع التوفر والتوصيل حسب العرض في تونس.",
    eyebrow: "الكتالوج",
    h1: "منتجاتنا",
    intro: "توفر Gazon Tunisie عشب باسبالوم، عشباً أمريكياً، نخيل زينة، ستريليتزيا أوغوستا وزيتون بونساي. ندرس طلبات الأفراد ومهنيي تنسيق الحدائق والمشاريع المهنية حسب الكمية والتوفر وعنوان التوصيل.",
    cards: [
      ["عشب باسبالوم", "ابتداءً من 9.9 دينار/م² من 50 م². أقل من ذلك: عرض سعر.", "/gazon-paspalum/", "/paspalum-04.jpeg"],
      ["عشب أمريكي", "ابتداءً من 9.9 دينار/م² من 50 م²، بنفس سعر الباسبالوم.", "/gazon-americain/", "/chantier-americain-after.jpeg"],
      ["نخلة", "500 دينار/م، مع عرض سعر ومصاريف التوصيل.", "/palmier-tunisie/", "/palmier-classique.jpeg", "palmier"],
      ["ستريليتزيا أوغوستا", "ابتداءً من 250 دينار، حسب التوفر والموقع.", "/produits/strelitzia-augusta/", "/strelitzia-augusta.jpeg", "strelitzia"],
      ["زيتون بونساي", "ابتداءً من 4000 دينار، حسب التوفر والموقع.", "/produits/olivier-bonsai/", "/olivier-bonsai.jpeg", "olivierBonsai"],
      ["حبيبات الرخام الأبيض", "تباع فقط ضمن ورشة مع Gazon Tunisie. السعر حسب العرض.", "/produits/", null, "marbreBlanc"],
      ["سماد عضوي", "يباع فقط ضمن ورشة مع Gazon Tunisie. السعر حسب العرض.", "/produits/", null, "compost"],
    ],
    relatedH2: "أكثر صفحاتنا طلباً",
    related: [
      ["عشب تونس", "/gazon-tunisie/", "السعر، مناطق التوصيل، الطلب"],
      ["نخيل تونس", "/palmier-tunisie/", "السعر، التوصيل، الطلب"],
      ["مناطق التوصيل", "/livraison/", "تونس الكبرى، نابل، سوسة، صفاقس..."],
      ["مدونة البستنة", "/blog/", "نصائح التركيب والعناية"],
    ],
    faqH2: "أسئلة شائعة حول منتجاتنا",
    faq: [["ما هي المنتجات المتوفرة؟", "العشب الباسبالوم والعشب الأمريكي ونخيل الزينة وستريليتزيا أوغوستا وزيتون بونساي متوفرة حسب المعلومات الحالية. التربة الزراعية غير متوفرة منذ 09/11/2026."], ["هل تتعاملون مع الكميات والمشاريع المهنية؟", "نعم. أرسلوا قائمة المنتجات والكميات والمدينة وصورة أو مخطط الورشة. نؤكد التوفر والنقل والسعر حسب المشروع."], ["هل سعر العشب الأمريكي مثل الباسبالوم؟", "نعم، العشب الأمريكي بنفس سعر الباسبالوم: ابتداءً من 9.9 دينار/م² من 50 م². المساحات الأصغر حسب عرض السعر."], ["كيف أطلب سعر شجرة زينة؟", "أرسلوا مدينتكم وصورة المكان والمنتج المطلوب عبر واتساب للحصول على عرض سعر مناسب." ]],
  },
};

function hubPage(lang) {
  const t = HUB_TEXT[lang];
  return renderContentPage({
    basePath: "/produits/",
    lang,
    title: t.title,
    metaDescription: t.metaDescription,
    eyebrow: t.eyebrow,
    h1: t.h1,
    intro: t.intro,
    availability: ["paspalum", "americain", "terre", "palmier", "strelitzia", "olivierBonsai", "marbreBlanc", "compost"],
    breadcrumb: [{ label: t.label, path: localizedPath("/produits/", lang) }],
    sections: [
      {
        type: "cards",
        cards: t.cards.map(([title, text, path, image, inventoryKey]) => ({ title, text, path: localizedPath(path, lang), image, availability: inventoryKey ? [inventoryKey] : undefined, lang })),
      },
      {
        type: "related",
        h2: t.relatedH2,
        links: t.related.map(([label, path, description]) => ({ label, path: localizedPath(path, lang), description })),
      },
      { type: "faq", h2: t.faqH2, items: t.faq.map(([q, a]) => ({ q, a })) },
    ],
  });
}

const CATEGORY_TEXT = {
  gazon: {
    fr: {
      title: "Gazon naturel | Catégorie produit - Gazon Tunisie",
      metaDescription: "La catégorie gazon naturel de Gazon Tunisie : gazon en rouleau à 15 ou 9.9 DT/m² selon la surface, livré partout en Tunisie avec des frais selon votre adresse.",
      eyebrow: "Catégorie",
      h1: "Gazon naturel",
      intro: "Notre catégorie gazon regroupe le gazon naturel en rouleau, vendu 15 DT/m² sous 50 m² et 9.9 DT/m² à partir de 50 m², partout en Tunisie. Les frais de livraison sont calculés selon votre adresse et communiqués avant confirmation.",
      label: "Gazon",
      relatedH2: "Voir aussi",
      related: [
        ["Gazon Tunisie (page complète)", "/gazon-tunisie/", "Prix, zones, FAQ et commande"],
        ["Gazon naturel vs synthétique", "/gazon-naturel/", "Comprendre les différences"],
        ["Gazon en rouleau", "/gazon-en-rouleau/", "Format et calcul de surface"],
        ["Acheter du gazon", "/acheter-gazon/", "Commander en 3 étapes"],
      ],
    },
    en: {
      title: "Natural Lawn | Product Category - Gazon Tunisie",
      metaDescription: "Gazon Tunisie's natural lawn category: rolled lawn at 15 or 9.9 DT/sqm depending on area, delivered across Tunisia with fees quoted by address.",
      eyebrow: "Category",
      h1: "Natural lawn",
      intro: "Our lawn category covers natural rolled lawn, sold at 15 DT/sqm under 50 sqm and 9.9 DT/sqm from 50 sqm, across Tunisia. Delivery fees are calculated for your address and confirmed before you order.",
      label: "Lawn",
      relatedH2: "See also",
      related: [
        ["Lawn Tunisia (full page)", "/gazon-tunisie/", "Price, zones, FAQ and ordering"],
        ["Natural vs synthetic lawn", "/gazon-naturel/", "Understanding the differences"],
        ["Rolled lawn", "/gazon-en-rouleau/", "Format and area calculation"],
        ["Buy lawn", "/acheter-gazon/", "Order in 3 steps"],
      ],
    },
    ar: {
      title: "عشب طبيعي | فئة المنتج - Gazon Tunisie",
      metaDescription: "فئة العشب الطبيعي من Gazon Tunisie: عشب على شكل لفائف بسعر 15 أو 9.9 دينار/م² حسب المساحة، يُوصَّل في كل تونس بمصاريف حسب عنوانكم.",
      eyebrow: "الفئة",
      h1: "عشب طبيعي",
      intro: "تضم فئة العشب لدينا العشب الطبيعي على شكل لفائف، يُباع بسعر 15 دينار/م² دون 50 م² و9.9 دينار/م² ابتداءً من 50 م²، في كل تونس. تُحتسب مصاريف التوصيل حسب عنوانكم وتُبلَّغ قبل تأكيد الطلب.",
      label: "العشب",
      relatedH2: "شاهدوا أيضاً",
      related: [
        ["عشب تونس (الصفحة الكاملة)", "/gazon-tunisie/", "السعر، المناطق، الأسئلة الشائعة والطلب"],
        ["عشب طبيعي مقابل اصطناعي", "/gazon-naturel/", "فهم الاختلافات"],
        ["عشب على شكل لفائف", "/gazon-en-rouleau/", "الشكل وحساب المساحة"],
        ["شراء العشب", "/acheter-gazon/", "الطلب في 3 خطوات"],
      ],
    },
  },
  palmiers: {
    fr: {
      title: "Palmiers décoratifs | Catégorie produit - Gazon Tunisie",
      metaDescription: "La catégorie palmiers décoratifs de Gazon Tunisie : palmier à 490 DT/m, livré partout en Tunisie avec des frais selon votre adresse.",
      eyebrow: "Catégorie",
      h1: "Palmiers décoratifs",
      intro: "Notre catégorie palmiers regroupe le palmier décoratif d'ornement, vendu 490 DT/m. Les frais de livraison sont calculés selon votre adresse et communiqués avant confirmation de commande.",
      label: "Palmiers",
      relatedH2: "Voir aussi",
      related: [
        ["Palmier Tunisie (page complète)", "/palmier-tunisie/", "Prix, livraison, FAQ et commande"],
        ["Acheter un palmier", "/acheter-palmier/", "Commander en 3 étapes"],
        ["Palmier de jardin", "/palmier-jardin/", "Pour l'aménagement paysager"],
        ["Palmier décoratif", "/palmier-decoratif/", "Pour terrasses et entrées"],
      ],
    },
    en: {
      title: "Decorative Palm Trees | Product Category - Gazon Tunisie",
      metaDescription: "Gazon Tunisie's decorative palm tree category: palm tree at 490 DT/m, delivered across Tunisia with fees quoted by address.",
      eyebrow: "Category",
      h1: "Decorative palm trees",
      intro: "Our palm tree category covers the ornamental decorative palm tree, sold at 490 DT/m. Delivery fees are calculated for your address and confirmed before you place your order.",
      label: "Palm trees",
      relatedH2: "See also",
      related: [
        ["Palm Tree Tunisia (full page)", "/palmier-tunisie/", "Price, delivery, FAQ and ordering"],
        ["Buy a palm tree", "/acheter-palmier/", "Order in 3 steps"],
        ["Garden palm tree", "/palmier-jardin/", "For landscape design"],
        ["Decorative palm tree", "/palmier-decoratif/", "For terraces and entrances"],
      ],
    },
    ar: {
      title: "نخيل زينة | فئة المنتج - Gazon Tunisie",
      metaDescription: "فئة نخيل الزينة من Gazon Tunisie: نخلة بسعر 490 دينار/م، تُوصَّل في كل تونس بمصاريف حسب عنوانكم.",
      eyebrow: "الفئة",
      h1: "نخيل زينة",
      intro: "تضم فئة النخيل لدينا نخلة الزينة، تُباع بسعر 490 دينار/م. تُحتسب مصاريف التوصيل حسب عنوانكم وتُبلَّغ قبل تأكيد الطلب.",
      label: "النخيل",
      relatedH2: "شاهدوا أيضاً",
      related: [
        ["نخيل تونس (الصفحة الكاملة)", "/palmier-tunisie/", "السعر، التوصيل، الأسئلة الشائعة والطلب"],
        ["شراء نخلة", "/acheter-palmier/", "الطلب في 3 خطوات"],
        ["نخيل الحديقة", "/palmier-jardin/", "لتهيئة المساحات الخضراء"],
        ["نخيل زينة", "/palmier-decoratif/", "للتراسات والمداخل"],
      ],
    },
  },
};

function categoryPage(key, basePath, lang) {
  const t = CATEGORY_TEXT[key][lang];
  const isGazon = key === "gazon";
  const content = isGazon
    ? {
        fr: { priceH2: "Prix du gazon naturel", headers: ["Produit", "Tarif", "Livraison"], rows: [["Gazon Paspalum ou américain", "À partir de 9.9 DT/m² dès 50 m² ; sous 50 m² sur devis", "Selon votre adresse"], ["Pose de gazon", "Sur devis selon le terrain", "Grand Tunis, Nabeul et autres zones"]], ctaH2: "Demandez votre devis de gazon", ctaText: "Envoyez votre ville, votre surface et une photo du terrain sur WhatsApp.", ctaButton: "Commander sur WhatsApp", ctaMessage: "Bonjour Gazon Tunisie, je souhaite un devis pour du gazon naturel. Ma ville et ma surface sont : ", faqH2: "Questions fréquentes sur le gazon", faq: [["Quel est le prix du gazon ?", "Le tarif commence à 9.9 DT/m² dès 50 m². Pour une surface inférieure, le prix est établi sur devis. La livraison dépend de l’adresse."], ["Où livrez-vous le gazon ?", "Nous organisons la livraison à Grombalia, Nabeul, Hammamet, Grand Tunis et dans les autres régions selon l’adresse et la quantité."], ["Comment commander ?", "Envoyez votre ville, votre surface, le type de gazon souhaité et une photo du terrain par WhatsApp."]] },
        en: { priceH2: "Natural lawn price", headers: ["Product", "Price", "Delivery"], rows: [["Paspalum or American lawn", "From 9.9 DT/sqm from 50 sqm; under 50 sqm quoted", "According to your address"], ["Lawn installation", "Quoted according to the land", "Greater Tunis, Nabeul and other areas"]], ctaH2: "Request your lawn quote", ctaText: "Send your city, area and a photo of the land on WhatsApp.", ctaButton: "Order on WhatsApp", ctaMessage: "Hello Gazon Tunisie, I would like a quote for natural lawn. My city and area are: ", faqH2: "Frequently asked questions about lawn", faq: [["What is the lawn price?", "Pricing starts from 9.9 DT/sqm from 50 sqm. For a smaller area, the price is quoted. Delivery depends on the address."], ["Where do you deliver lawn?", "We arrange delivery to Grombalia, Nabeul, Hammamet, Greater Tunis and other regions according to address and quantity."], ["How do I order?", "Send your city, area, desired lawn type and a photo of the land on WhatsApp."]] },
        ar: { priceH2: "سعر العشب الطبيعي", headers: ["المنتج", "السعر", "التوصيل"], rows: [["عشب الباسبالوم أو الأمريكي", "ابتداءً من 9.9 دنانير/م² من 50 م²؛ أقل من 50 م² حسب العرض", "حسب عنوانكم"], ["تركيب العشب", "حسب عرض السعر وطبيعة الأرض", "تونس الكبرى ونابل ومناطق أخرى"]], ctaH2: "اطلبوا عرض سعر العشب", ctaText: "أرسلوا مدينتكم ومساحتكم وصورة الأرض عبر واتساب.", ctaButton: "اطلبوا عبر واتساب", ctaMessage: "مرحباً Gazon Tunisie، أريد عرض سعر لعشب طبيعي. مدينتي ومساحتي: ", faqH2: "أسئلة شائعة حول العشب", faq: [["ما هو سعر العشب؟", "يبدأ السعر من 9.9 دنانير/م² من 50 م². أما المساحات الأصغر فتُحتسب حسب عرض السعر. يعتمد التوصيل على العنوان."], ["أين توصلون العشب؟", "ننظم التوصيل إلى قرمبالية ونابل والحمامات وتونس الكبرى ومناطق أخرى حسب العنوان والكمية."], ["كيف أطلب؟", "أرسلوا المدينة والمساحة ونوع العشب المطلوب وصورة الأرض عبر واتساب."]] },
      }[lang]
    : {
        fr: { priceH2: "Prix du palmier décoratif", headers: ["Produit", "Tarif", "Livraison"], rows: [["Palmier décoratif", "500 DT/m", "Selon votre adresse"], ["Plantation de palmier", "Sur devis selon le terrain", "Grand Tunis, Nabeul et autres zones"]], ctaH2: "Demandez le prix de votre palmier", ctaText: "Indiquez la hauteur souhaitée, votre ville et une photo de l’emplacement.", ctaButton: "Demander le prix sur WhatsApp", ctaMessage: "Bonjour Gazon Tunisie, je souhaite connaître le prix d'un palmier décoratif et de sa livraison. Ma ville est : ", faqH2: "Questions fréquentes sur le palmier", faq: [["Quel est le prix du palmier ?", "Le palmier décoratif est proposé à 500 DT/m. La livraison est calculée selon votre adresse."], ["Livrez-vous à Grombalia, Nabeul et Grand Tunis ?", "Oui, la livraison est organisée selon l’adresse, la taille du palmier et les conditions d’accès."], ["Comment demander un prix exact ?", "Envoyez votre ville, la hauteur souhaitée et une photo de l’emplacement par WhatsApp."]] },
        en: { priceH2: "Decorative palm tree price", headers: ["Product", "Price", "Delivery"], rows: [["Decorative palm tree", "500 DT/m", "According to your address"], ["Palm tree planting", "Quoted according to the land", "Greater Tunis, Nabeul and other areas"]], ctaH2: "Request your palm tree price", ctaText: "Tell us the desired height, your city and send a photo of the location.", ctaButton: "Ask for the price on WhatsApp", ctaMessage: "Hello Gazon Tunisie, I would like the price of a decorative palm tree and delivery. My city is: ", faqH2: "Frequently asked questions about palm trees", faq: [["What is the palm tree price?", "The decorative palm tree is offered at 500 DT/m. Delivery is calculated according to your address."], ["Do you deliver to Grombalia, Nabeul and Greater Tunis?", "Yes, delivery is arranged according to address, palm tree size and access conditions."], ["How do I request an exact price?", "Send your city, desired height and a photo of the location on WhatsApp."]] },
        ar: { priceH2: "سعر نخلة الزينة", headers: ["المنتج", "السعر", "التوصيل"], rows: [["نخلة زينة", "500 دينار/م", "حسب عنوانكم"], ["غرس النخلة", "حسب عرض السعر وطبيعة الأرض", "تونس الكبرى ونابل ومناطق أخرى"]], ctaH2: "اطلبوا سعر نخيلتكم", ctaText: "أرسلوا الارتفاع المطلوب ومدينتكم وصورة المكان.", ctaButton: "اطلبوا السعر عبر واتساب", ctaMessage: "مرحباً Gazon Tunisie، أريد معرفة سعر نخلة زينة وتوصيلها. مدينتي: ", faqH2: "أسئلة شائعة حول النخيل", faq: [["ما هو سعر نخلة الزينة؟", "تُعرض نخلة الزينة بسعر 500 دينار/م. ويُحتسب التوصيل حسب عنوانكم."], ["هل توصلون إلى قرمبالية ونابل وتونس الكبرى؟", "نعم، ينظم التوصيل حسب العنوان وحجم النخلة وظروف الوصول."], ["كيف أطلب السعر الدقيق؟", "أرسلوا المدينة والارتفاع المطلوب وصورة المكان عبر واتساب."]] },
      }[lang];
  const product = key === "gazon"
    ? { key: "gazon-naturel", name: SITE.products.gazon.name, price: SITE.products.gazon.priceFrom, currency: SITE.products.gazon.currency, unit: SITE.products.gazon.unit, description: t.intro, image: SITE.products.gazon.image }
    : key === "palmiers"
      ? { key: "palmier-decoratif", name: SITE.products.palmier.name, price: SITE.products.palmier.price, currency: SITE.products.palmier.currency, unit: SITE.products.palmier.unit, description: t.intro, image: SITE.products.palmier.image }
      : undefined;
  return renderContentPage({
    basePath,
    lang,
    title: t.title,
    metaDescription: t.metaDescription,
    eyebrow: t.eyebrow,
    h1: t.h1,
    intro: t.intro,
    product,
    breadcrumb: [
      { label: HUB_TEXT[lang].label, path: localizedPath("/produits/", lang) },
      { label: t.label, path: localizedPath(basePath, lang) },
    ],
    sections: [
      { type: "table", h2: content.priceH2, headers: content.headers, rows: content.rows },
      { type: "cta", heading: content.ctaH2, text: content.ctaText, buttonLabel: content.ctaButton, whatsappMessage: content.ctaMessage },
      { type: "faq", h2: content.faqH2, items: content.faq.map(([q, a]) => ({ q, a })) },
      {
        type: "related",
        h2: t.relatedH2,
        links: t.related.map(([label, path, description]) => ({ label, path: localizedPath(path, lang), description })),
      },
    ],
  });
}

const PLANTES_TEXT = {
  fr: {
    title: "Plantes d'intérieur | Catalogue Gazon Tunisie",
    metaDescription: "Découvrez notre catalogue de plantes d'intérieur décoratives : cactus, palmiers d'intérieur, ficus, dragonniers et plus. Prix sur demande via WhatsApp.",
    eyebrow: "Catégorie",
    h1: "Plantes d'intérieur",
    intro: "Gazon Tunisie propose une vingtaine de variétés de plantes d'intérieur décoratives, robustes et faciles à vivre. Consultez le catalogue complet et demandez le prix directement par WhatsApp.",
    label: "Plantes d'intérieur",
    listH2: "Variétés disponibles dans notre catalogue",
    ctaHeading: "Consultez le catalogue complet",
    ctaText: "Retrouvez toutes nos plantes d'intérieur avec photos sur la page d'accueil et demandez le prix par WhatsApp.",
    ctaButton: "Voir le catalogue",
    ctaMessage: "Bonjour, je souhaite des informations sur vos plantes d'intérieur.",
    ctaSecondary: "Voir le catalogue en images",
  },
  en: {
    title: "Indoor Plants | Gazon Tunisie Catalog",
    metaDescription: "Discover our catalog of decorative indoor plants: cacti, indoor palms, figs, dragon trees and more. Price on request via WhatsApp.",
    eyebrow: "Category",
    h1: "Indoor plants",
    intro: "Gazon Tunisie offers about twenty varieties of decorative, sturdy and easy-care indoor plants. Browse the full catalog and ask for the price directly on WhatsApp.",
    label: "Indoor plants",
    listH2: "Varieties available in our catalog",
    ctaHeading: "Browse the full catalog",
    ctaText: "Find all our indoor plants with photos on the home page and ask for the price on WhatsApp.",
    ctaButton: "See the catalog",
    ctaMessage: "Hello, I would like information about your indoor plants.",
    ctaSecondary: "See the catalog with photos",
  },
  ar: {
    title: "نباتات داخلية | كتالوج Gazon Tunisie",
    metaDescription: "اكتشفوا كتالوجنا من النباتات الداخلية الزخرفية: صبار، نخيل داخلي، فيكس، أشجار تنين وأكثر. السعر عند الطلب عبر واتساب.",
    eyebrow: "الفئة",
    h1: "نباتات داخلية",
    intro: "تقدم Gazon Tunisie حوالي عشرين صنفاً من النباتات الداخلية الزخرفية، القوية وسهلة العناية. تصفحوا الكتالوج الكامل واطلبوا السعر مباشرة عبر واتساب.",
    label: "نباتات داخلية",
    listH2: "الأصناف المتوفرة في كتالوجنا",
    ctaHeading: "تصفحوا الكتالوج الكامل",
    ctaText: "اعثروا على كل نباتاتنا الداخلية مع صور في الصفحة الرئيسية واطلبوا السعر عبر واتساب.",
    ctaButton: "شاهدوا الكتالوج",
    ctaMessage: "مرحباً، أود معلومات حول نباتاتكم الداخلية.",
    ctaSecondary: "شاهدوا الكتالوج بالصور",
  },
};

function plantesInterieurPage(lang) {
  const t = PLANTES_TEXT[lang];
  return renderContentPage({
    basePath: "/produits/plantes-interieur/",
    lang,
    title: t.title,
    metaDescription: t.metaDescription,
    eyebrow: t.eyebrow,
    h1: t.h1,
    intro: t.intro,
    breadcrumb: [
      { label: HUB_TEXT[lang].label, path: localizedPath("/produits/", lang) },
      { label: t.label, path: localizedPath("/produits/plantes-interieur/", lang) },
    ],
    sections: [
      { type: "list", h2: t.listH2, items: plantesInterieur[lang] },
      {
        type: "cta",
        heading: t.ctaHeading,
        text: t.ctaText,
        buttonLabel: t.ctaButton,
        whatsappMessage: t.ctaMessage,
        secondary: { label: t.ctaSecondary, path: localizedPath("/", lang) + "#plantes" },
      },
    ],
  });
}

const ENGRAIS_TEXT = {
  fr: {
    title: "Engrais pour plantes et jardin | Gazon Tunisie",
    metaDescription: "Engrais Gazon Tunisie pour renforcer vos plantes d'intérieur, votre gazon et vos palmiers. Conseils d'utilisation et commande par WhatsApp.",
    eyebrow: "Catégorie",
    h1: "Engrais pour plantes et jardin",
    intro: "Un bon engrais soutient la croissance de vos plantes d'intérieur, de votre gazon fraîchement posé et de vos palmiers. Gazon Tunisie propose des solutions adaptées à chaque usage.",
    label: "Engrais",
    listH2: "Quand utiliser un engrais ?",
    list: ["Après la pose d'un gazon naturel, pour accélérer l'enracinement", "Au redémarrage de la végétation au printemps", "Pour soutenir la croissance d'un palmier récemment planté", "Pour redonner de la vigueur à des plantes d'intérieur fatiguées"],
    ctaHeading: "Commandez votre engrais",
    ctaText: "Contactez-nous par WhatsApp pour connaître la référence adaptée à votre projet.",
    ctaButton: "Commander sur WhatsApp",
    ctaMessage: "Bonjour, je souhaite commander de l'engrais.",
  },
  en: {
    title: "Fertilizer for Plants and Garden | Gazon Tunisie",
    metaDescription: "Gazon Tunisie fertilizer to strengthen your indoor plants, your lawn and your palm trees. Usage advice and ordering via WhatsApp.",
    eyebrow: "Category",
    h1: "Fertilizer for plants and garden",
    intro: "A good fertilizer supports the growth of your indoor plants, freshly laid lawn and palm trees. Gazon Tunisie offers solutions suited to every use.",
    label: "Fertilizer",
    listH2: "When to use a fertilizer?",
    list: ["After laying natural lawn, to speed up rooting", "When vegetation restarts in spring", "To support the growth of a recently planted palm tree", "To restore vigour to tired indoor plants"],
    ctaHeading: "Order your fertilizer",
    ctaText: "Contact us on WhatsApp to find out which reference suits your project.",
    ctaButton: "Order on WhatsApp",
    ctaMessage: "Hello, I would like to order fertilizer.",
  },
  ar: {
    title: "أسمدة للنباتات والحديقة | Gazon Tunisie",
    metaDescription: "أسمدة Gazon Tunisie لتقوية نباتاتكم الداخلية وعشبكم ونخيلكم. نصائح الاستعمال والطلب عبر واتساب.",
    eyebrow: "الفئة",
    h1: "أسمدة للنباتات والحديقة",
    intro: "يدعم السماد الجيد نمو نباتاتكم الداخلية وعشبكم المُركَّب حديثاً ونخيلكم. تقدم Gazon Tunisie حلولاً مناسبة لكل استعمال.",
    label: "الأسمدة",
    listH2: "متى نستعمل السماد؟",
    list: ["بعد تركيب عشب طبيعي، لتسريع التجذر", "عند انطلاق النمو في الربيع", "لدعم نمو نخلة مغروسة حديثاً", "لإعادة الحيوية لنباتات داخلية متعبة"],
    ctaHeading: "اطلبوا سمادكم",
    ctaText: "تواصلوا معنا عبر واتساب لمعرفة المرجع المناسب لمشروعكم.",
    ctaButton: "اطلبوا عبر واتساب",
    ctaMessage: "مرحباً، أود طلب سماد.",
  },
};

function engraisPage(lang) {
  const t = ENGRAIS_TEXT[lang];
  return renderContentPage({
    basePath: "/produits/engrais/",
    lang,
    title: t.title,
    metaDescription: t.metaDescription,
    eyebrow: t.eyebrow,
    h1: t.h1,
    intro: t.intro,
    heroImage: { src: "/engrais-bio-organique.jpeg", alt: t.h1 },
    breadcrumb: [
      { label: HUB_TEXT[lang].label, path: localizedPath("/produits/", lang) },
      { label: t.label, path: localizedPath("/produits/engrais/", lang) },
    ],
    sections: [
      { type: "list", h2: t.listH2, items: t.list },
      { type: "cta", heading: t.ctaHeading, text: t.ctaText, buttonLabel: t.ctaButton, whatsappMessage: t.ctaMessage },
    ],
  });
}

const LIGHT_CATEGORY_TEXT = {
  arbres: {
    fr: {
      title: "Arbres de décoration | Gazon Tunisie",
      metaDescription: "Strelitzia Augusta et olivier bonsaï en Tunisie : prix à partir de 250 TND et 4 000 TND, livraison et main-d'œuvre sur devis.",
      eyebrow: "Arbres de décoration",
      h1: "Arbres de décoration",
      intro: "Découvrez nos arbres de décoration. Les prix sont indiqués à partir de ; les frais de livraison et la main-d'œuvre sont calculés séparément selon l'emplacement, sur devis.",
      label: "Arbres de décoration",
      heroImage: "/strelitzia-augusta.jpeg",
      table: { h2: "Nos arbres de décoration", headers: ["Produit", "Prix à partir de", "Livraison et main-d'œuvre"], rows: [["Strelitzia Augusta", "250 TND", "Calculées à part selon l'emplacement, sur devis"], ["Olivier bonsaï", "4 000 TND", "Calculées à part selon l'emplacement, sur devis"]] },
      listH2: "Nos prix de départ",
      list: ["Strelitzia Augusta : à partir de 250 TND", "Olivier bonsaï : à partir de 4 000 TND", "Frais de livraison calculés à part", "Main-d'œuvre calculée à part selon l'emplacement"],
      ctaHeading: "Demandez votre devis via WhatsApp",
      ctaText: "Envoyez votre ville, une photo de l'emplacement et le produit souhaité pour recevoir un devis adapté.",
      ctaButton: "Demander un devis via WhatsApp",
      ctaMessage: "Bonjour Gazon Tunisie, je souhaite un devis pour un Strelitzia Augusta ou un olivier bonsaï. Ma ville et l'emplacement sont : ",
    },
    en: {
      title: "Ornamental Trees | Gazon Tunisie",
      metaDescription: "Gazon Tunisie ornamental trees to structure, shade or border your garden in Tunisia. Varieties and prices on request via WhatsApp.",
      eyebrow: "Category",
      h1: "Ornamental trees",
      intro: "Our decorative trees enhance your garden, terrace or entrance. Prices are starting prices; delivery and labour are calculated separately according to the location and quoted before confirmation.",
      label: "Trees",
      heroImage: null,
      table: { h2: "Our decorative trees", headers: ["Product", "From", "Delivery and labour"], rows: [["Strelitzia Augusta", "250 TND", "Calculated separately according to location, quoted"], ["Bonsai olive tree", "4,000 TND", "Calculated separately according to location, quoted"]] },
      listH2: "Our starting prices",
      list: ["Strelitzia Augusta: from 250 TND", "Bonsai olive tree: from 4,000 TND", "Delivery fees calculated separately", "Labour calculated separately according to location"],
      ctaHeading: "Request your quote via WhatsApp",
      ctaText: "Send us your city, a photo of the location and the product you want to receive a tailored quote.",
      ctaButton: "Request a quote via WhatsApp",
      ctaMessage: "Hello Gazon Tunisie, I would like a quote for a Strelitzia Augusta or bonsai olive tree. My city and location are: ",
    },
    ar: {
      title: "أشجار الزينة | Gazon Tunisie",
      metaDescription: "أشجار زينة من Gazon Tunisie لهيكلة أو تظليل أو تحديد حديقتكم في تونس. الأصناف والأسعار عند الطلب عبر واتساب.",
      eyebrow: "الفئة",
      h1: "أشجار الزينة",
      intro: "اكتشفوا أشجار الزينة لحديقتكم أو تراسكم أو مدخل منزلكم. الأسعار ابتدائية، وتُحتسب مصاريف التوصيل والعمل بشكل منفصل حسب الموقع وعبر عرض سعر.",
      label: "الأشجار",
      heroImage: null,
      table: { h2: "أشجار الزينة", headers: ["المنتج", "السعر ابتداءً من", "التوصيل والعمل"], rows: [["ستريليتزيا أوغوستا", "250 دينار", "تُحتسب منفصلة حسب الموقع، حسب العرض"], ["زيتون بونساي", "4000 دينار", "تُحتسب منفصلة حسب الموقع، حسب العرض"]] },
      listH2: "أسعارنا الابتدائية",
      list: ["ستريليتزيا أوغوستا: ابتداءً من 250 دينار", "زيتون بونساي: ابتداءً من 4000 دينار", "مصاريف التوصيل تُحتسب بشكل منفصل", "العمل يُحتسب بشكل منفصل حسب الموقع"],
      ctaHeading: "اطلبوا عرض السعر عبر واتساب",
      ctaText: "أرسلوا مدينتكم وصورة المكان والمنتج المطلوب للحصول على عرض سعر مناسب.",
      ctaButton: "اطلبوا عرض سعر عبر واتساب",
      ctaMessage: "مرحباً Gazon Tunisie، أريد عرض سعر لستريليتزيا أوغوستا أو زيتون بونساي. مدينتي وموقع التركيب: ",
    },
  },
  arbustes: {
    fr: {
      title: "Arbustes | Gazon Tunisie",
      metaDescription: "Arbustes Gazon Tunisie pour habiller haies, massifs et bordures en Tunisie. Variétés et prix sur demande via WhatsApp.",
      eyebrow: "Catégorie",
      h1: "Arbustes",
      intro: "Nos arbustes permettent d'habiller une haie, un massif ou une bordure, en complément du gazon et des arbres d'ornement.",
      label: "Arbustes",
      heroImage: null,
      listH2: "Utilisations courantes des arbustes",
      list: ["Former une haie pour délimiter ou protéger un jardin", "Habiller un massif en complément de fleurs et de plantes basses", "Border une allée ou une terrasse", "Structurer un espace vert sans attendre la croissance d'un grand arbre"],
      ctaHeading: "Découvrez les variétés disponibles",
      ctaText: "Contactez-nous par WhatsApp pour connaître les arbustes actuellement disponibles et leur prix.",
      ctaButton: "Demander les variétés disponibles",
      ctaMessage: "Bonjour, je souhaite des informations sur les arbustes disponibles chez Gazon Tunisie.",
    },
    en: {
      title: "Shrubs | Gazon Tunisie",
      metaDescription: "Gazon Tunisie shrubs for hedges, flower beds and borders in Tunisia. Varieties and prices on request via WhatsApp.",
      eyebrow: "Category",
      h1: "Shrubs",
      intro: "Our shrubs help dress up a hedge, a flower bed or a border, alongside lawn and ornamental trees.",
      label: "Shrubs",
      heroImage: null,
      listH2: "Common uses for shrubs",
      list: ["Form a hedge to border or protect a garden", "Dress up a flower bed alongside flowers and low plants", "Border a driveway or terrace", "Structure a green space without waiting for a large tree to grow"],
      ctaHeading: "Discover the available varieties",
      ctaText: "Contact us on WhatsApp to find out which shrubs are currently available and their price.",
      ctaButton: "Ask about available varieties",
      ctaMessage: "Hello, I would like information about the shrubs available at Gazon Tunisie.",
    },
    ar: {
      title: "شجيرات | Gazon Tunisie",
      metaDescription: "شجيرات من Gazon Tunisie للأسيجة والأحواض والحواف في تونس. الأصناف والأسعار عند الطلب عبر واتساب.",
      eyebrow: "الفئة",
      h1: "شجيرات",
      intro: "تساعد شجيراتنا على تزيين سياج أو حوض أو حافة، بالتكامل مع العشب وأشجار الزينة.",
      label: "الشجيرات",
      heroImage: null,
      listH2: "استعمالات شائعة للشجيرات",
      list: ["تشكيل سياج لتحديد أو حماية حديقة", "تزيين حوض بالتكامل مع الزهور والنباتات المنخفضة", "تحديد حواف ممر أو تراس", "هيكلة مساحة خضراء دون انتظار نمو شجرة كبيرة"],
      ctaHeading: "اكتشفوا الأصناف المتوفرة",
      ctaText: "تواصلوا معنا عبر واتساب لمعرفة الشجيرات المتوفرة حالياً وسعرها.",
      ctaButton: "اطلبوا معرفة الأصناف المتوفرة",
      ctaMessage: "مرحباً، أود معلومات حول الشجيرات المتوفرة لدى Gazon Tunisie.",
    },
  },
  "terre-vegetale": {
    fr: {
      title: "Terre végétale en pack gazon | 100 DT/m³ - Gazon Tunisie",
      metaDescription: "Terre végétale Gazon Tunisie à 100 DT/m³, proposée en pack avec votre gazon naturel pour préparer le sol avant la pose. Livrée partout en تونس.",
      eyebrow: "Catégorie",
      h1: "Terre végétale",
      intro: "Une bonne terre végétale est la base d'un jardin qui pousse bien : elle enrichit le sol avant la pose du gazon. Elle n'est pas vendue seule — elle accompagne une commande de gazon naturel, à 100 DT/m³, avec des frais de livraison calculés selon votre adresse.",
      label: "Terre végétale",
      heroImage: "/acheter-terre-vegetale-tunisie.jpg",
      listH2: "À quoi sert la terre végétale sous un gazon ?",
      list: ["Enrichir un sol pauvre ou sableux avant la pose d'un gazon en rouleau", "Donner aux racines une épaisseur meuble où s'installer, pour une meilleure reprise", "Rattraper et niveler le terrain avant la pose", "Trois épaisseurs de référence : 10, 15 ou 20 cm, selon l'état de votre sol"],
      ctaHeading: "Demandez votre pack terre végétale + gazon",
      ctaText: "100 DT/m³, en pack avec votre gazon naturel. Consultez le détail des packs et demandez votre devis sur la page dédiée.",
      ctaButton: "Voir les packs",
      ctaMessage: "Bonjour, je souhaite des informations sur les packs gazon naturel + terre végétale de Gazon Tunisie.",
      ctaSecondaryPath: "/acheter-terre-vegetale/",
      ctaSecondaryLabel: "Voir les packs terre végétale",
    },
    en: {
      title: "Topsoil in a lawn pack | 100 DT/m³ - Gazon Tunisie",
      metaDescription: "Gazon Tunisie topsoil at 100 DT/m³, offered as a pack with your natural lawn to prepare the ground before laying. Delivered across Tunisia.",
      eyebrow: "Category",
      h1: "Topsoil",
      intro: "Good topsoil is the foundation of a garden that grows well: it enriches the soil before laying lawn. It is not sold on its own — it comes with a natural lawn order, at 100 DT/m³, with delivery fees calculated for your address.",
      label: "Topsoil",
      heroImage: "/acheter-terre-vegetale-tunisie.jpg",
      listH2: "What does topsoil do under a lawn?",
      list: ["Enrich poor or sandy soil before laying rolled lawn", "Give the roots a loose layer to settle into, for a better take", "Even out and level the ground before laying", "Three reference depths: 10, 15 or 20 cm, depending on the state of your soil"],
      ctaHeading: "Request your topsoil + lawn pack",
      ctaText: "100 DT/m³, as a pack with your natural lawn. See the pack details and request your quote on the dedicated page.",
      ctaButton: "See the packs",
      ctaMessage: "Hello, I would like information about Gazon Tunisie's natural lawn + topsoil packs.",
      ctaSecondaryPath: "/acheter-terre-vegetale/",
      ctaSecondaryLabel: "See the topsoil packs",
    },
    ar: {
      title: "تراب زراعي ضمن باقة عشب | 100 دينار/م³ - Gazon Tunisie",
      metaDescription: "تراب زراعي من Gazon Tunisie بسعر 100 دينار/م³، يُقترح ضمن باقة مع عشبكم الطبيعي لتحضير التربة قبل التركيب. يُوصَّل في كل تونس.",
      eyebrow: "الفئة",
      h1: "تراب زراعي",
      intro: "التراب الزراعي الجيد هو أساس حديقة تنمو جيداً: فهو يُثري التربة قبل تركيب العشب. لا يُباع بمفرده — بل يرافق طلبية عشب طبيعي، بسعر 100 دينار/م³، بمصاريف توصيل تُحتسب حسب عنوانكم.",
      label: "التراب الزراعي",
      heroImage: "/acheter-terre-vegetale-tunisie.jpg",
      listH2: "ما فائدة التراب الزراعي تحت العشب؟",
      list: ["إثراء تربة فقيرة أو رملية قبل تركيب العشب على شكل لفائف", "منح الجذور طبقة هشة تستقر فيها، لالتصاق أفضل", "تسوية الأرض وتعديلها قبل التركيب", "ثلاثة أسماك مرجعية: 10 أو 15 أو 20 سم، حسب حالة تربتكم"],
      ctaHeading: "اطلبوا باقتكم: تراب زراعي + عشب",
      ctaText: "100 دينار/م³، ضمن باقة مع عشبكم الطبيعي. اطلعوا على تفاصيل الباقات واطلبوا عرض سعركم في الصفحة المخصصة.",
      ctaButton: "شاهدوا الباقات",
      ctaMessage: "مرحباً، أود معلومات حول باقات العشب الطبيعي + التراب الزراعي من Gazon Tunisie.",
      ctaSecondaryPath: "/acheter-terre-vegetale/",
      ctaSecondaryLabel: "شاهدوا باقات التراب الزراعي",
    },
  },
  "gravier-decoratif": {
    fr: {
      title: "Gravier décoratif | Gazon Tunisie",
      metaDescription: "Gravier décoratif Gazon Tunisie pour allées, bordures et paillage minéral en Tunisie. Prix sur demande via WhatsApp.",
      eyebrow: "Catégorie",
      h1: "Gravier décoratif",
      intro: "Le gravier décoratif habille une allée, une bordure ou un massif avec un rendu propre et peu d'entretien, en complément du gazon et des plantations.",
      label: "Gravier décoratif",
      heroImage: null,
      listH2: "Utilisations courantes du gravier décoratif",
      list: ["Habiller une allée piétonne ou carrossable", "Border un massif ou une pelouse avec un rendu net", "Pailler le pied d'un arbre, d'un arbuste ou d'un palmier", "Limiter la pousse des mauvaises herbes sur une zone minérale"],
      ctaHeading: "Commandez votre gravier décoratif",
      ctaText: "Contactez-nous par WhatsApp pour connaître les couleurs disponibles et le prix selon votre projet.",
      ctaButton: "Demander un devis",
      ctaMessage: "Bonjour, je souhaite des informations sur le gravier décoratif disponible chez Gazon Tunisie.",
    },
    en: {
      title: "Decorative Gravel | Gazon Tunisie",
      metaDescription: "Gazon Tunisie decorative gravel for paths, borders and mineral mulching in Tunisia. Prices on request via WhatsApp.",
      eyebrow: "Category",
      h1: "Decorative gravel",
      intro: "Decorative gravel dresses up a path, a border or a bed with a clean, low-maintenance look, alongside lawn and plantings.",
      label: "Decorative gravel",
      heroImage: null,
      listH2: "Common uses for decorative gravel",
      list: ["Dress up a pedestrian or driveable path", "Border a bed or lawn with a neat look", "Mulch around the base of a tree, shrub or palm tree", "Limit weed growth on a mineral area"],
      ctaHeading: "Order your decorative gravel",
      ctaText: "Contact us on WhatsApp to find out the available colours and the price for your project.",
      ctaButton: "Request a quote",
      ctaMessage: "Hello, I would like information about the decorative gravel available at Gazon Tunisie.",
    },
    ar: {
      title: "حصى زخرفي | Gazon Tunisie",
      metaDescription: "حصى زخرفي من Gazon Tunisie للممرات والحواف والتغطية المعدنية في تونس. الأسعار عند الطلب عبر واتساب.",
      eyebrow: "الفئة",
      h1: "حصى زخرفي",
      intro: "يُزيّن الحصى الزخرفي ممراً أو حافة أو حوضاً بمظهر نظيف وصيانة قليلة، بالتكامل مع العشب والغراسات.",
      label: "الحصى الزخرفي",
      heroImage: null,
      listH2: "استعمالات شائعة للحصى الزخرفي",
      list: ["تزيين ممر للمشاة أو للسيارات", "تحديد حوض أو عشب بمظهر أنيق", "تغطية قاعدة شجرة أو شجيرة أو نخلة", "الحد من نمو الأعشاب الضارة في منطقة معدنية"],
      ctaHeading: "اطلبوا حصاكم الزخرفي",
      ctaText: "تواصلوا معنا عبر واتساب لمعرفة الألوان المتوفرة والسعر حسب مشروعكم.",
      ctaButton: "اطلبوا عرض سعر",
      ctaMessage: "مرحباً، أود معلومات حول الحصى الزخرفي المتوفر لدى Gazon Tunisie.",
    },
  },
};

const PLANT_PAGE_TEXT = {
  strelitzia: {
    fr: { title: "Strelitzia Augusta en Tunisie | Prix et disponibilité", meta: "Strelitzia Augusta en Tunisie : photos réelles, prix à partir de 250 TND, disponibilité et devis pour jardin ou terrasse.", eyebrow: "Plante décorative", h1: "Strelitzia Augusta : une plante architecturale pour votre extérieur", intro: "Découvrez notre Strelitzia Augusta en stock, avec photos réelles. Le prix commence à 250 TND ; livraison et installation sont calculées selon votre chantier.", gallery: "Photos réelles de Strelitzia Augusta", bodyH2: "Pourquoi choisir une Strelitzia Augusta ?", body: ["Ses grandes feuilles donnent immédiatement une présence tropicale et structurée à un jardin, une terrasse ou l'entrée d'une villa.", "Envoyez votre ville, une photo de l'emplacement et la quantité souhaitée : nous confirmons la disponibilité, le transport et l'installation selon votre projet."], price: "À partir de 250 TND · livraison et main-d'œuvre sur devis", cta: "Bonjour Gazon Tunisie, je suis intéressé par une Strelitzia Augusta. Ma ville et mon emplacement sont : ", faq: [["La Strelitzia Augusta est-elle disponible ?", "Oui, elle est indiquée comme disponible, avec une mise à jour du stock au 03/12/2026."], ["Quel est le prix ?", "Le prix commence à 250 TND. La livraison et la main-d'œuvre dépendent de l'emplacement et du chantier."]] },
    en: { title: "Strelitzia Augusta in Tunisia | Price and availability", meta: "Strelitzia Augusta in Tunisia: real photos, from 250 TND, availability and quote for gardens or terraces.", eyebrow: "Decorative plant", h1: "Strelitzia Augusta: an architectural plant for your outdoor space", intro: "Discover our Strelitzia Augusta with real photos. Prices start at 250 TND; delivery and installation depend on your project.", gallery: "Real Strelitzia Augusta photos", bodyH2: "Why choose Strelitzia Augusta?", body: ["Its large leaves bring a tropical, structured presence to a garden, terrace or villa entrance.", "Send your city, a photo of the location and the quantity you need: we confirm availability, transport and installation for your project."], price: "From 250 TND · delivery and labour quoted", cta: "Hello Gazon Tunisie, I am interested in Strelitzia Augusta. My city and location are: ", faq: [["Is Strelitzia Augusta available?", "Yes, it is marked available, with stock updated on 03/12/2026."], ["What is the price?", "Prices start at 250 TND. Delivery and labour depend on the location and project."]] },
    ar: { title: "ستريليتزيا أوغوستا في تونس | السعر والتوفر", meta: "ستريليتزيا أوغوستا في تونس: صور حقيقية، ابتداءً من 250 دينار، التوفر وعرض السعر للحدائق والتراسات.", eyebrow: "نبتة زينة", h1: "ستريليتزيا أوغوستا: نبتة مميزة لمساحتكم الخارجية", intro: "اكتشفوا ستريليتزيا أوغوستا المتوفرة لدينا مع صور حقيقية. يبدأ السعر من 250 دينار، ويُحتسب التوصيل والتركيب حسب مشروعكم.", gallery: "صور حقيقية لستريليتزيا أوغوستا", bodyH2: "لماذا تختارون ستريليتزيا أوغوستا؟", body: ["تمنح أوراقها الكبيرة الحديقة أو التراس أو مدخل الفيلا حضوراً استوائياً ومنظماً.", "أرسلوا مدينتكم وصورة المكان والكمية المطلوبة لنؤكد التوفر والنقل والتركيب حسب مشروعكم."], price: "ابتداءً من 250 دينار · التوصيل والعمل حسب العرض", cta: "مرحباً Gazon Tunisie، أنا مهتم بستريليتزيا أوغوستا. مدينتي وموقعي: ", faq: [["هل ستريليتزيا أوغوستا متوفرة؟", "نعم، تظهر كمنتج متوفر، وآخر تحديث للمخزون هو 03/12/2026."], ["ما هو السعر؟", "يبدأ السعر من 250 دينار. يعتمد التوصيل والعمل على الموقع والمشروع."]] },
  },
  olivier: {
    fr: { title: "Olivier bonsaï en Tunisie | Pièces disponibles et devis", meta: "Olivier bonsaï en Tunisie : pièces décoratives, photos, numéros d'articles et devis à partir de 4 000 TND.", eyebrow: "Arbre décoratif", h1: "Olivier bonsaï : choisissez votre pièce", intro: "Chaque olivier bonsaï est une pièce unique. Consultez la photo et indiquez son numéro dans votre message WhatsApp pour demander sa disponibilité.", gallery: "Oliviers bonsaï disponibles", bodyH2: "Un olivier bonsaï unique pour votre projet", body: ["La forme du tronc, la ramification et la taille donnent à chaque pièce son caractère. Le prix commence à 4 000 TND.", "La livraison, la manutention et l'installation sont calculées selon votre adresse et les contraintes du chantier."], price: "À partir de 4 000 TND · prix exact sur devis", cta: "Bonjour Gazon Tunisie, je suis intéressé par l'olivier bonsaï la pièce numéro __NUMBER__. Je souhaite connaître sa disponibilité. Ma ville est : ", faq: [["Comment commander une pièce précise ?", "Choisissez le numéro affiché sous la photo puis envoyez le message WhatsApp correspondant. Nous confirmons la disponibilité avant la commande."], ["Le prix est-il fixe ?", "Le prix commence à 4 000 TND. Le prix exact dépend de la pièce, de la livraison et de l'installation."]] },
    en: { title: "Bonsai olive tree in Tunisia | Available pieces and quote", meta: "Bonsai olive trees in Tunisia: decorative pieces, photos, item numbers and quotes from 4,000 TND.", eyebrow: "Decorative tree", h1: "Bonsai olive tree: choose your piece", intro: "Each bonsai olive tree is unique. Check the photo and include its item number in your WhatsApp message to ask about availability.", gallery: "Available bonsai olive trees", bodyH2: "A unique bonsai olive tree for your project", body: ["The trunk shape, branches and size give each piece its own character. Prices start at 4,000 TND.", "Delivery, handling and installation are quoted according to your address and site constraints."], price: "From 4,000 TND · exact price by quote", cta: "Hello Gazon Tunisie, I am interested in bonsai olive tree piece number __NUMBER__. Please confirm its availability. My city is: ", faq: [["How do I order a specific piece?", "Choose the number shown under the photo and send the matching WhatsApp message. We confirm availability before ordering."], ["Is the price fixed?", "Prices start at 4,000 TND. The exact price depends on the piece, delivery and installation."]] },
    ar: { title: "زيتون بونساي في تونس | قطع متوفرة وعرض سعر", meta: "زيتون بونساي في تونس: قطع زينة، صور، أرقام القطع وعروض أسعار ابتداءً من 4000 دينار.", eyebrow: "شجرة زينة", h1: "زيتون بونساي: اختاروا قطعتكم", intro: "كل زيتون بونساي قطعة فريدة. اطلعوا على الصورة وأذكروا رقم القطعة في رسالة واتساب للاستفسار عن التوفر.", gallery: "قطع زيتون بونساي المتوفرة", bodyH2: "زيتون بونساي فريد لمشروعكم", body: ["شكل الجذع والفروع والحجم يمنح كل قطعة طابعها الخاص. يبدأ السعر من 4000 دينار.", "تُحتسب مصاريف التوصيل والمناولة والتركيب حسب العنوان وظروف الورشة."], price: "ابتداءً من 4000 دينار · السعر الدقيق حسب العرض", cta: "مرحباً Gazon Tunisie، أنا مهتم بزيتون بونساي القطعة رقم __NUMBER__. أريد التأكد من توفرها. مدينتي: ", faq: [["كيف أطلب قطعة محددة؟", "اختاروا الرقم الظاهر تحت الصورة وأرسلوا رسالة واتساب المطابقة. نؤكد التوفر قبل الطلب."], ["هل السعر ثابت؟", "يبدأ السعر من 4000 دينار. يعتمد السعر الدقيق على القطعة والتوصيل والتركيب."]] },
  },
};

function dedicatedPlantPage(key, lang) {
  const t = PLANT_PAGE_TEXT[key][lang];
  const isStrelitzia = key === "strelitzia";
  const basePath = isStrelitzia ? "/produits/strelitzia-augusta/" : "/produits/olivier-bonsai/";
  const images = isStrelitzia ? ["/strelitzia-1.jpg", "/strelitzia-3.jpeg"] : ["/olivier-bonsai-01.jpeg", "/olivier-bonsai-02.jpeg", "/olivier-bonsai-03.jpeg", "/olivier-bonsai-04.jpeg", "/olivier-bonsai-05.jpeg", "/olivier-bonsai-06.jpeg", "/olivier-bonsai-07.jpeg", "/olivier-bonsai-08.jpeg", "/olivier-bonsai-09.jpeg", "/olivier-bonsai-10.jpeg", "/olivier-bonsai-11.jpeg", "/olivier-bonsai-12.jpeg", "/olivier-bonsai-13.jpeg", "/olivier-bonsai-14.jpeg"];
  const items = images.map((image, index) => ({ image, alt: `${t.h1} ${index + 1}`, label: isStrelitzia ? `${t.h1} · Photo ${index + 1}` : `${t.h1} · Pièce ${index + 1}`, message: isStrelitzia ? t.cta + `Photo ${index + 1}.` : t.cta.replace("__NUMBER__", String(index + 1)) }));
  const product = isStrelitzia ? { key: "strelitzia-augusta", name: "Strelitzia Augusta", price: 250, currency: "TND", unit: "plant", description: t.meta, image: images[0] } : { key: "olivier-bonsai", name: "Olivier bonsaï", price: 4000, currency: "TND", unit: "plant", description: t.meta, image: images[0] };
  return renderContentPage({
    basePath, lang, title: t.title, metaDescription: t.meta, eyebrow: t.eyebrow, h1: t.h1, intro: t.intro,
    availability: [isStrelitzia ? "strelitzia" : "olivierBonsai"], heroImage: { src: images[0], alt: t.h1 }, product,
    extraScripts: `<script src="/plant-gallery.js?v=${SITE.assetVersion}" defer></script>`,
    breadcrumb: [{ label: HUB_TEXT[lang].label, path: localizedPath("/produits/", lang) }, { label: t.h1, path: localizedPath(basePath, lang) }],
    sections: [
      { type: "gallery", id: "galerie", h2: t.gallery, intro: isStrelitzia ? (lang === "fr" ? "Faites défiler les photos de cette même plante." : lang === "en" ? "Scroll through photos of this same plant." : "تصفحوا صور النبتة نفسها.") : (lang === "fr" ? "Chaque numéro correspond à une pièce à sélectionner." : lang === "en" ? "Each number corresponds to a piece you can select." : "كل رقم يوافق قطعة يمكنكم اختيارها."), items, lang },
      { type: "text", h2: t.bodyH2, paragraphs: [...t.body, t.price] },
      { type: "faq", h2: lang === "fr" ? "Questions fréquentes" : lang === "en" ? "Frequently asked questions" : "أسئلة شائعة", items: t.faq.map(([q, a]) => ({ q, a })) },
      { type: "cta", heading: lang === "fr" ? "Demandez la disponibilité" : lang === "en" ? "Ask about availability" : "اطلبوا معرفة التوفر", text: t.intro, buttonLabel: lang === "fr" ? "Commander sur WhatsApp" : lang === "en" ? "Order on WhatsApp" : "اطلبوا عبر واتساب", whatsappMessage: t.cta },
    ],
  });
}

function lightCategoryPage(key, lang) {
  const t = LIGHT_CATEGORY_TEXT[key][lang];
  const basePath = `/produits/${key}/`;
  const availability = key === "arbres" ? ["strelitzia", "olivierBonsai"] : undefined;
  const products = key === "arbres" ? [
    { key: "strelitzia-augusta", name: "Strelitzia Augusta", price: 250, currency: "TND", unit: "plant", description: t.metaDescription, image: "/strelitzia-augusta.jpeg", path: `${basePath}#strelitzia-augusta` },
    { key: "olivier-bonsai", name: "Olivier bonsaï", price: 4000, currency: "TND", unit: "plant", description: t.metaDescription, image: "/olivier-bonsai.jpeg", path: `${basePath}#olivier-bonsai` },
  ] : undefined;
  return renderContentPage({
    basePath,
    lang,
    title: t.title,
    metaDescription: t.metaDescription,
    eyebrow: t.eyebrow,
    h1: t.h1,
    intro: t.intro,
    availability,
    products,
    heroImage: t.heroImage ? { src: t.heroImage, alt: t.h1 } : undefined,
    breadcrumb: [
      { label: HUB_TEXT[lang].label, path: localizedPath("/produits/", lang) },
      { label: t.label, path: localizedPath(basePath, lang) },
    ],
    sections: [
      ...(t.table ? [{ type: "table", h2: t.table.h2, headers: t.table.headers, rows: t.table.rows }] : []),
      { type: "list", h2: t.listH2, items: t.list },
      {
        type: "cta",
        heading: t.ctaHeading,
        text: t.ctaText,
        buttonLabel: t.ctaButton,
        whatsappMessage: t.ctaMessage,
        secondary: t.ctaSecondaryPath ? { label: t.ctaSecondaryLabel, path: localizedPath(t.ctaSecondaryPath, lang) } : undefined,
      },
    ],
  });
}

function build(registerPage, lang) {
  registerPage(localizedPath("/produits/", lang), hubPage(lang));
  registerPage(localizedPath("/produits/strelitzia-augusta/", lang), dedicatedPlantPage("strelitzia", lang));
  registerPage(localizedPath("/produits/olivier-bonsai/", lang), dedicatedPlantPage("olivier", lang));
  registerPage(localizedPath("/produits/gazon/", lang), categoryPage("gazon", "/produits/gazon/", lang));
  registerPage(localizedPath("/produits/palmiers/", lang), categoryPage("palmiers", "/produits/palmiers/", lang));
  registerPage(localizedPath("/produits/arbres/", lang), lightCategoryPage("arbres", lang));
}

module.exports = { build };
