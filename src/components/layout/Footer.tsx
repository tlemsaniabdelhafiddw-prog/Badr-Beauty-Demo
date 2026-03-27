import { Instagram, Facebook, Youtube, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Courses', href: '#courses' },
    { label: 'Results', href: '#results' },
    { label: 'Booking', href: '#booking' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-cream border-t border-text-primary/10">
      <div className="section-padding py-16">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="flex flex-col items-center text-center mb-12">
            <h3 className="font-serif text-3xl mb-4">Lumière</h3>
            <p className="text-text-secondary text-sm max-w-md mb-6">
              Precision meets softness. Where beauty is perfected through artistry and care.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-text-primary/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-text-primary/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-text-primary/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
              <a
                href="mailto:hello@lumiere-studio.com"
                className="w-10 h-10 rounded-full border border-text-primary/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {quickLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-sm text-text-secondary hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="pt-8 border-t border-text-primary/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-secondary">
              © {currentYear} Lumière Beauty & Training Institute. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button className="text-xs text-text-secondary hover:text-gold transition-colors duration-300">
                Privacy Policy
              </button>
              <button className="text-xs text-text-secondary hover:text-gold transition-colors duration-300">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
