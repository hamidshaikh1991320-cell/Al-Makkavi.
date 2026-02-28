/* 
  Al-Makkawi Online Academy Script
  Handles Translations, Themes, and Scroll Animations
*/

const translations = {
    en: {
        title: "Al-Makkawi Online Academy | Official",
        brand_name: "Al-Makkawi",
        theme_light: "Light",
        theme_dark: "Dark",
        theme_sapphire: "Sapphire",
        hero_title: "Al-Makkawi Online Academy",
        hero_subtitle: "A premier online educational platform",
        instructor_intro: "Learn directly from Mr. Musaed Al-Makkawi, a Saudi-born native instructor.",
        btn_enroll: "Enroll Today!",
        about_title: "Welcome to Al-Makkawi Academy",
        supervised_by: "Excellence in Education",
        instructor_origin: "Personalized instructions from a native expert.",
        exam_prep: "O-Level preparation, Test exams, and Homework assistance.",
        courses_title: "Our Courses",
        course_gulf: "Study in the Gulf",
        desc_gulf: "Specialized course to understand the educational and cultural environment of Gulf countries.",
        course_quran: "Understand the Qur’an",
        desc_quran: "Understand the Holy Quran with correct pronunciation and deep meaning.",
        course_business: "Business (Corporate Arabic)",
        desc_business: "Learn professional Arabic for successful business in the Middle East.",
        course_conversation: "Conversation",
        desc_conversation: "Speak with fluency and confidence for everyday conversations.",
        course_olevel: "O Level & Homework",
        desc_olevel: "Effective preparation for O Level and special guidance in daily homework.",
        footer_rights: "© 2026 Al-Makkawi Online Academy. All rights reserved.",
        contact_title: "Contact Us",
        email_label: "Email:",
        email_val: "info@almakkawiacademy.com",
        packages_title: "Our Packages",
        pkg_basic_title: "Basic Package",
        pkg_basic_price: "Rs. 10,000",
        pkg_basic_desc: "2 days a week • Basic materials • Email support",
        pkg_pro_title: "Professional Package",
        pkg_pro_price: "Rs. 20,000",
        pkg_pro_desc: "4 days a week • Advanced materials • Priority support",
        pkg_vip_title: "VIP Package",
        pkg_vip_price: "Rs. 30,000",
        pkg_vip_desc: "5 days a week • 1-on-1 sessions • 24/7 support",
        badge_popular: "Most Popular",
        form_title: "Enrollment Form",
        lbl_name: "Name",
        lbl_fname: "Father's Name",
        lbl_dob: "Date of Birth",
        lbl_course: "Select Course",
        btn_submit: "Submit Form"
    },
    ar: {
        title: "أكاديمية المكاوي عبر الإنترنت | الموقع الرسمي",
        brand_name: "المكاوي",
        theme_light: "فاتح",
        theme_dark: "داكن",
        theme_sapphire: "ياقوتي",
        hero_title: "أكاديمية المكاوي عبر الإنترنت",
        hero_subtitle: "منصة تعليمية إلكترونية رائدة",
        instructor_intro: "تعلم مباشرة من الأستاذ مساعد المكاوي، معلم سعودي أصيل.",
        btn_enroll: "سجل اليوم!",
        about_title: "مرحباً بكم في أكاديمية المكاوي",
        supervised_by: "التميز في التعليم",
        instructor_origin: "تعليم شخصي من خبير أصيل",
        exam_prep: "التحضير لمستوى O، الامتحانات التجريبية، والمساعدة في الواجبات المنزلية.",
        courses_title: "دوراتنا",
        course_gulf: "الدراسة في الخليج",
        desc_gulf: "دورة متخصصة لفهم البيئة التعليمية والثقافية لدول الخليج.",
        course_quran: "فهم القرآن",
        desc_quran: "فهم القرآن الكريم بنطق صحيح ومعاني عميقة.",
        course_business: "الأعمال (العربية التجارية)",
        desc_business: "تعلم العربية المهنية لأعمال ناجحة في الشرق الأوسط.",
        course_conversation: "المحادثة",
        desc_conversation: "تحدث بطلاقة وثقة في المحادثات اليومية.",
        course_olevel: "مستوى O والواجبات",
        desc_olevel: "تحضير فعال لمستوى O وتوجيه خاص في الواجبات اليومية.",
        footer_rights: "© 2026 أكاديمية المكاوي عبر الإنترنت. جميع الحقوق محفوظة.",
        contact_title: "اتصل بنا",
        email_label: "البريد الإلكتروني:",
        email_val: "info@almakkawiacademy.com",
        packages_title: "باقات الأسعار",
        pkg_basic_title: "الباقة الأساسية",
        pkg_basic_price: "١٠,٠٠٠ روبية",
        pkg_basic_desc: "يومان / أسبوع • مواد أساسية • دعم بالبريد",
        pkg_pro_title: "الباقة المتقدمة",
        pkg_pro_price: "٢٠,٠٠٠ روبية",
        pkg_pro_desc: "٤ أيام / أسبوع • مواد متقدمة • دعم ذو أولوية",
        pkg_vip_title: "الباقة الخاصة",
        pkg_vip_price: "٣٠,٠٠٠ روبية",
        pkg_vip_desc: "٥ أيام / أسبوع • جلسات فردية • دعم على مدار الساعة",
        badge_popular: "الأكثر شعبية",
        form_title: "نموذج التسجيل",
        lbl_name: "الاسم",
        lbl_fname: "اسم الأب",
        lbl_dob: "تاريخ الميلاد",
        lbl_course: "اختر الدورة",
        btn_submit: "إرسال النموذج"
    },
    ur: {
        title: "المكاوي آن لائن اکیڈمی | سرکاری ویب سائٹ",
        brand_name: "المكاوي",
        theme_light: "ہلکا (Light)",
        theme_dark: "تاریک (Dark)",
        theme_sapphire: "نیلم (Sapphire)",
        hero_title: "المكاوي آن لائن اکیڈمی",
        hero_subtitle: "ایک اعلیٰ آن لائن تعلیمی پلیٹ فارم",
        instructor_intro: "سعودی عرب کے مقامی اور ماہر استاد، محترم مساعد المكاوي سے براہِ راست تعلیم حاصل کریں۔",
        btn_enroll: "آج ہی داخلہ لیں!",
        about_title: "المكاوي اکیڈمی میں خوش آمدید",
        supervised_by: "تعلیم میں فضیلت",
        instructor_origin: "ایک مقامی اور ماہر استاد کی زیرِ نگرانی",
        exam_prep: "او لیول کی تیاری، ٹیسٹ ایگزام اور ہوم ورک کی سہولت۔",
        courses_title: "ہمارے کورسز",
        course_gulf: "خلیج میں تعلیم",
        desc_gulf: "خلیجی ممالک کے تعلیمی اور ثقافتی ماحول کو سمجھنے کے لیے خصوصی کورس۔",
        course_quran: "قرآن فہمی",
        desc_quran: "قرآن کریم کو درست تلفظ اور گہرے معنی کے ساتھ سمجھیں۔",
        course_business: "بزنس (کاروباری عربی)",
        desc_business: "مشرق وسطیٰ میں کامیاب کاروبار کے لیے پیشہ ورانہ عربی زبان سیکھیں۔",
        course_conversation: "گفت و شنید (المحادثة)",
        desc_conversation: "روزمرہ گفتگو کے لیے روانی اور اعتماد کے ساتھ بات کریں۔",
        course_olevel: "او لیول اور ہوم ورک",
        desc_olevel: "او لیول کی مؤثر تیاری اور یومیہ ہوم ورک میں خصوصی رہنمائی۔",
        footer_rights: "© 2026 المكاوي آن لائن اکیڈمی. جملہ حقوق محفوظ ہیں۔",
        contact_title: "ہم سے رابطہ کریں",
        email_label: "ای میل:",
        email_val: "info@almakkawiacademy.com",
        packages_title: "ہمارے پیکجز",
        pkg_basic_title: "بنیادی پیکج",
        pkg_basic_price: "10,000 روپے",
        pkg_basic_desc: "ہفتے میں 2 دن • بنیادی مواد • ای میل سپورٹ",
        pkg_pro_title: "پروفیشنل پیکج",
        pkg_pro_price: "20,000 روپے",
        pkg_pro_desc: "ہفتے میں 4 دن • جدید مواد • فوری سپورٹ",
        pkg_vip_title: "وی آئی پی پیکج",
        pkg_vip_price: "30,000 روپے",
        pkg_vip_desc: "ہفتے میں 5 دن • انفرادی کلاسز • 24/7 سپورٹ",
        badge_popular: "مقبول ترین",
        form_title: "داخلہ فارم",
        lbl_name: "نام (Name)",
        lbl_fname: "والد کا نام (Father's Name)",
        lbl_dob: "تاریخ پیدائش (Date of Birth)",
        lbl_course: "کورس کا انتخاب (Select Course)",
        btn_submit: "فارم جمع کریں"
    }
};

