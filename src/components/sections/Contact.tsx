import { useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: '6vh' },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Details animation
      const detailItems = detailsRef.current?.children || [];
      gsap.fromTo(
        detailItems,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: detailsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Map animation
      gsap.fromTo(
        mapRef.current,
        { opacity: 0, y: '6vh' },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: mapRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full min-h-screen bg-charcoal py-[10vh] z-[110]"
    >
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Heading & Form */}
          <div>
            <div ref={headingRef} className="mb-10">
              <h2 className="font-serif text-headline text-white mb-4">
                Let's talk.
              </h2>
              <p className="text-white/60 text-base leading-relaxed max-w-md">
                New client questions, course inquiries, or collaborations—send a note.
              </p>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="contact-name" className="text-white/80">Name</Label>
                <Input
                  id="contact-name"
                  placeholder="Your name"
                  required
                  className="mt-1.5 bg-white/5 border-white/10 text-white placeholder:text-white/40"
                />
              </div>

              <div>
                <Label htmlFor="contact-email" className="text-white/80">Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="mt-1.5 bg-white/5 border-white/10 text-white placeholder:text-white/40"
                />
              </div>

              <div>
                <Label htmlFor="contact-message" className="text-white/80">Message</Label>
                <Textarea
                  id="contact-message"
                  placeholder="Your message..."
                  required
                  className="mt-1.5 bg-white/5 border-white/10 text-white placeholder:text-white/40"
                  rows={4}
                />
              </div>

              <button type="submit" className="btn-primary">
                Send Message
                <ArrowRight size={16} className="ml-2" />
              </button>
            </form>
          </div>

          {/* Right Side - Contact Details */}
          <div ref={detailsRef} className="space-y-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Email</p>
                  <a
                    href="mailto:hello@lumiere-studio.com"
                    className="text-white hover:text-gold transition-colors duration-300"
                  >
                    hello@lumiere-studio.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Phone</p>
                  <a
                    href="tel:+12125550137"
                    className="text-white hover:text-gold transition-colors duration-300"
                  >
                    +1 (212) 555-0137
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Address</p>
                  <p className="text-white">
                    144 Canal Street, Suite 402<br />
                    New York, NY
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-white/40 text-xs uppercase tracking-wider mb-4">Follow Us</p>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <Instagram size={18} className="text-white" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <Facebook size={18} className="text-white" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors duration-300"
                  aria-label="YouTube"
                >
                  <Youtube size={18} className="text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div ref={mapRef} className="mt-12">
          <div className="w-full h-[30vh] rounded-[28px] overflow-hidden">
            <img
              src="/images/contact_map.jpg"
              alt="Location map"
              className="w-full h-full object-cover opacity-60"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
