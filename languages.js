// Full-time experience in years, rounded to the nearest half. Internships are listed separately.
const FULL_TIME_YEARS = (() => {
  const now = new Date();
  const periods = [[[2025, 6], [2025, 7]], [[2025, 10], [now.getFullYear(), now.getMonth() + 1]]];
  const months = periods.reduce((sum, [from, to]) => sum + (to[0] - from[0]) * 12 + to[1] - from[1] + 1, 0);
  return Math.round(months / 6) / 2;
})();
const FULL_TIME_TR = String(FULL_TIME_YEARS).replace(".", ",");

const languages = {
  tr: {
    seoTitle: "Kaan Altın | Full Stack Geliştirici | Java · Spring Boot · Angular · React",
    nav: {
      menu: "Mobil menü",
      label: "Ana navigasyon",
      about: "Hakkımda",
      career: "Deneyim",
      projects: "Projeler",
      skills: "Yetenekler",
      blog: "Yazılar",
      contact: "İletişim",
      language: "Dil seçenekleri"
    },
    hero: {
      description: "Spring Boot ile REST servisler, Angular ve React ile arayüzler geliştiriyorum. Şu anda Başarı Mobile'da çalışıyorum; öncesinde bankacılık ve savunma sektörlerinde staj yaptım.",
      viewProjects: "Projelerimi gör",
      skip: "Ana içeriğe geç",
      name: "Kaan Altın",
      experience: `Yaklaşık ${FULL_TIME_TR} yıl tam zamanlı + 6 staj`,
      degree: "Bilgisayar Mühendisliği mezunu",
      requestCV: "CV iste",
      companyStrip: "Deneyim kazandığım şirketler",
      scroll: "Aşağı kaydır",
      value: "Java ve Spring Boot ile backend, Angular ve React ile arayüz tarafında geliştirme yapıyorum.",
      availability: "Yeni fırsatlara açık",
      contactMe: "İletişime geç"
    },
    header: {
      darkTheme: "Koyu Temaya Geç",
      lightTheme: "Açık Temaya Geç"
    },
    about: {
      heading: "Backend'den arayüze, uçtan uca özellikler geliştiriyorum.",
      intro1: "Merhaba, ben Kaan. Bilgisayar Mühendisliği mezunuyum. Şu anda <strong>Başarı Mobile</strong>'da yazılım geliştirici olarak çalışıyorum; <strong>Spring Boot</strong> tabanlı servislerde ve arayüz tarafında geliştirme ve hata düzeltme yapıyorum.",
      intro2: "Daha önce FDN Soft'ta backend geliştirici olarak çalıştım; Ziraat Teknoloji, STM, Karel, Mobiliz ve Crypttech'te staj yaptım. <strong>Angular</strong> ve <strong>React</strong> arayüzlerini <strong>Spring Boot</strong> ve Node.js servisleriyle entegre ettim; <strong>JWT</strong> ile kimlik doğrulama ve PostgreSQL üzerinde veri tutarlılığı gibi konularda çalıştım. FinTech, savunma ve IoT projelerinde yer aldım.",
      intro3: "Ekip içinde çalışmayı, kodu okunur tutmayı ve yeni konuları projede uygulayarak öğrenmeyi seviyorum.",
      quote: "Okunabilir kod, tutarlı veri, kullanışlı arayüz.",
      approach: {
        title: "Geliştirme Yaklaşımım",
        description: "Okunabilir kod yazmaya, katmanlı yapıya ve servislerle arayüz arasındaki temiz iletişime dikkat ederim."
      },
      goal: {
        title: "Odaklandığım Alanlar",
        description: "Backend ve frontend tarafında uçtan uca özellik geliştirmede kendimi derinleştirmek."
      },
      title: "Hakkımda"
    },
    proof: {
      experience: "Yıl tam zamanlı (yaklaşık)",
      experienceValue: FULL_TIME_TR,
      internships: "Staj",
      companies: "Şirket",
      sectors: "Sektör",
      projects: "Proje"
    },
    career: {
      heading: "6 stajdan tam zamanlı role",
      summary: { duration: `~${FULL_TIME_TR} yıl`, experience: "tam zamanlı", internships: "staj", companies: "şirket", sectors: "sektör", iot: "IoT" },
      sector: { fintech: "FinTech", backend: "Backend", defense: "Savunma", embedded: "IoT / Gömülü", mobile: "Mobil", ai: "Yapay Zeka" },
      impact: {
        gateway: "Spring Boot ile mikroservis geliştirme",
        security: "JWT tabanlı kimlik doğrulama",
        production: "Arayüz geliştirme ve hata düzeltme"
      },
      details: "Detaylar",
      less: "Daralt",
      fullTime: "Tam zamanlı",
      internship: "Staj",
      roles: "Kariyer rolleri",
      istanbul: "İstanbul",
      ankara: "Ankara",
      expand: "Açıklamayı genişlet",
      collapse: "Açıklamayı daralt",
      microservices: "Mikroservisler",
      embedded: "Gömülü Sistemler",
      ml: "Makine Öğrenmesi",
      serial: "Seri Haberleşme",
      sensor: "Sensör Entegrasyonu",
      subtitle: "Staj ve tam zamanlı deneyimle 7 farklı şirkette kazandığım profesyonel tecrübelerim",
      basari: {
        shortPosition: "Backend Geliştirici",
        date: "Eki 2025 — Devam",
        position: "Yazılım Geliştirme Uzman Yardımcısı — Backend Geliştirici",
        company: "Başarı Mobile",
        description: "Mikroservis mimarisindeki Spring Boot servislerinde ve arayüz tarafında geliştirme, hata düzeltme ve iyileştirme çalışmaları yapıyorum."
      },
      current: "Güncel",
      fdn: {
        impact1: "Spring Boot mikroservisinde yetkilendirme ve güvenli servis iletişimi",
        impact2: "Okunabilirlik ve sürdürülebilirlik için Java kodunun düzenlenmesi",
        date: "Haz 2025 — Tem 2025",
        position: "Java Backend Geliştirici",
        company: "FDN Soft",
        description: "Yetkilendirme yapıları ve güvenli servis iletişimi içeren 1 adet Spring Boot mikroservisinde backend geliştirme süreçlerine katkı sağladım. Mevcut Java kodlarının düzenlenmesi, okunabilirliğinin artırılması ve sürdürülebilirliğinin iyileştirilmesi üzerine çalıştım."
      },
      ziraat1: {
        impact1: "Yönetim ve analiz modüllerinde Angular ve Spring Boot REST entegrasyonu",
        impact2: "JWT, Stripe ve PDF fatura içeren satın alma akışı",
        impact3: "30 seviyeli Flutter uygulaması ve 10 kullanıcıyla test",
        date: "Oca 2025 — Haz 2025",
        position: "Full Stack Geliştirici Stajyeri",
        company: "Ziraat Teknoloji",
        description: "Yönetim ve analiz modülleri için Angular tabanlı arayüzleri Spring Boot REST servisleri ile entegre ettim. JWT kimlik doğrulama, Stripe ödeme altyapısı ve PDF fatura üretimi içeren satın alma akışını geliştirerek FinTech senaryolarında işlemsel güvenilirliği artırdım. Firebase altyapısı kullanarak 30 seviyeden oluşan Flutter tabanlı bir mobil uygulama geliştirdim ve 10 kullanıcı ile test süreçlerini yürüttüm."
      },
      ziraat2: {
        impact1: "Rol bazlı yetkilendirme içeren dijital bankacılık arayüzleri",
        impact2: "Simüle bankacılık işlemlerinde PostgreSQL ile veri tutarlılığı ve doğrulama",
        date: "Tem 2024 — Ağu 2024",
        position: "Full Stack Geliştirici Stajyeri",
        company: "Ziraat Teknoloji",
        description: "Angular ve Node.js/Express.js kullanarak rol bazlı yetkilendirme içeren dijital bankacılık arayüzleri geliştirdim. Simüle edilmiş bankacılık işlemlerinde PostgreSQL üzerinde veri tutarlılığı ve doğrulama süreçlerini sağladım."
      },
      stm: {
        impact1: "TM4C1294XL üzerinde sensörle çalışan C/C++ gömülü yazılımı",
        impact2: "Zamanlayıcı, kesme ve GPIO ile gerçek zamanlı çalışma",
        impact3: "Mikrodenetleyici çevre birimleriyle birim seviyesinde doğrulama",
        date: "Oca 2024 — Şub 2024",
        position: "Gömülü Yazılım Stajyeri",
        company: "STM",
        description: "TM4C1294XL mikrodenetleyici üzerinde, 1 adet donanım sensörü ile çalışan C/C++ tabanlı gömülü yazılımlar geliştirdim; zamanlayıcılar, kesmeler ve GPIO kullanarak gerçek zamanlı kısıtlar altında çalıştım. Düşük seviyeli mikrodenetleyici çevre birimlerini kullanarak birim seviyesinde doğrulama ve testler gerçekleştirdim."
      },
      mobiliz: {
        impact1: "3 dahili iOS uygulamasında konum bazlı özellikler",
        impact2: "Swift ile Firebase Authentication, Firestore ve Google Maps API kullanımı",
        date: "Haz 2023 — Tem 2023",
        position: "iOS Geliştirici Stajyeri",
        company: "Mobiliz",
        description: "Swift, Firebase Authentication, Firestore ve Google Maps API kullanarak 3 adet dahili iOS uygulaması için konum bazlı özellikler geliştirdim."
      },
      crypttech: {
        impact1: "Tahminleme ve karşılaştırma için makine öğrenmesi modelleri",
        impact2: "Python ve Scikit-learn ile veri işleme akışları",
        date: "Oca 2023 — Şub 2023",
        position: "Makine Öğrenmesi & Yapay Zeka Stajyeri",
        company: "Crypttech",
        description: "Python ve Scikit-learn kullanarak tahminleme ve karşılaştırma amaçlı makine öğrenmesi modelleri ve veri işleme akışları tasarladım."
      },
      karel: {
        impact1: "STM32 tabanlı sistemlere 2 çevresel sensör entegrasyonu",
        impact2: "Veri toplama ve seri haberleşme için gömülü yazılım",
        date: "Haz 2022 — Ağu 2022",
        position: "Gömülü Yazılım Stajyeri",
        company: "Karel",
        description: "STM32 tabanlı sistemlerde 2 adet çevresel sensör entegre ederek veri toplama ve seri haberleşme özelliklerine sahip gömülü yazılımlar geliştirdim."
      },
      fullCV: "Tam CV için",
      title: "Deneyim"
    },
    projects: {
      heading: "Gerçek problemleri çözen projeler",
      subtitle: "Son zamanlarda üzerinde çalıştığım öne çıkan projeler",
      previous: "Önceki proje",
      next: "Sonraki proje",
      choose: "Proje seç",
      drag: "Çevirmek için sürükleyin",
      featured: "Öne Çıkan",
      n11: {
        title: "N11Lite Marketplace",
        description: "Spring Boot 3 ve React ile geliştirilmiş uçtan uca pazar yeri: JWT + e-posta doğrulamalı giriş, sepet, kupon, iyzico sandbox ödeme ve admin sipariş yönetimi.",
        feature1: "iyzico ile ödeme akışı",
        feature2: "Flyway, Swagger, GitHub Actions CI",
        feature3: "Katmanlı mimari, DTO ve mapper yapısı"
      },
      code: "Kodu GitHub’da gör",
      webApp: "Web Uygulaması",
      hotel: {
        title: "Hotel Reservation System",
        description: "Spring Boot ve Angular ile geliştirilmiş, 4 adet REST API, JWT kimlik doğrulama ve rol bazlı yetkilendirme içeren full-stack otel rezervasyon uygulaması.",
        feature1: "Gerçek zamanlı rezervasyon",
        feature2: "Güvenli ödeme sistemi",
        feature3: "Rol bazlı yetkilendirme",
        backendCode: "Backend kodu",
        frontendCode: "Frontend kodu"
      },
      banking: {
        title: "Banking Web App",
        description: "React ve Express.js ile geliştirilmiş, JWT kimlik doğrulama ve PostgreSQL üzerinde işlemsel veri kaydı içeren bankacılık uygulaması.",
        feature1: "JWT kimlik doğrulama",
        feature2: "İşlemsel veri tutarlılığı"
      },
      backend: "Backend",
      mobile: "Mobil",
      puzzle: {
        title: "Puzzle Master",
        description: "Firebase destekli, power-up özellikli eğlenceli mobil puzzle oyunu. Kullanıcı skorları ve sosyal özellikler.",
        feature1: "Cross-platform",
        feature2: "Gerçek zamanlı skor"
      },
      liveDemo: "Canlı Demo",
      dataScience: "Veri Bilimi",
      aiDisease: {
        title: "Yapay Zeka Tabanlı Hastalık Risk Tahmini",
        description: "Yaklaşık 200.000 örnekten oluşan veri seti üzerinde Python ve Scikit-learn kullanılarak risk tahmini yapan modeller geliştirildi ve Streamlit ile görselleştirildi.",
        feature1: "~200K örnek veri seti",
        feature2: "Risk tahmini modelleri"
      },
      moreProjects: "Tüm projeler GitHub'da",
      title: "Projeler"
    },
    skills: {
      heading: "Çalıştığım teknolojiler",
      architecture: "Sistem mimarisi",
      lanes: {
        client: "İstemci",
        edge: "Ağ geçidi",
        services: "Servisler",
        data: "Veri ve altyapı",
        other: "Diğer"
      },
      platform: "Platform",
      queue: "Kuyruk",
      subtitle: "Günlük işimde ağırlıklı olarak Java ve Spring Boot; diğerlerini projelerimde ve stajlarımda kullandım.",
      descriptions: {
        backend: "Güvenli REST servisleri",
        infra: "Veri, mesajlaşma ve geliştirme araçları",
        other: "Web, mobil ve makine öğrenmesi"
      },
      groups: {
        backend: "Backend Core",
        infra: "Data & Infrastructure",
        other: "Frontend & Diğer"
      },
      title: "Yetenekler"
    },
    blog: {
      heading: "Öğrendiklerimi paylaşıyorum",
      summary: {
        medium: "Medium’da",
        articles: "makale",
        views: "görüntüleme",
        reads: "okuma"
      },
      subtitle: "Teknik konularda yazdığım makaleler ve deneyimlerim",
      mostRead: "En çok okunan",
      popular: "Popüler",
      readArticle: "Makaleyi oku",
      articles: {
        article1: {
          reads: "250+ okunma",
          excerpt: "React projelerinde doğru klasör yapısının önemi ve best practice'ler hakkında detaylı açıklamalar."
        },
        article2: {
          reads: "60+ okunma",
          excerpt: "Git ve GitHub'ın yazılım dünyasındaki önemi, version control sistemleri ve ekip çalışmasında nasıl kullanıldığına dair kapsamlı bir rehber."
        },
        article3: {
          reads: "25+ okunma",
          excerpt: "Multi-Page Application ve Single-Page Application arasındaki farklar, avantajlar ve hangi durumda hangisinin tercih edilmesi gerektiği."
        }
      },
      webDevelopment: "Web Geliştirme",
      stats: {
        views: "Toplam Görüntüleme",
        reads: "Toplam Okuma",
        articles: "Yayınlanan Makale"
      },
      allArticles: "Tüm yazıları Medium’da gör",
      title: "Yazılar"
    },
    contact: {
      cvMessage: "Merhaba Kaan, CV'nizi paylaşabilir misiniz?\n\nŞirket: \nPozisyon: ",
      topic: { cv: "CV talebi", project: "Yeni proje", collab: "İş birliği", chat: "Teknoloji sohbeti" },
      copied: "Kopyalandı",
      copyError: "E-posta adresi kopyalanamadı.",
      form: {
        composer: "Yeni mesaj",
        recipient: "Kime",
        sending: "Gönderiliyor...",
        success: "✅ Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağım.",
        error: "❌ Bir hata oluştu. Lütfen biraz sonra tekrar deneyin veya LinkedIn üzerinden ulaşın.",
        name: "İsim",
        namePlaceholder: "Adınız",
        email: "E-posta",
        emailPlaceholder: "email@example.com",
        subject: "Konu",
        subjectPlaceholder: "Mesajınızın konusu",
        message: "Mesaj",
        messagePlaceholder: "Mesajınızı buraya yazın...",
        submit: "Mesaj Gönder"
      },
      heading: "Birlikte çalışalım",
      description: "Yeni projeler, iş birlikleri veya teknoloji hakkında sohbet etmek istiyorsanız, benimle iletişime geçmekten çekinmeyin.",
      copy: "E-posta adresini kopyala",
      responseNote: "Genellikle 24 saat içinde yanıt veririm.",
      title: "İletişim",
      formLabel: "İletişim formu",
      nameHelp: "Tam adınızı giriniz",
      emailHelp: "Geçerli bir e-posta adresi giriniz",
      subjectHelp: "Mesajınızın konusunu kısaca belirtiniz",
      messageHelp: "Detaylı mesajınızı buraya yazabilirsiniz",
      locationWithTimezone: "Ankara, Türkiye (GMT+3)",
      values: {
        location: "Ankara, Türkiye"
      },
      methods: {
        email: "E-posta"
      }
    }
  },
  en: {
    seoTitle: "Kaan Altın | Full Stack Developer | Java · Spring Boot · Angular · React",
    nav: {
      menu: "Mobile menu",
      label: "Main navigation",
      about: "About",
      career: "Experience",
      projects: "Projects",
      skills: "Skills",
      blog: "Articles",
      contact: "Contact",
      language: "Language options"
    },
    hero: {
      description: "I build REST services with Spring Boot and interfaces with Angular and React. I currently work at Başarı Mobile, after internships in banking and defense.",
      viewProjects: "View My Projects",
      skip: "Skip to main content",
      name: "Kaan Altın",
      experience: `About ${FULL_TIME_YEARS} years full-time + 6 internships`,
      degree: "Computer Engineering graduate",
      requestCV: "Request CV",
      companyStrip: "Companies I've worked with",
      scroll: "Scroll down",
      value: "I work on the backend with Java and Spring Boot, and on the frontend with Angular and React.",
      availability: "Open to new opportunities",
      contactMe: "Get in touch"
    },
    header: {
      darkTheme: "Dark Mode",
      lightTheme: "Light Mode"
    },
    about: {
      heading: "I build features end to end, from backend to UI.",
      intro1: "Hello, I'm Kaan. I'm a Computer Engineering graduate. I currently work as a software developer at <strong>Başarı Mobile</strong>, doing development and bug fixes on <strong>Spring Boot</strong> services and on the UI side.",
      intro2: "Before that I worked as a backend developer at FDN Soft and interned at Ziraat Teknoloji, STM, Karel, Mobiliz and Crypttech. I've integrated <strong>Angular</strong> and <strong>React</strong> interfaces with <strong>Spring Boot</strong> and Node.js services, and worked on topics like <strong>JWT</strong> authentication and data consistency on PostgreSQL. I've been part of FinTech, defense and IoT projects.",
      intro3: "I enjoy working in a team, keeping code readable and learning new topics by applying them in projects.",
      quote: "Readable code, consistent data, usable interfaces.",
      approach: {
        title: "My Development Approach",
        description: "I focus on readable code, a layered structure and clean communication between services and the UI."
      },
      goal: {
        title: "What I'm Focusing On",
        description: "Getting deeper at building features end to end, across backend and frontend."
      },
      title: "About"
    },
    proof: {
      experience: "Years full-time (approx.)",
      experienceValue: String(FULL_TIME_YEARS),
      internships: "Internships",
      companies: "Companies",
      sectors: "Sectors",
      projects: "Projects"
    },
    career: {
      heading: "From 6 internships to a full-time role",
      summary: { duration: `~${FULL_TIME_YEARS} years`, experience: "full-time", internships: "internships", companies: "companies", sectors: "sectors", iot: "IoT" },
      sector: { fintech: "FinTech", backend: "Backend", defense: "Defense", embedded: "IoT / Embedded", mobile: "Mobile", ai: "Artificial Intelligence" },
      impact: {
        gateway: "Microservice development with Spring Boot",
        security: "JWT-based authentication",
        production: "UI development and bug fixes"
      },
      details: "Details",
      less: "Show less",
      fullTime: "Full-time",
      internship: "Internship",
      roles: "Career roles",
      istanbul: "Istanbul",
      ankara: "Ankara",
      expand: "Expand description",
      collapse: "Collapse description",
      microservices: "Microservices",
      embedded: "Embedded Systems",
      ml: "Machine Learning",
      serial: "Serial Communication",
      sensor: "Sensor Integration",
      subtitle: "Professional experience gained at 7 different companies through internships and full-time roles",
      basari: {
        shortPosition: "Backend Developer",
        date: "Oct 2025 — Present",
        position: "Software Development Specialist Assistant — Backend Developer",
        company: "Başarı Mobile",
        description: "I work on development, bug fixes and improvements in Spring Boot services within a microservice architecture, as well as on the UI side."
      },
      current: "Current",
      fdn: {
        impact1: "Authorization and secure service communication in a Spring Boot microservice",
        impact2: "Java refactoring for readability and maintainability",
        date: "Jun 2025 — Jul 2025",
        position: "Java Backend Developer",
        company: "FDN Soft",
        description: "I contributed to backend development on one Spring Boot microservice with authorization and secure service communication. I worked on refactoring existing Java code to improve readability and maintainability."
      },
      ziraat1: {
        impact1: "Angular and Spring Boot REST integration for management and analytics",
        impact2: "Purchase flow with JWT, Stripe, and PDF invoices",
        impact3: "30-level Flutter app tested with 10 users",
        date: "Jan 2025 — Jun 2025",
        position: "Full Stack Developer Intern",
        company: "Ziraat Teknoloji",
        description: "I integrated Angular-based UIs with Spring Boot REST services for management and analytics modules. I developed a purchase flow with JWT authentication, Stripe payment and PDF invoice generation to improve transactional reliability in FinTech scenarios. I built a 30-level Flutter mobile app using Firebase and ran testing with 10 users."
      },
      ziraat2: {
        impact1: "Digital banking interfaces with role-based authorization",
        impact2: "PostgreSQL data consistency and validation for simulated banking transactions",
        date: "Jul 2024 — Aug 2024",
        position: "Full Stack Developer Intern",
        company: "Ziraat Teknoloji",
        description: "I developed digital banking interfaces with role-based authorization using Angular and Node.js/Express.js. I ensured data consistency and validation on PostgreSQL for simulated banking operations."
      },
      stm: {
        impact1: "Sensor-based C/C++ embedded software on the TM4C1294XL",
        impact2: "Real-time work with timers, interrupts, and GPIO",
        impact3: "Unit-level verification with microcontroller peripherals",
        date: "Jan 2024 — Feb 2024",
        position: "Embedded Software Intern",
        company: "STM",
        description: "I developed C/C++ embedded software with one hardware sensor on the TM4C1294XL microcontroller; I worked under real-time constraints using timers, interrupts and GPIO. I performed unit-level verification and testing using low-level microcontroller peripherals."
      },
      mobiliz: {
        impact1: "Location-based features for 3 internal iOS apps",
        impact2: "Swift development using Firebase Authentication, Firestore, and Google Maps API",
        date: "Jun 2023 — Jul 2023",
        position: "iOS Developer Intern",
        company: "Mobiliz",
        description: "I developed location-based features for 3 internal iOS applications using Swift, Firebase Authentication, Firestore and Google Maps API."
      },
      crypttech: {
        impact1: "Machine learning models for prediction and comparison",
        impact2: "Data processing workflows with Python and Scikit-learn",
        date: "Jan 2023 — Feb 2023",
        position: "Machine Learning & AI Intern",
        company: "Crypttech",
        description: "I designed prediction and comparison-oriented machine learning models and data processing pipelines using Python and Scikit-learn."
      },
      karel: {
        impact1: "Integration of 2 environmental sensors into STM32-based systems",
        impact2: "Embedded software for data collection and serial communication",
        date: "Jun 2022 — Aug 2022",
        position: "Embedded Software Intern",
        company: "Karel",
        description: "I developed embedded software with data collection and serial communication by integrating 2 environmental sensors in STM32-based systems."
      },
      fullCV: "For the full résumé",
      title: "Experience"
    },
    projects: {
      heading: "Projects that solve real problems",
      subtitle: "Featured projects I've been working on recently",
      previous: "Previous project",
      next: "Next project",
      choose: "Choose a project",
      drag: "Drag to rotate",
      featured: "Featured",
      n11: {
        title: "N11Lite Marketplace",
        description: "End-to-end marketplace built with Spring Boot 3 and React: JWT login with email verification, cart, coupons, iyzico sandbox payments and admin order management.",
        feature1: "iyzico payment flow",
        feature2: "Flyway, Swagger, GitHub Actions CI",
        feature3: "Layered architecture with DTOs and mappers"
      },
      code: "View code on GitHub",
      webApp: "Web App",
      hotel: {
        title: "Hotel Reservation System",
        description: "Full-stack hotel reservation application with 4 REST APIs, JWT authentication and role-based authorization, built with Spring Boot and Angular.",
        feature1: "Real-time reservation",
        feature2: "Secure payment system",
        feature3: "Role-based authorization",
        backendCode: "Backend code",
        frontendCode: "Frontend code"
      },
      banking: {
        title: "Banking Web App",
        description: "Banking application built with React and Express.js, with JWT authentication and transactional records on PostgreSQL.",
        feature1: "JWT authentication",
        feature2: "Transactional data consistency"
      },
      backend: "Backend",
      mobile: "Mobile",
      puzzle: {
        title: "Puzzle Master",
        description: "Fun mobile puzzle game with Firebase support and power-up features. User scores and social features.",
        feature1: "Cross-platform",
        feature2: "Real-time scoring"
      },
      liveDemo: "Live Demo",
      dataScience: "Data Science",
      aiDisease: {
        title: "AI-Based Disease Risk Prediction",
        description: "Risk prediction models developed on a dataset of ~200,000 samples using Python and Scikit-learn, visualised with Streamlit.",
        feature1: "~200K sample dataset",
        feature2: "Risk prediction models"
      },
      moreProjects: "All projects on GitHub",
      title: "Projects"
    },
    skills: {
      heading: "Technologies I work with",
      architecture: "System architecture",
      lanes: {
        client: "Client",
        edge: "Gateway",
        services: "Services",
        data: "Data and infrastructure",
        other: "Other"
      },
      platform: "Platform",
      queue: "Queue",
      subtitle: "Mainly Java and Spring Boot in my day-to-day work; the rest through projects and internships.",
      descriptions: {
        backend: "Secure REST services",
        infra: "Data, messaging, and development tools",
        other: "Web, mobile, and machine learning"
      },
      groups: {
        backend: "Backend Core",
        infra: "Data & Infrastructure",
        other: "Frontend & Other"
      },
      title: "Skills"
    },
    blog: {
      heading: "Sharing what I learn",
      summary: {
        medium: "On Medium",
        articles: "articles",
        views: "views",
        reads: "reads"
      },
      subtitle: "Articles and experiences I wrote on technical topics",
      mostRead: "Most read",
      popular: "Popular",
      readArticle: "Read the article",
      articles: {
        article1: {
          reads: "250+ reads",
          excerpt: "Why a clear folder structure matters in React projects, with detailed explanations and best practices."
        },
        article2: {
          reads: "60+ reads",
          excerpt: "A comprehensive guide to Git and GitHub, version control, and their role in collaborative software development."
        },
        article3: {
          reads: "25+ reads",
          excerpt: "The differences between Multi-Page and Single-Page Applications, their advantages, and when to choose each approach."
        }
      },
      webDevelopment: "Web Development",
      stats: {
        views: "Total Views",
        reads: "Total Reads",
        articles: "Published Articles"
      },
      allArticles: "View all articles on Medium",
      title: "Articles"
    },
    contact: {
      cvMessage: "Hi Kaan, could you share your CV?\n\nCompany: \nPosition: ",
      topic: { cv: "CV request", project: "New project", collab: "Collaboration", chat: "Tech chat" },
      copied: "Copied",
      copyError: "The email address could not be copied.",
      form: {
        composer: "New message",
        recipient: "To",
        sending: "Sending...",
        success: "✅ Your message has been sent successfully! I will get back to you as soon as possible.",
        error: "❌ An error occurred. Please try again later or reach out on LinkedIn.",
        name: "Name",
        namePlaceholder: "Your Name",
        email: "Email",
        emailPlaceholder: "email@example.com",
        subject: "Subject",
        subjectPlaceholder: "Subject of your message",
        message: "Message",
        messagePlaceholder: "Write your message here...",
        submit: "Send Message"
      },
      heading: "Let's work together",
      description: "If you want to chat about new projects, collaborations or technology, don't hesitate to contact me.",
      copy: "Copy email address",
      responseNote: "I usually respond within 24 hours.",
      title: "Contact",
      formLabel: "Contact form",
      nameHelp: "Enter your full name",
      emailHelp: "Enter a valid email address",
      subjectHelp: "Briefly describe the subject of your message",
      messageHelp: "Write your full message here",
      locationWithTimezone: "Ankara, Turkey (GMT+3)",
      values: {
        location: "Ankara, Turkey"
      },
      methods: {
        email: "Email"
      }
    }
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = languages;
}
