
export interface Project {
    id: number;
    title: string;
    description: string;
    tech: string[];
    image: string;
    link?: string;
    repo?: string;
}

const projectsEn: Project[] = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "Full-featured online store with payment integration, inventory management, and analytics dashboard.",
        tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "AWS"],
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 2,
        title: "Project Management System",
        description: "Collaborative tool for teams with real-time updates, task tracking, and reporting features.",
        tech: ["React", "NestJS", "MongoDB", "Socket.io", "Docker"],
        image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 3,
        title: "Healthcare Portal",
        description: "Patient management system with appointment scheduling and medical records management.",
        tech: ["Laravel", "MySQL", "Redis", "AWS S3", "REST API"],
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 4,
        title: "Real-time Analytics Dashboard",
        description: "Data visualization platform processing millions of events with live streaming updates.",
        tech: ["React", "Django", "PostgreSQL", "WebSocket", "Chart.js"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 5,
        title: "Social Media App",
        description: "Social media application with chat features, real-time feed, and notifications.",
        tech: ["Vue.js", "Firebase", "Tailwind CSS", "Vuex"],
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 6,
        title: "Learning Management System",
        description: "E-learning platform for online courses with interactive quizzes and certificates.",
        tech: ["MERN Stack", "Express", "React", "Node.js", "MongoDB"],
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 7,
        title: "Travel Booking Site",
        description: "Vacation ticket booking website with airline and hotel API integration.",
        tech: ["Svelte", "SvelteKit", "Supabase", "Tailwind"],
        image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 8,
        title: "Finance Tracker",
        description: "Personal finance tracker application with expense and income charts.",
        tech: ["Angular", "RxJS", "TypeScript", "Bootstrap", "Firebase"],
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 9,
        title: "Real Estate Listing",
        description: "Property portal with interactive maps and 360-degree virtual tours.",
        tech: ["Next.js", "Mapbox", "Prisma", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 10,
        title: "Job Board Platform",
        description: "Job search platform with advanced filtering features and email alerts.",
        tech: ["Ruby on Rails", "PostgreSQL", "Redis", "Sidekiq"],
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 11,
        title: "Restaurant POS",
        description: "Point of Sale system for restaurants with table management and kitchen orders.",
        tech: ["Electron", "React", "SQLite", "Node.js"],
        image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 12,
        title: "Fitness Tracker App",
        description: "Sports activity tracker application with smartwatch integration.",
        tech: ["React Native", "Expo", "GraphQL", "Apollo"],
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 13,
        title: "Event Management",
        description: "Event management system from registration to participant check-in.",
        tech: ["PHP", "Laravel", "MySQL", "Livewire", "Alpine.js"],
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 14,
        title: "Video Streaming Service",
        description: "Video streaming platform with adaptive bitrate and DRM support.",
        tech: ["Go", "Gin", "React", "HLS.js", "AWS MediaConvert"],
        image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 15,
        title: "Collaborative Whiteboard",
        description: "Real-time digital whiteboard for team brainstorming.",
        tech: ["Fabric.js", "Socket.io", "Node.js", "Redis"],
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 16,
        title: "Inventory Management",
        description: "Warehouse system with barcode scanner and automatic stock prediction.",
        tech: ["Java", "Spring Boot", "React", "Hibernate"],
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 17,
        title: "HRIS System",
        description: "HR information system for employee management, payroll, and attendance.",
        tech: ["ASP.NET Core", "SQL Server", "Angular", "Azure"],
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 18,
        title: "Crypto Exchange",
        description: "Crypto asset exchange platform with real-time trading charts.",
        tech: ["Rust", "WebAssembly", "React", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 19,
        title: "Smart Home Dashboard",
        description: "Centralized smart home IoT device control dashboard.",
        tech: ["Vue.js", "MQTT", "Node-RED", "InfluxDB"],
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 20,
        title: "Recipe Sharing App",
        description: "Cooking recipe sharing application with meal planner features.",
        tech: ["Flutter", "Dart", "Firebase", "Cloud Functions"],
        image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 21,
        title: "Car Rental System",
        description: "Car rental system with booking calendar and payment gateway.",
        tech: ["Laravel", "Vue.js", "Stripe", "MySQL"],
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 22,
        title: "Weather Forecast",
        description: "Weather application with 7-day forecast prediction and early warnings.",
        tech: ["React", "OpenWeatherMap API", "PWA", "Tailwind"],
        image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 23,
        title: "Code Snippet Manager",
        description: "Code snippet storage application with highlighting and tagging.",
        tech: ["Electron", "React", "Monaco Editor", "LocalForage"],
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 24,
        title: "Podcast Player",
        description: "Web player for podcasts with playlists and offline mode.",
        tech: ["Gatsby", "React", "Contentful", "Netlify"],
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 25,
        title: "CRM Dashboard",
        description: "Customer Relationship Management with visual sales pipeline.",
        tech: ["Salesforce API", "React", "D3.js", "Node.js"],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 26,
        title: "Music Streaming App",
        description: "Music streaming application with AI recommendations.",
        tech: ["Python", "Flask", "React", "TensorFlow"],
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 27,
        title: "Online Exam System",
        description: "Online exam platform with AI webcam-based proctoring.",
        tech: ["Django", "OpenCV", "Vue.js", "WebRTC"],
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 28,
        title: "Task Timer",
        description: "Time management application using the Pomodoro technique.",
        tech: ["Svelte", "Tailwind", "LocalStorage", "PWA"],
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 29,
        title: "Bug Tracker",
        description: "Simple bug tracking system for small developer teams.",
        tech: ["Nuxt.js", "Supabase", "TailwindCSS"],
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 30,
        title: "Chat Application",
        description: "End-to-end encrypted chatting application.",
        tech: ["Signal Protocol", "React", "Node.js", "WebSockets"],
        image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80",
        link: "#",
        repo: "#"
    }
];

const projectsId: Project[] = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "Toko online lengkap dengan integrasi pembayaran, manajemen inventori, dan dashboard analitik.",
        tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "AWS"],
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 2,
        title: "Sistem Manajemen Proyek",
        description: "Tool kolaborasi tim dengan update real-time, tracking tugas, dan fitur pelaporan.",
        tech: ["React", "NestJS", "MongoDB", "Socket.io", "Docker"],
        image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 3,
        title: "Portal Kesehatan",
        description: "Sistem manajemen pasien dengan penjadwalan appointment dan pengelolaan rekam medis.",
        tech: ["Laravel", "MySQL", "Redis", "AWS S3", "REST API"],
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 4,
        title: "Dashboard Analytics",
        description: "Platform visualisasi data yang memproses jutaan event dengan streaming update langsung.",
        tech: ["React", "Django", "PostgreSQL", "WebSocket", "Chart.js"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 5,
        title: "Social Media App",
        description: "Aplikasi media sosial dengan fitur chat, feed real-time, dan notifikasi.",
        tech: ["Vue.js", "Firebase", "Tailwind CSS", "Vuex"],
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 6,
        title: "Learning Management System",
        description: "Platform e-learning untuk kursus online dengan kuis interaktif dan sertifikat.",
        tech: ["MERN Stack", "Express", "React", "Node.js", "MongoDB"],
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 7,
        title: "Travel Booking Site",
        description: "Website pemesanan tiket liburan dengan integrasi API maskapai dan hotel.",
        tech: ["Svelte", "SvelteKit", "Supabase", "Tailwind"],
        image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 8,
        title: "Finance Tracker",
        description: "Aplikasi pencatat keuangan pribadi dengan grafik pengeluaran dan pemasukan.",
        tech: ["Angular", "RxJS", "TypeScript", "Bootstrap", "Firebase"],
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 9,
        title: "Real Estate Listing",
        description: "Portal properti dengan peta interaktif dan virtual tour 360 derajat.",
        tech: ["Next.js", "Mapbox", "Prisma", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 10,
        title: "Job Board Platform",
        description: "Platform pencarian kerja dengan fitur filtering canggih dan email alerts.",
        tech: ["Ruby on Rails", "PostgreSQL", "Redis", "Sidekiq"],
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 11,
        title: "Restaurant POS",
        description: "Sistem Point of Sale untuk restoran dengan manajemen meja dan pesanan dapur.",
        tech: ["Electron", "React", "SQLite", "Node.js"],
        image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 12,
        title: "Fitness Tracker App",
        description: "Aplikasi pelacak aktivitas olahraga dengan integrasi smartwatch.",
        tech: ["React Native", "Expo", "GraphQL", "Apollo"],
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 13,
        title: "Event Management",
        description: "Sistem manajemen event mulai dari pendaftaran hingga check-in peserta.",
        tech: ["PHP", "Laravel", "MySQL", "Livewire", "Alpine.js"],
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 14,
        title: "Video Streaming Service",
        description: "Platform streaming video dengan dukungan adaptive bitrate dan DRM.",
        tech: ["Go", "Gin", "React", "HLS.js", "AWS MediaConvert"],
        image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 15,
        title: "Collaborative Whiteboard",
        description: "Papan tulis digital kolaboratif real-time untuk brainstorming tim.",
        tech: ["Fabric.js", "Socket.io", "Node.js", "Redis"],
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 16,
        title: "Inventory Management",
        description: "Sistem gudang dengan barcode scanner dan prediksi stok otomatis.",
        tech: ["Java", "Spring Boot", "React", "Hibernate"],
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 17,
        title: "HRIS System",
        description: "Sistem informasi SDM untuk pengelolaan karyawan, gaji, dan absensi.",
        tech: ["ASP.NET Core", "SQL Server", "Angular", "Azure"],
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 18,
        title: "Crypto Exchange",
        description: "Platform pertukaran aset kripto dengan chart trading real-time.",
        tech: ["Rust", "WebAssembly", "React", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 19,
        title: "Smart Home Dashboard",
        description: "Dashboard kontrol perangkat IoT rumah pintar terpusat.",
        tech: ["Vue.js", "MQTT", "Node-RED", "InfluxDB"],
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 20,
        title: "Recipe Sharing App",
        description: "Aplikasi berbagi resep masakan dengan fitur meal planner.",
        tech: ["Flutter", "Dart", "Firebase", "Cloud Functions"],
        image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 21,
        title: "Car Rental System",
        description: "Sistem penyewaan mobil dengan booking calendar dan payment gateway.",
        tech: ["Laravel", "Vue.js", "Stripe", "MySQL"],
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 22,
        title: "Weather Forecast",
        description: "Aplikasi cuaca dengan prediksi 7 hari kedepan dan peringatan dini.",
        tech: ["React", "OpenWeatherMap API", "PWA", "Tailwind"],
        image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 23,
        title: "Code Snippet Manager",
        description: "Aplikasi penyimpan snippet kode dengan highlighting dan tagging.",
        tech: ["Electron", "React", "Monaco Editor", "LocalForage"],
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 24,
        title: "Podcast Player",
        description: "Web player untuk podcast dengan playlist dan offline mode.",
        tech: ["Gatsby", "React", "Contentful", "Netlify"],
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 25,
        title: "CRM Dashboard",
        description: "Customer Relationship Management dengan pipeline sales visual.",
        tech: ["Salesforce API", "React", "D3.js", "Node.js"],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 26,
        title: "Music Streaming App",
        description: "Aplikasi streaming musik dengan rekomendasi AI.",
        tech: ["Python", "Flask", "React", "TensorFlow"],
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 27,
        title: "Online Exam System",
        description: "Platform ujian online dengan proctoring berbasis AI webcam.",
        tech: ["Django", "OpenCV", "Vue.js", "WebRTC"],
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 28,
        title: "Task Timer",
        description: "Aplikasi manajemen waktu dengan teknik Pomodoro.",
        tech: ["Svelte", "Tailwind", "LocalStorage", "PWA"],
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 29,
        title: "Bug Tracker",
        description: "Sistem pelacakan bug sederhana untuk tim developer kecil.",
        tech: ["Nuxt.js", "Supabase", "TailwindCSS"],
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
        link: "#",
        repo: "#"
    },
    {
        id: 30,
        title: "Chat Application",
        description: "Aplikasi chatting end-to-end encrypted.",
        tech: ["Signal Protocol", "React", "Node.js", "WebSockets"],
        image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80",
        link: "#",
        repo: "#"
    }
];

export const getProjects = (language: 'en' | 'id' = 'id') => {
    return language === 'en' ? projectsEn : projectsId;
};

export const allProjects = projectsId;
