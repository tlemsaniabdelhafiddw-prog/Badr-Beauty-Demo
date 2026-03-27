import { useEffect, useRef, useState } from 'react';
import { Clock, ArrowRight, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

gsap.registerPlugin(ScrollTrigger);

const courses = [
  {
    id: 1,
    title: 'Fundamentals',
    description: 'Safety, mapping, color theory, live practice',
    duration: '2 days',
    price: 'From $890',
    features: [
      'Safety protocols & sanitation',
      'Facial mapping & symmetry',
      'Color theory & pigment selection',
      'Hands-on live practice',
      'Certificate of completion',
    ],
  },
  {
    id: 2,
    title: 'Advanced Technique',
    description: 'Combination brows, corrections, retention troubleshooting',
    duration: '3 days',
    price: 'From $1,290',
    features: [
      'Combination brow techniques',
      'Color correction methods',
      'Retention troubleshooting',
      'Advanced needle configurations',
      'Business integration',
    ],
  },
  {
    id: 3,
    title: 'Business + Marketing',
    description: 'Portfolio, pricing, booking systems, client care',
    duration: '1 day',
    price: 'From $490',
    features: [
      'Portfolio development',
      'Pricing strategies',
      'Booking system setup',
      'Client communication',
      'Social media marketing',
    ],
  },
];

const CurriculumDetails = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, x: '-6vw' },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, y: '10vh' },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: index * 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleEnroll = (course: typeof courses[0]) => {
    setSelectedCourse(course);
    setEnrollDialogOpen(true);
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="curriculum"
        className="relative w-full min-h-screen bg-cream py-[10vh] z-[60]"
      >
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Heading - Left Side */}
            <div ref={headingRef} className="lg:col-span-4 lg:pr-8">
              <h2 className="font-serif text-headline text-text-primary mb-6">
                Courses
              </h2>
              <p className="text-text-secondary text-base leading-relaxed max-w-sm">
                Choose a track that fits your goals—fundamentals, advanced technique, or business mastery.
              </p>
            </div>

            {/* Course Cards - Right Side */}
            <div className="lg:col-span-8 space-y-6">
              {courses.map((course, index) => (
                <div
                  key={course.id}
                  ref={(el) => { cardsRef.current[index] = el; }}
                  className="card-luxury p-8 group hover:-translate-y-1.5 hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="font-serif text-subhead text-text-primary mb-2">
                        {course.title}
                      </h3>
                      <p className="text-text-secondary mb-4">
                        {course.description}
                      </p>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-sm text-text-secondary">
                          <Clock size={16} className="text-gold" />
                          {course.duration}
                        </div>
                        <span className="text-gold font-medium">
                          {course.price}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleEnroll(course)}
                        className="btn-primary"
                      >
                        Enroll Now
                        <ArrowRight size={16} className="ml-2" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Dialog */}
      <Dialog open={enrollDialogOpen} onOpenChange={setEnrollDialogOpen}>
        <DialogContent className="sm:max-w-lg bg-white rounded-3xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">
              Enroll in {selectedCourse?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Your name" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="your@email.com" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="+1 (555) 000-0000" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea
                id="message"
                placeholder="Tell us about your experience and goals..."
                className="mt-1.5"
                rows={3}
              />
            </div>
            <div className="pt-2">
              <p className="text-sm text-text-secondary mb-4">
                Course includes:
              </p>
              <ul className="space-y-2">
                {selectedCourse?.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <Check size={14} className="text-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => {
                setEnrollDialogOpen(false);
                alert('Thank you for your enrollment request! We will contact you within 24 hours.');
              }}
              className="w-full btn-primary mt-4"
            >
              Submit Enrollment
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CurriculumDetails;