document.addEventListener('DOMContentLoaded', () => {

    // --- Language Switcher ---
    const langSelect = document.getElementById('langSelect');

    // Load saved lang or default to UR
    let currentLang = localStorage.getItem('appLang') || 'ur';
    langSelect.value = currentLang;
    applyLanguage(currentLang);

    langSelect.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        applyLanguage(selectedLang);
        localStorage.setItem('appLang', selectedLang);
    });

    function applyLanguage(lang) {
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr';

        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                // If it's the title element, update document.title
                if (key === 'title') {
                    document.title = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });
    }

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible if you only want it to happen once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const fadeEls = document.querySelectorAll('.fade-in-up, .slide-up');
    fadeEls.forEach(el => animateOnScroll.observe(el));

    // Force hero visible initially
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) heroContent.classList.add('visible');
    }, 100);

    // --- Modal Logic ---
    const modal = document.getElementById('enrollModal');
    const openBtns = document.querySelectorAll('.open-modal');
    const closeBtn = document.querySelector('.close-modal');
    const enrollmentForm = document.getElementById('enrollmentForm');

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Form submission to WhatsApp
    enrollmentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('studentName').value;
        const fname = document.getElementById('fatherName').value;
        const dob = document.getElementById('dob').value;
        const course = document.getElementById('courseSelect').options[document.getElementById('courseSelect').selectedIndex].text;

        // Construct the WhatsApp Message
        const message = `*🌟 New Enrollment Application 🌟*\n\n`
            + `*Student Name:* ${name}\n`
            + `*Father's Name:* ${fname}\n`
            + `*Date of Birth:* ${dob}\n`
            + `*Desired Course:* ${course}\n\n`
            + `Please review my application. Thanks!`;

        // Send to WhatsApp API
        const phone = "923043185485";
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener,noreferrer');

        modal.classList.remove('active');
        enrollmentForm.reset();
    });

});
