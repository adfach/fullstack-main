import { Github, Linkedin, Mail, Heart, Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/adfach', label: 'GitHub' },
    { icon: Instagram, href: 'https://www.instagram.com/adfach5758/', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/aditya.fakhri.39', label: 'Facebook' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/aditya-fakhri-chusain-cb5a025256/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:aditya17fakhri@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="bg-card border-t border-border py-4 lg:py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-3">
          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-accent/50 text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label={link.label}
              >
                <link.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          {/* Made With */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            {t.footer.madeWith}
            <Heart className="h-4 w-4 text-destructive fill-destructive" />
          </p>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
