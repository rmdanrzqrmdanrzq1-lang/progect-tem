// =========================================
// TRANSLATIONS — كل النصوص بالعربي والانجليزي
// =========================================
const translations = {
    en: {
        services_small_title: "Our Services",
        services_main_title: "Comprehensive Digital Solutions",
        services_desc: "From concept to execution, we offer a full spectrum of digital services to transform your vision into reality.",

        card1_title: "Front-End Development",
        card1_desc: "Crafting responsive, performant user interfaces with modern frameworks and best practices.",

        card2_title: "Back-End Development",
        card2_desc: "Building robust server architectures, APIs, and databases that scale with your business.",

        card3_title: "UI/UX Design",
        card3_desc: "Designing intuitive, beautiful experiences that users love and remember.",

        card4_title: "Digital Marketing",
        card4_desc: "Strategic campaigns that amplify your brand and drive measurable growth.",

        card5_title: "Graphic Design",
        card5_desc: "Creating stunning visuals that communicate your brand's unique story.",

        card6_title: "Content Creation",
        card6_desc: "Producing high-quality written, video, and multimedia content that converts."
    },

    ar: {
        services_small_title: "خدماتنا",
        services_main_title: "حلول رقمية شاملة",
        services_desc: "من الفكرة إلى التنفيذ، نقدم مجموعة واسعة من الخدمات الرقمية لتحويل رؤيتك إلى واقع.",

        card1_title: "تطوير الواجهة الأمامية",
        card1_desc: "إنشاء واجهات مستخدم متجاوبة وسريعة باستخدام أحدث التقنيات.",

        card2_title: "تطوير الواجهة الخلفية",
        card2_desc: "بناء خوادم قوية وواجهات API وقواعد بيانات قابلة للتوسع.",

        card3_title: "تصميم UI/UX",
        card3_desc: "تصميم تجارب جميلة وسهلة الاستخدام يحبها المستخدمون.",

        card4_title: "التسويق الرقمي",
        card4_desc: "حملات استراتيجية تساعد على نمو علامتك التجارية وتحقيق نتائج ملموسة.",

        card5_title: "التصميم الجرافيكي",
        card5_desc: "إنشاء تصاميم مميزة تعبر عن هوية علامتك بكل احترافية.",

        card6_title: "صناعة المحتوى",
        card6_desc: "إنتاج محتوى مكتوب ومرئي عالي الجودة يساعدك على جذب العملاء."
    }
};

// =========================================
// LANGUAGE TOGGLE FUNCTION
// =========================================
let currentLang = "en";

function toggleLanguage() {
    // قلب اللغة
    currentLang = currentLang === "en" ? "ar" : "en";

    // تحديث جميع العناصر اللي فيها data-lang
    document.querySelectorAll("[data-lang]").forEach(el => {
        const key = el.getAttribute("data-lang");
        el.textContent = translations[currentLang][key];
    });

    // تغيير اتجاه الصفحة
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
}
