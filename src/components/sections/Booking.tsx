import { useEffect, useRef, useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

gsap.registerPlugin(ScrollTrigger);

const services = [
  'Brow Sculpting & Lamination',
  'Facials & Skin Health',
  'Lashes & Lifts',
  'Nail Art & Care',
  'Professional Makeup',
  'Skincare Consultation',
  'Hair Styling',
];

const Booking = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Form animation
      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: '-6vw' },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: '10vw' },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="relative w-full min-h-screen bg-cream py-[10vh] z-[100]"
    >
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Form - Left Side */}
          <div ref={formRef} className="lg:col-span-5">
            <h2 className="font-serif text-headline text-text-primary mb-4">
              Booking
            </h2>
            <p className="text-text-secondary text-base leading-relaxed mb-8">
              Choose a service and a preferred time. We'll confirm within 24 hours.
            </p>

            {formSubmitted ? (
              <div className="card-luxury p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <Calendar size={32} className="text-gold" />
                </div>
                <h3 className="font-serif text-xl text-text-primary mb-2">
                  Request Received!
                </h3>
                <p className="text-text-secondary text-sm">
                  We'll contact you within 24 hours to confirm your appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="booking-name">Name</Label>
                  <Input
                    id="booking-name"
                    placeholder="Your full name"
                    required
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="booking-email">Email</Label>
                  <Input
                    id="booking-email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="booking-phone">Phone</Label>
                  <Input
                    id="booking-phone"
                    placeholder="+1 (555) 000-0000"
                    required
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="booking-service">Service</Label>
                  <Select required>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service.toLowerCase().replace(/\s+/g, '-')}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="booking-date">Preferred Date</Label>
                    <div className="relative mt-1.5">
                      <Input
                        id="booking-date"
                        type="date"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="booking-time">Preferred Time</Label>
                    <div className="relative mt-1.5">
                      <Input
                        id="booking-time"
                        type="time"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="booking-notes">Notes (Optional)</Label>
                  <Textarea
                    id="booking-notes"
                    placeholder="Any special requests or questions..."
                    className="mt-1.5"
                    rows={3}
                  />
                </div>

                <button type="submit" className="w-full btn-primary">
                  Request Appointment
                  <ArrowRight size={16} className="ml-2" />
                </button>
              </form>
            )}
          </div>

          {/* Image - Right Side */}
          <div className="lg:col-span-7 flex items-center">
            <div
              ref={imageRef}
              className="w-full h-[50vh] lg:h-[64vh] card-luxury overflow-hidden"
            >
              <img
                src="/images/booking_image.jpg"
                alt="Reception"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
