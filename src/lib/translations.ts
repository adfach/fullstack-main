export type Language = 'en' | 'id';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      techStack: 'Tech Stack',
      projects: 'Projects',
      blog: 'Blog',
      github: 'GitHub',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Aditya Fakhri Chusain',
      title: 'Fullstack Web Developer',
      tagline: 'Building scalable, high-performance web applications with modern technologies. Specialized in React, Next.js, Node.js, and Cloud Infrastructure.',
      downloadCV: 'Download Resume',
      viewProjects: 'View Projects',
    },
    about: {
      title: 'About Me',
      subtitle: 'My Journey as a Developer',
      intro: "I'm a passionate Fullstack Web Developer with 5+ years of experience building end-to-end web solutions. My journey began with curiosity about how websites work and evolved into expertise across the full technology stack.",
      timeline: [
        {
          year: '2019',
          title: 'Started as Frontend Developer',
          description: 'Began my career focusing on React and modern JavaScript, building responsive user interfaces.',
        },
        {
          year: '2020',
          title: 'Expanded to Backend Development',
          description: 'Mastered Node.js and Express, building RESTful APIs and learning database management.',
        },
        {
          year: '2021',
          title: 'Full Stack & Cloud Integration',
          description: 'Integrated AWS services, Docker containerization, and CI/CD pipelines into workflow.',
        },
        {
          year: '2023',
          title: 'Technical Lead & Mentor',
          description: 'Leading development teams and mentoring junior developers while delivering enterprise solutions.',
        },
      ],
      skills: ['Problem Solving', 'Agile Methodology', 'Team Collaboration', 'Technical Leadership'],
    },
    techStack: {
      title: 'Technical Skills',
      subtitle: 'Technologies I Work With',
      frontend: {
        title: 'Frontend Development',
        description: 'Building responsive, performant user interfaces',
        skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'HTML5/CSS3'],
      },
      backend: {
        title: 'Backend Development',
        description: 'Creating robust server-side applications',
        skills: ['Node.js', 'Express', 'NestJS', 'Laravel', 'Django', 'REST API', 'GraphQL'],
      },
      database: {
        title: 'Database Management',
        description: 'Designing and optimizing data storage',
        skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma ORM', 'Database Design'],
      },
      devops: {
        title: 'DevOps & Cloud',
        description: 'Deploying and maintaining cloud infrastructure',
        skills: ['Docker', 'AWS (EC2, S3, RDS)', 'GitHub Actions', 'CI/CD Pipeline', 'Linux', 'Nginx'],
      },
    },
    projects: {
      title: 'Featured Projects',
      subtitle: 'Showcasing My Best Work',
      liveDemo: 'Live Demo',
      viewCode: 'View Code',
      viewAll: 'See All Projects',
      items: [
        {
          title: 'E-Commerce Platform',
          description: 'Full-featured online store with payment integration, inventory management, and analytics dashboard.',
          role: 'Lead Fullstack Developer',
          tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
        },
        {
          title: 'Project Management System',
          description: 'Collaborative tool for teams with real-time updates, task tracking, and reporting features.',
          role: 'Fullstack Developer',
          tech: ['React', 'NestJS', 'MongoDB', 'Socket.io', 'Docker'],
        },
        {
          title: 'Healthcare Portal',
          description: 'Patient management system with appointment scheduling and medical records management.',
          role: 'Backend Developer',
          tech: ['Laravel', 'MySQL', 'Redis', 'AWS S3', 'REST API'],
        },
        {
          title: 'Real-time Analytics Dashboard',
          description: 'Data visualization platform processing millions of events with live streaming updates.',
          role: 'Fullstack Developer',
          tech: ['React', 'Django', 'PostgreSQL', 'WebSocket', 'Chart.js'],
        },
      ],
    },
    blog: {
      title: 'Technical Articles',
      subtitle: 'Sharing Knowledge & Insights',
      readMore: 'Read Article',
      articles: [
        {
          title: 'Building Scalable APIs with Node.js',
          slug: 'building-scalable-apis-nodejs',
          excerpt: 'Best practices for designing and implementing REST APIs that can handle millions of requests.',
          date: 'Dec 15, 2025',
          readTime: '8 min read',
          image: '/images/blog/node-api.png',
          content: `
## Introduction
Building scalable APIs is crucial for modern web applications. In this article, we'll explore the key principles of designing robust Node.js APIs.

## Key Principles
1. **Stateless Architecture**: Ensure your API is stateless to allow easy scaling horizontally.
2. **Caching Strategies**: Implement Redis for caching frequently accessed data.
3. **Database Optimization**: Use indexing and proper query optimization techniques.

## Conclusion
By following these patterns, you can ensure your Node.js services remain performant under high load.
          `
        },
        {
          title: 'React Performance Optimization',
          slug: 'react-performance-optimization',
          excerpt: 'Techniques to improve your React application performance and reduce bundle size.',
          date: 'Nov 28, 2025',
          readTime: '6 min read',
          image: '/images/blog/react-perf.png',
          content: `
## Why Performance Matters
User experience is directly tied to application performance. Slow apps drive users away.

## Optimization Techniques
- **Code Splitting**: Use React.lazy and Suspense to load components only when needed.
- **Memoization**: Utilize useMemo and useCallback to prevent unnecessary re-renders.
- **Virtualization**: Use windowing for large lists to minimize DOM nodes.

## Summary
Optimizing React apps is an ongoing process that yields significant benefits for user retention.
          `
        },
        {
          title: 'Docker for Web Developers',
          slug: 'docker-for-web-developers',
          excerpt: 'A comprehensive guide to containerizing your web applications for production.',
          date: 'Nov 10, 2025',
          readTime: '10 min read',
          image: '/images/blog/docker.png',
          content: `
## Getting Started with Docker
Docker simplifies deployment by packaging applications with all their dependencies.

## Core Concepts
1. **Images vs Containers**: Understanding the difference is the first step.
2. **Docker Compose**: Orchestrating multi-container applications easily.
3. **Production Best Practices**: Multi-stage builds for smaller images.

## Final Thoughts
Containerization is a must-have skill for modern fullstack developers.
          `
        },
      ],
    },
    github: {
      title: 'GitHub Activity',
      subtitle: 'Open Source Contributions',
      repositories: 'Repositories',
      contributions: 'Contributions',
      stars: 'Stars',
      followers: 'Followers',
      viewProfile: 'View GitHub Profile',
    },
    contact: {
      title: 'Get In Touch',
      subtitle: "Let's Work Together",
      description: "I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
      form: {
        name: 'Your Name',
        email: 'Email Address',
        message: 'Your Message',
        submit: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Failed to send message. Please try again.',
      },
      whatsapp: 'Chat on WhatsApp',
    },
    footer: {
      copyright: '© 2025 ADFACH. All rights reserved.',
      madeWith: 'Built with React & Tailwind CSS',
    },
    allProjects: {
      title: 'All Projects',
      subtitle: 'A comprehensive list of 30+ projects showcasing my journey and expertise in Fullstack Development.',
      backToHome: 'Back to Home',
      demo: 'Demo',
      code: 'Code',
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      techStack: 'Keahlian',
      projects: 'Proyek',
      blog: 'Blog',
      github: 'GitHub',
      contact: 'Kontak',
    },
    hero: {
      greeting: 'Halo, saya',
      name: 'Aditya Fakhri Chusain',
      title: 'Fullstack Web Developer',
      tagline: 'Membangun aplikasi web yang skalabel dan berkinerja tinggi dengan teknologi modern. Spesialisasi di React, Next.js, Node.js, dan Cloud Infrastructure.',
      downloadCV: 'Unduh Resume',
      viewProjects: 'Lihat Proyek',
    },
    about: {
      title: 'Tentang Saya',
      subtitle: 'Perjalanan Karir Saya',
      intro: 'Saya adalah Fullstack Web Developer yang passionate dengan pengalaman 5+ tahun membangun solusi web end-to-end. Perjalanan saya dimulai dari rasa ingin tahu tentang cara kerja website dan berkembang menjadi keahlian di seluruh technology stack.',
      timeline: [
        {
          year: '2019',
          title: 'Memulai sebagai Frontend Developer',
          description: 'Memulai karir fokus pada React dan JavaScript modern, membangun user interface yang responsif.',
        },
        {
          year: '2020',
          title: 'Ekspansi ke Backend Development',
          description: 'Menguasai Node.js dan Express, membangun RESTful API dan mempelajari database management.',
        },
        {
          year: '2021',
          title: 'Full Stack & Cloud Integration',
          description: 'Mengintegrasikan layanan AWS, Docker containerization, dan CI/CD pipeline ke dalam workflow.',
        },
        {
          year: '2023',
          title: 'Technical Lead & Mentor',
          description: 'Memimpin tim development dan membimbing junior developer sambil mengerjakan solusi enterprise.',
        },
      ],
      skills: ['Problem Solving', 'Metodologi Agile', 'Kolaborasi Tim', 'Technical Leadership'],
    },
    techStack: {
      title: 'Keahlian Teknis',
      subtitle: 'Teknologi yang Saya Kuasai',
      frontend: {
        title: 'Frontend Development',
        description: 'Membangun user interface yang responsif dan performan',
        skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'HTML5/CSS3'],
      },
      backend: {
        title: 'Backend Development',
        description: 'Membuat aplikasi server-side yang robust',
        skills: ['Node.js', 'Express', 'NestJS', 'Laravel', 'Django', 'REST API', 'GraphQL'],
      },
      database: {
        title: 'Database Management',
        description: 'Mendesain dan mengoptimalkan penyimpanan data',
        skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma ORM', 'Database Design'],
      },
      devops: {
        title: 'DevOps & Cloud',
        description: 'Deploy dan maintenance infrastruktur cloud',
        skills: ['Docker', 'AWS (EC2, S3, RDS)', 'GitHub Actions', 'CI/CD Pipeline', 'Linux', 'Nginx'],
      },
    },
    projects: {
      title: 'Proyek Unggulan',
      subtitle: 'Karya Terbaik Saya',
      liveDemo: 'Demo Langsung',
      viewCode: 'Lihat Kode',
      viewAll: 'Lihat Semua Proyek',
      items: [
        {
          title: 'Platform E-Commerce',
          description: 'Toko online lengkap dengan integrasi pembayaran, manajemen inventori, dan dashboard analitik.',
          role: 'Lead Fullstack Developer',
          tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
        },
        {
          title: 'Sistem Manajemen Proyek',
          description: 'Tool kolaborasi tim dengan update real-time, tracking tugas, dan fitur pelaporan.',
          role: 'Fullstack Developer',
          tech: ['React', 'NestJS', 'MongoDB', 'Socket.io', 'Docker'],
        },
        {
          title: 'Portal Kesehatan',
          description: 'Sistem manajemen pasien dengan penjadwalan appointment dan pengelolaan rekam medis.',
          role: 'Backend Developer',
          tech: ['Laravel', 'MySQL', 'Redis', 'AWS S3', 'REST API'],
        },
        {
          title: 'Dashboard Analytics Real-time',
          description: 'Platform visualisasi data yang memproses jutaan event dengan streaming update langsung.',
          role: 'Fullstack Developer',
          tech: ['React', 'Django', 'PostgreSQL', 'WebSocket', 'Chart.js'],
        },
      ],
    },
    blog: {
      title: 'Artikel Teknis',
      subtitle: 'Berbagi Pengetahuan & Wawasan',
      readMore: 'Baca Artikel',
      articles: [
        {
          title: 'Membangun API Skalabel dengan Node.js',
          slug: 'building-scalable-apis-nodejs',
          excerpt: 'Best practice untuk mendesain dan mengimplementasikan REST API yang dapat menangani jutaan request.',
          date: '15 Des 2025',
          readTime: '8 menit baca',
          image: '/images/blog/node-api.png',
          content: `
## Pendahuluan
Membangun API yang skalabel sangat krusial untuk aplikasi web modern. Artikel ini membahas prinsip utama dalam mendesain API Node.js yang kuat.

## Prinsip Utama
1. **Arsitektur Stateless**: Pastikan API Anda stateless agar mudah di-scale secara horizontal.
2. **Strategi Caching**: Implementasikan Redis untuk menyimpan data yang sering diakses.
3. **Optimasi Database**: Gunakan indexing dan teknik optimasi query yang tepat.

## Kesimpulan
Dengan mengikuti pola-pola ini, Anda dapat memastikan layanan Node.js Anda tetap performan di bawah beban tinggi.
          `
        },
        {
          title: 'Optimasi Performa React',
          slug: 'react-performance-optimization',
          excerpt: 'Teknik untuk meningkatkan performa aplikasi React dan mengurangi ukuran bundle.',
          date: '28 Nov 2025',
          readTime: '6 menit baca',
          image: '/images/blog/react-perf.png',
          content: `
## Mengapa Performa Penting
Pengalaman pengguna berbanding lurus dengan performa aplikasi. Aplikasi yang lambat akan ditinggalkan pengguna.

## Teknik Optimasi
- **Code Splitting**: Gunakan React.lazy dan Suspense untuk memuat komponen hanya saat dibutuhkan.
- **Memoization**: Manfaatkan useMemo dan useCallback untuk mencegah render ulang yang tidak perlu.
- **Virtualization**: Gunakan windowing untuk list yang panjang.

## Ringkasan
Mengoptimalkan aplikasi React adalah proses berkelanjutan yang memberikan manfaat besar bagi retensi pengguna.
          `
        },
        {
          title: 'Docker untuk Web Developer',
          slug: 'docker-for-web-developers',
          excerpt: 'Panduan lengkap untuk containerize aplikasi web Anda untuk production.',
          date: '10 Nov 2025',
          readTime: '10 menit baca',
          image: '/images/blog/docker.png',
          content: `
## Memulai dengan Docker
Docker menyederhanakan deployment dengan mempaketkan aplikasi beserta dependensinya.

## Konsep Inti
1. **Images vs Containers**: Memahami perbedaannya adalah langkah awal.
2. **Docker Compose**: Mengatur aplikasi multi-container dengan mudah.
3. **Best Practice Production**: Multi-stage builds untuk image yang lebih kecil.

## Pemikiran Akhir
Containerization adalah skill wajib bagi fullstack developer modern.
          `
        },
      ],
    },
    github: {
      title: 'Aktivitas GitHub',
      subtitle: 'Kontribusi Open Source',
      repositories: 'Repository',
      contributions: 'Kontribusi',
      stars: 'Stars',
      followers: 'Followers',
      viewProfile: 'Lihat Profil GitHub',
    },
    contact: {
      title: 'Hubungi Saya',
      subtitle: 'Mari Bekerja Sama',
      description: 'Saya saat ini terbuka untuk peluang baru. Apakah Anda punya pertanyaan atau hanya ingin menyapa, saya akan berusaha membalas sesegera mungkin!',
      form: {
        name: 'Nama Anda',
        email: 'Alamat Email',
        message: 'Pesan Anda',
        submit: 'Kirim Pesan',
        sending: 'Mengirim...',
        success: 'Pesan berhasil dikirim!',
        error: 'Gagal mengirim pesan. Silakan coba lagi.',
      },
      whatsapp: 'Chat di WhatsApp',
    },
    footer: {
      copyright: '© 2025 ADFACH. Hak cipta dilindungi.',
      madeWith: 'Dibuat dengan React & Tailwind CSS',
    },
    allProjects: {
      title: 'Semua Proyek',
      subtitle: 'Daftar komprehensif 30+ proyek yang menampilkan perjalanan dan keahlian saya dalam Fullstack Development.',
      backToHome: 'Kembali ke Beranda',
      demo: 'Demo',
      code: 'Kode',
    },
  },
};

export type TranslationType = typeof translations.en;
