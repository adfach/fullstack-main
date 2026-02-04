import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import TechStackSection from '@/components/sections/TechStackSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import BlogSection from '@/components/sections/BlogSection';
import GitHubSection from '@/components/sections/GitHubSection';
import ContactSection from '@/components/sections/ContactSection';
import { useLanguage } from '@/contexts/LanguageContext';

const Index = () => {
  const { language } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Check if we need to scroll to a section
    if (location.state && location.state.scrollTo) {
      const element = document.querySelector(location.state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      // Clear state to avoid scrolling on subsequent re-renders/refreshes
      window.history.replaceState({}, document.title);
    }

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, [location.state]);

  return (
    <>
      <Helmet>
        <title>ADFACH - Fullstack Web Developer | React, Next.js, Node.js</title>
        <meta
          name="description"
          content="Professional Fullstack Web Developer specializing in React, Next.js, Node.js, PostgreSQL, and AWS. Building scalable, high-performance web applications."
        />
        <meta
          name="keywords"
          content="Fullstack Developer, Web Development, React, Next.js, Node.js, REST API, Database, Cloud, DevOps, PostgreSQL, MongoDB, AWS"
        />
        <meta name="author" content="ADFACH" />
        <meta property="og:title" content="ADFACH - Fullstack Web Developer" />
        <meta
          property="og:description"
          content="Professional Fullstack Web Developer specializing in React, Next.js, Node.js, and Cloud Infrastructure."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://ahmaddev.com" />
        <html lang={language} />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <TechStackSection />
          <ProjectsSection />
          <BlogSection />
          <GitHubSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
