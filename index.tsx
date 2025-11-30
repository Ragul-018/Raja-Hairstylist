import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Scissors,
  User,
  Calendar,
  Star,
  Crown,
  MapPin,
  Camera,
  X,
  Clock,
  DollarSign,
  CheckCircle2,
  Menu,
  Sparkles,
  CalendarDays,
  Phone,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Magic UI Components
import Particles from "./components/ui/Particles";
import ShimmerButton from "./components/ui/ShimmerButton";
import Marquee from "./components/ui/Marquee";
import { BentoGrid, BentoCard } from "./components/ui/BentoGrid";
import { BorderBeam } from "./components/ui/BorderBeam";
import { BlurIn, GradualSpacing } from "./components/ui/TextAnimations";

const App = () => {
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Lock body scroll when modal or mobile menu is open
  useEffect(() => {
    if (selectedService || isMobileMenuOpen || isBookingOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedService, isMobileMenuOpen, isBookingOpen]);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Custom scroll function to handle offset for fixed header
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  const openBooking = (serviceName = "") => {
    setPreselectedService(serviceName);
    setIsBookingOpen(true);
    setIsMobileMenuOpen(false);
    setSelectedService(null);
    setBookingSubmitted(false);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setBookingSubmitted(true);
    }, 500);
  };

  const services = [
    {
      name: "The Royal Cut",
      description:
        "Precision haircut, hot towel finish, and styling consultation.",
      price: "$65",
      duration: "45 Min",
      steps: [
        "Personalized Style Consultation",
        "Invigorating Shampoo & Condition",
        "Precision Scissor & Clipper Cut",
        "Hot Towel Neck Shave",
        "Premium Product Styling",
        "Style Maintenance Advice",
      ],
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-1",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800 opacity-50" />
      ),
      Icon: Scissors,
    },
    {
      name: "Beard Sculpting",
      description: "Detailed shaping, trimming, and premium oil treatment.",
      price: "$45",
      duration: "30 Min",
      steps: [
        "Beard Growth Analysis",
        "Clipper Trimming & Shaping",
        "Straight Razor Line-up",
        "Hot Towel Steam",
        "Beard Oil & Balm Application",
        "Massage",
      ],
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-1",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800 opacity-50" />
      ),
      Icon: User,
    },
    {
      name: "The King's Shave",
      description:
        "Traditional straight razor shave with pre-shave oil and hot foam.",
      price: "$55",
      duration: "30 Min",
      steps: [
        "Pre-shave Oil Massage",
        "Hot Towel Steam Treatment",
        "Rich Hot Lather Application",
        "Traditional Straight Razor Shave",
        "Cold Towel Pore Closure",
        "Aftershave Balm Soothing",
      ],
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-1",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800 opacity-50" />
      ),
      Icon: Crown,
    },
    {
      name: "Royal Scalp Therapy",
      description:
        "Deep cleansing exfoliation, essential oil massage, and revitalization.",
      price: "$40",
      duration: "30 Min",
      steps: [
        "Scalp Health Analysis",
        "Exfoliating Scrub Application",
        "Steam Treatment",
        "Extended Head Massage",
        "Conditioning Mask",
        "Cool Rinse & Tonic",
      ],
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-1",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800 opacity-50" />
      ),
      Icon: Sparkles,
    },
    {
      name: "Grey Blending",
      description:
        "Subtle, natural-looking camouflage for grey hair using demi-permanent color.",
      price: "$50",
      duration: "45 Min",
      steps: [
        "Color Tone Consultation",
        "Custom Color Mixing",
        "Precision Application",
        "Processing Time",
        "Color-Lock Shampoo",
        "Natural Finish Styling",
      ],
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-1",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800 opacity-50" />
      ),
      Icon: CheckCircle2,
    },
    {
      name: "The Young Prince",
      description:
        "A patient, stylish cut for gentlemen under 12 years of age.",
      price: "$35",
      duration: "30 Min",
      steps: [
        "Consultation with Parent",
        "Gentle Clipper & Scissor Work",
        "Comfortable Experience",
        "Age-Appropriate Styling",
        "Styling Lesson",
        "Complimentary Treat",
      ],
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-1",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800 opacity-50" />
      ),
      Icon: Star,
    },
  ];

  const portfolioItems = [
    {
      name: "The Executive Profile",
      description:
        "Sharp, professional cuts tailored for the modern businessman.",
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-2",
      background: (
        <>
          <BorderBeam
            size={250}
            duration={12}
            delay={9}
            colorFrom="#cf921b"
            colorTo="#edd991"
          />
          <img
            src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop"
            alt="Executive Cut"
            className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
          />
        </>
      ),
      Icon: User,
    },
    {
      name: "Precision Fades",
      description: "Seamless gradients and razor-sharp lineups.",
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-1",
      background: (
        <img
          src="https://images.unsplash.com/photo-1593702295094-aea22597af65?q=80&w=2070&auto=format&fit=crop"
          alt="Fade"
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
        />
      ),
      Icon: Scissors,
    },
    {
      name: "Beard Perfection",
      description: "Sculpted to enhance your natural jawline.",
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-1",
      background: (
        <img
          src="https://images.pexels.com/photos/7697315/pexels-photo-7697315.jpeg"
          alt="Beard"
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
        />
      ),
      Icon: Crown,
    },
    {
      name: "Royal Treatment",
      description: "The complete grooming experience.",
      href: "#",
      cta: "View Details",
      className: "col-span-3 lg:col-span-2",
      background: (
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop"
          alt="Royal Treatment"
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
        />
      ),
      Icon: Camera,
    },
  ];

  const reviews = [
    {
      name: "James Sterling",
      text: "The most distinguished cut I've had in years. Raja is a master.",
    },
    {
      name: "Arthur Morgan",
      text: "Excellent service. The hot towel treatment is divine.",
    },
    {
      name: "Thomas Shelby",
      text: "Sharp cuts, good conversation. A proper establishment.",
    },
    {
      name: "William Black",
      text: "Finally, a barber who understands classical style.",
    },
    {
      name: "Henry Cavill",
      text: "Raja Hairstylist is the gold standard for men's grooming.",
    },
  ];

  return (
    <div className="min-h-screen bg-dark-900 text-white font-sans selection:bg-gold-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/80 backdrop-blur-md supports-[backdrop-filter]:bg-black/50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="text-xl font-serif font-bold text-gold-500 flex items-center gap-2 relative z-50"
          >
            <Crown className="w-6 h-6" />
            <span>Raja Hairstylist</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 text-sm font-medium text-neutral-300 items-center">
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-gold-400 transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="hover:text-gold-400 transition-colors"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("reviews")}
              className="hover:text-gold-400 transition-colors"
            >
              Reviews
            </button>
            <ShimmerButton
              className="h-9 px-4 text-xs"
              borderRadius="4px"
              onClick={() => openBooking()}
            >
              Book Appointment
            </ShimmerButton>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center z-50">
            <button
              onClick={toggleMenu}
              className="text-white p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8 text-xl font-serif"
              >
                <button
                  onClick={() => scrollToSection("services")}
                  className="hover:text-gold-500 transition-colors p-4"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("gallery")}
                  className="hover:text-gold-500 transition-colors p-4"
                >
                  Portfolio
                </button>
                <button
                  onClick={() => scrollToSection("reviews")}
                  className="hover:text-gold-500 transition-colors p-4"
                >
                  Reviews
                </button>
                <ShimmerButton
                  className="h-12 px-8 text-lg"
                  borderRadius="4px"
                  onClick={() => openBooking()}
                >
                  Book Appointment
                </ShimmerButton>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <Particles
          className="absolute inset-0 pointer-events-none"
          quantity={100}
          color="#cf921b"
          refresh={true}
        />

        <div className="z-10 text-center px-4 w-full max-w-4xl">
          <BlurIn
            word="Raja Hairstylist"
            className="text-5xl sm:text-6xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-gold-200 to-gold-600 mb-6"
            duration={1.5}
          />
          <div className="h-16 md:h-8 mb-8 md:mb-10 overflow-visible">
            <GradualSpacing
              text="PREMIUM GROOMING FOR THE MODERN GENTLEMAN"
              className="text-xs sm:text-sm md:text-lg font-medium tracking-[0.1em] md:tracking-[0.2em] text-neutral-400 text-center flex flex-wrap justify-center gap-x-1"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col md:flex-row gap-4 justify-center items-center"
          >
            <ShimmerButton
              className="font-serif text-lg px-8 py-3 w-full md:w-auto"
              shimmerColor="#edd991"
              background="#cf921b"
              onClick={() => openBooking()}
            >
              Book Your Appointment
            </ShimmerButton>
            <button
              onClick={() => scrollToSection("services")}
              className="text-neutral-400 hover:text-white transition-colors text-sm font-medium border-b border-transparent hover:border-white pb-1 mt-2 md:mt-0"
            >
              View Service Menu
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 animate-bounce"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gold-500 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section
        id="services"
        className="py-16 md:py-24 px-4 md:px-8 bg-dark-800"
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-gold-100 mb-4">
              Royal Services
            </h2>
            <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base">
              Experience master barbering tailored to your unique profile and
              style. Click on any service for details.
            </p>
          </motion.div>

          <BentoGrid>
            {services.map((service, idx) => (
              <div key={idx}>
                <BentoCard
                  {...service}
                  delay={idx * 0.1}
                  onClick={() => setSelectedService(service)}
                />
              </div>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Gallery / Portfolio Section */}
      <section
        id="gallery"
        className="py-16 md:py-24 px-4 md:px-8 bg-black relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(207,146,27,0.05),transparent_70%)]" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-medium uppercase tracking-wider mb-4">
                <Camera className="w-3 h-3" />
                <span>Our Masterpieces</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white">
                The Royal <span className="text-gold-500">Portfolio</span>
              </h2>
            </div>
            <p className="text-neutral-400 max-w-md text-sm md:text-base leading-relaxed">
              Browse our gallery of recent cuts, trims, and transformations.
              Each style is executed with precision and respect for the craft.
            </p>
          </motion.div>

          <BentoGrid>
            {portfolioItems.map((item, idx) => (
              <div key={idx}>
                <BentoCard {...item} delay={idx * 0.1} />
              </div>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Reviews Marquee */}
      <section
        id="reviews"
        className="py-20 bg-dark-900 border-t border-white/5 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-gold-500 text-sm font-bold uppercase tracking-widest mb-2">
            Testimonials
          </h3>
          <h2 className="text-3xl font-serif text-white">Client Decree</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <Marquee
            className="[--duration:30s] md:[--duration:20s]"
            pauseOnHover
          >
            {reviews.map((review, i) => (
              <div
                key={i}
                className="mx-4 w-72 md:w-80 p-6 rounded-xl bg-neutral-900/50 border border-white/5 hover:border-gold-500/30 transition-colors"
              >
                <div className="flex gap-1 text-gold-500 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-neutral-300 text-sm italic mb-4">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-bold text-neutral-400">
                    {review.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-white">
                    {review.name}
                  </span>
                </div>
              </div>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 md:w-1/4 bg-gradient-to-r from-dark-900"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 md:w-1/4 bg-gradient-to-l from-dark-900"></div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 md:py-16 px-4 border-t border-white/10">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 text-sm text-neutral-400">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white font-serif text-lg">
              <Crown className="w-5 h-5 text-gold-500" />
              Raja Hairstylist
            </div>
            <p>
              Where grooming meets royalty. Established for the modern gentleman
              who demands excellence.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Visit Us</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-600" /> 123 Royal Avenue
              </li>
              <li className="pl-6">Manhattan, NY 10001</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Opening Hours</h4>
            <ul className="space-y-2">
              <li className="flex justify-between max-w-[200px]">
                <span>Mon - Fri</span>{" "}
                <span className="text-white">10:00 - 20:00</span>
              </li>
              <li className="flex justify-between max-w-[200px]">
                <span>Saturday</span>{" "}
                <span className="text-white">09:00 - 18:00</span>
              </li>
              <li className="flex justify-between max-w-[200px]">
                <span>Sunday</span>{" "}
                <span className="text-gold-500">Closed</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>(555) 123-4567</li>
              <li>bookings@rajasalon.com</li>
              <li className="pt-4 flex gap-4">
                <a href="#" className="hover:text-gold-500">
                  Instagram
                </a>
                <a href="#" className="hover:text-gold-500">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto text-center mt-12 md:mt-16 pt-8 border-t border-white/5 text-neutral-600 text-xs">
          © 2024 Raja Hairstylist. All rights reserved.
        </div>
      </footer>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border-t md:border border-gold-500/30 rounded-t-2xl md:rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="relative h-28 md:h-32 bg-gradient-to-r from-neutral-900 to-black p-6 flex flex-col justify-end shrink-0">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white transition-colors bg-black/20 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white relative z-10">
                  {selectedService.name}
                </h3>
                <div className="flex items-center gap-4 text-sm mt-2 text-gold-400 relative z-10">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {selectedService.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3" /> {selectedService.price}
                  </span>
                </div>
              </div>

              {/* Modal Body - Scrollable */}
              <div className="p-6 md:p-8 space-y-6 overflow-y-auto custom-scrollbar">
                <p className="text-neutral-300 leading-relaxed text-sm md:text-base">
                  {selectedService.description}
                </p>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">
                    The Process
                  </h4>
                  <ul className="space-y-3">
                    {selectedService.steps.map((step: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-neutral-300"
                      >
                        <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 pb-4">
                  <ShimmerButton
                    className="w-full justify-center font-serif text-lg"
                    shimmerColor="#edd991"
                    background="#cf921b"
                    onClick={() => openBooking(selectedService.name)}
                  >
                    Book This Service
                  </ShimmerButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBookingOpen(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-800 border border-gold-500/30 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative"
            >
              {!bookingSubmitted ? (
                <>
                  <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40">
                    <h3 className="text-2xl font-serif text-gold-500">
                      Secure Your Throne
                    </h3>
                    <button
                      onClick={() => setIsBookingOpen(false)}
                      className="text-neutral-500 hover:text-white transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <form
                    onSubmit={handleBookingSubmit}
                    className="p-6 space-y-4"
                  >
                    <div className="space-y-1">
                      <label className="text-sm text-neutral-400 font-medium ml-1">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-5 h-5 text-neutral-500" />
                        <input
                          required
                          type="text"
                          placeholder="John Doe"
                          className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all placeholder:text-neutral-700"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm text-neutral-400 font-medium ml-1">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-5 h-5 text-neutral-500" />
                        <input
                          required
                          type="tel"
                          placeholder="(555) 000-0000"
                          className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all placeholder:text-neutral-700"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm text-neutral-400 font-medium ml-1">
                        Service Selection
                      </label>
                      <div className="relative">
                        <Scissors className="absolute left-3 top-3 w-5 h-5 text-neutral-500" />
                        <select
                          defaultValue={preselectedService}
                          className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all appearance-none cursor-pointer"
                        >
                          <option value="" disabled>
                            Select a Royal Service
                          </option>
                          {services.map((s, i) => (
                            <option key={i} value={s.name}>
                              {s.name} - {s.price}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm text-neutral-400 font-medium ml-1">
                          Date
                        </label>
                        <div className="relative">
                          <CalendarDays className="absolute left-3 top-3 w-5 h-5 text-neutral-500" />
                          <input
                            required
                            type="date"
                            className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-10 pr-2 text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all [color-scheme:dark]"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm text-neutral-400 font-medium ml-1">
                          Time
                        </label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3 w-5 h-5 text-neutral-500" />
                          <input
                            required
                            type="time"
                            className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-10 pr-2 text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all [color-scheme:dark]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <ShimmerButton
                        type="submit"
                        className="w-full justify-center font-serif text-lg h-12"
                        shimmerColor="#edd991"
                        background="#cf921b"
                      >
                        Confirm Request
                      </ShimmerButton>
                      <p className="text-center text-xs text-neutral-500 mt-3">
                        No payment required now. Pay in person.
                      </p>
                    </div>
                  </form>
                </>
              ) : (
                <div className="p-12 flex flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-gold-500/10 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-10 h-10 text-gold-500" />
                  </motion.div>
                  <h3 className="text-2xl font-serif text-white mb-2">
                    Request Received
                  </h3>
                  <p className="text-neutral-400 text-sm mb-8 max-w-[250px]">
                    Your request has been sent to our royal scribes. We will
                    contact you shortly to confirm your appointment.
                  </p>
                  <button
                    onClick={() => setIsBookingOpen(false)}
                    className="text-white border-b border-gold-500 hover:text-gold-500 transition-colors pb-1"
                  >
                    Return to Website
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
