'use client';

import { useState, useEffect, useRef, useMemo, type FormEvent } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  Phone, Mail, MapPin, Clock, ChevronRight, Star, Shield, Award, Users,
  Building2, Home as HomeIcon, TrendingUp, ArrowUp, Menu, X, CheckCircle2,
  Send, MessageSquare, ArrowRight, Quote, Sparkles,
  Eye, Handshake, BarChart3, CalendarDays
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

/* ───────────── DATA ───────────── */
const COMPANY = {
  name: 'AB Corporation',
  tagline: 'Your Trusted Real Estate Partner in Ahmedabad',
  phone: '+91 94260 16334',
  phoneRaw: '919426016334',
  email: 'info@abcorporation.in',
  address: '501, Aaryan Workspace, Near St. Xavier\'s College Corner, Above Wagh Bakri Tea Lounge, Off C.G. Road, Navrangpura, Ahmedabad - 380009',
  shortAddress: 'Navrangpura, Ahmedabad',
  experience: '15+',
  clientsServed: '2500+',
  propertiesClosed: '1800+',
  satisfactionRate: '98',
  whatsapp: '919426016334',
};

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  {
    icon: HomeIcon,
    title: 'Residential Sales',
    desc: 'Premium 1/2/3/4 BHK apartments, villas, and bungalows across prime locations in Ahmedabad — Navrangpura, Vastrapur, SG Highway, Bopal & more.',
  },
  {
    icon: Building2,
    title: 'Commercial Leasing',
    desc: 'Office spaces, retail shops, and commercial properties in Ahmedabad\'s most sought-after business districts and IT parks.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Advisory',
    desc: 'Data-driven property investment consulting with deep market knowledge of Ahmedabad\'s rapidly growing real estate landscape.',
  },
  {
    icon: Handshake,
    title: 'RERA Compliance',
    desc: 'Complete assistance with RERA registration, legal documentation, and compliance to ensure safe, transparent transactions.',
  },
  {
    icon: BarChart3,
    title: 'Property Valuation',
    desc: 'Accurate market valuations backed by comprehensive local market analysis and 15+ years of Ahmedabad property expertise.',
  },
  {
    icon: Shield,
    title: 'Loan Assistance',
    desc: 'End-to-end home loan support with leading banks — SBI, HDFC, ICICI, and more — to secure the best rates for you.',
  },
];

const PROPERTIES = [
  {
    title: 'Luxury 3BHK at Navrangpura',
    type: '3 BHK Apartment',
    price: '₹1.85 Cr',
    area: '1,850 sq.ft',
    location: 'Near St. Xavier\'s College, Navrangpura',
    image: '/images/property-1.png',
    tags: ['Ready to Move', 'Parking', 'Gym'],
    featured: true,
  },
  {
    title: 'Premium 2BHK in Vastrapur',
    type: '2 BHK Apartment',
    price: '₹1.15 Cr',
    area: '1,250 sq.ft',
    location: 'Nr. ISKCON Temple, Vastrapur',
    image: '/images/property-2.png',
    tags: ['Semi-Furnished', 'Garden', 'Club House'],
    featured: false,
  },
  {
    title: 'Spacious 4BHK at SG Highway',
    type: '4 BHK Apartment',
    price: '₹2.75 Cr',
    area: '2,400 sq.ft',
    location: 'Bodakdev, SG Highway',
    image: '/images/property-3.png',
    tags: ['Under Construction', 'Pool', 'Smart Home'],
    featured: true,
  },
  {
    title: 'Modern 2BHK in Satellite',
    type: '2 BHK Apartment',
    price: '₹95 Lac',
    area: '1,100 sq.ft',
    location: 'Satellite, Ahmedabad',
    image: '/images/property-4.png',
    tags: ['Ready to Move', 'Terrace', 'Vastu'],
    featured: false,
  },
];

const TESTIMONIALS = [
  {
    name: 'Rajesh Patel',
    role: 'Business Owner, Navrangpura',
    text: 'AB Corporation helped me find the perfect commercial space for my office. Their understanding of Navrangpura\'s market is unmatched. Highly professional and transparent throughout the process.',
    rating: 5,
    initials: 'RP',
  },
  {
    name: 'Priya Shah',
    role: 'IT Professional, Vastrapur',
    text: 'We were first-time buyers and AB Corporation made the entire journey seamless. From shortlisting properties to loan assistance, they handled everything. Our 3BHK in Vastrapur is a dream come true!',
    rating: 5,
    initials: 'PS',
  },
  {
    name: 'Amit Desai',
    role: 'NRI Investor',
    text: 'Being based abroad, I needed someone trustworthy to manage my property investment in Ahmedabad. AB Corporation exceeded all expectations. Their RERA compliance support gave me complete peace of mind.',
    rating: 5,
    initials: 'AD',
  },
  {
    name: 'Meera Joshi',
    role: 'Doctor, SG Highway',
    text: 'What impressed me most was their patience and genuine care. They showed us 15+ properties over 3 weeks until we found our perfect home. No pressure, just honest advice. Truly the best in Ahmedabad.',
    rating: 5,
    initials: 'MJ',
  },
];

const AREAS = [
  'Navrangpura', 'Vastrapur', 'Satellite', 'Bodakdev', 'SG Highway',
  'Bopal', 'Thaltej', 'Maninagar', 'Paldi', 'Memnagar',
  'Prahlad Nagar', 'Makarba', 'Shilaj', 'Gota', 'Chandlodiya',
];

/* ───────────── ANIMATION VARIANTS ───────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

/* ───────────── SECTION WRAPPER ───────────── */
function Section({ children, id, className = '' }: { children: React.ReactNode; id?: string; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
    >
      {children}
    </motion.section>
  );
}

/* ───────────── NAVBAR ───────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = NAV_LINKS.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-black/5' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-base sm:text-lg font-bold tracking-tight text-foreground leading-none font-[family-name:var(--font-playfair)]">
                  {COMPANY.name}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Real Estate
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    activeSection === link.href.slice(1)
                      ? 'text-gold-dark'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-gold to-gold-dark rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a href="tel:+919426016334" className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-4 h-4" />
                <span className="font-medium">{COMPANY.phone}</span>
              </a>
              <a
                href="#contact"
                className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-charcoal to-charcoal-light text-cream rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-charcoal/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Book Consultation
              </a>
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute right-0 top-0 bottom-0 w-[280px] sm:w-72 bg-background shadow-2xl p-6 pt-20 overflow-y-auto"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="px-4 py-3 rounded-lg text-foreground hover:bg-secondary transition-colors font-medium text-base"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="mt-4 pt-4 border-t border-border space-y-1">
                  <a
                    href="tel:+919426016334"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gold-dark" />
                    <span className="font-medium text-sm">{COMPANY.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-sm">WhatsApp</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="mx-4 mt-3 flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-charcoal to-charcoal-light text-cream rounded-full text-sm font-semibold"
                  >
                    Book Consultation
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────────── HERO ───────────── */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Pre-compute particle positions to avoid hydration mismatch
  const particles = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 13) % 100}%`,
      top: `${(i * 53 + 7) % 100}%`,
      duration: 3 + (i % 5),
      delay: (i % 6),
    })),
  []);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/30" />
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute w-1 h-1 rounded-full bg-gold/30"
            style={{
              left: p.left,
              top: p.top,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <motion.div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 md:py-40" style={{ opacity }}>
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass mb-6 sm:mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-cream/90">Serving Ahmedabad Since 2010</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-4 sm:mb-6 font-[family-name:var(--font-playfair)]"
          >
            Find Your
            <span className="block text-gradient-gold">Dream Property</span>
            <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light mt-1 sm:mt-2 text-cream/80">
              in Ahmedabad
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-base sm:text-lg md:text-xl text-cream/70 max-w-xl mb-8 sm:mb-10 leading-relaxed"
          >
            From luxury apartments in Navrangpura to smart investments across Ahmedabad — 
            we turn your property dreams into addresses you can call home.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-gold to-gold-dark text-charcoal rounded-full font-bold text-sm sm:text-base hover:shadow-2xl hover:shadow-gold/30 transition-all duration-300 hover:-translate-y-1"
            >
              Get Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=Hi, I'm interested in properties in Ahmedabad. Please share available options.`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-cream border-2 border-cream/20 hover:border-cream/50 hover:bg-cream/10 transition-all duration-300"
            >
              <MessageSquare className="w-4 h-4 text-green-400" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            custom={4}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 pt-6 sm:pt-10 border-t border-cream/10"
          >
            {[
              { value: COMPANY.experience, label: 'Years Experience' },
              { value: COMPANY.clientsServed, label: 'Happy Clients' },
              { value: COMPANY.propertiesClosed, label: 'Properties Closed' },
              { value: `${COMPANY.satisfactionRate}%`, label: 'Satisfaction' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gold font-[family-name:var(--font-playfair)]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-cream/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator - hidden on small mobile */}
      <motion.div
        className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-gold"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────── ABOUT ───────────── */
function About() {
  return (
    <Section id="about" className="py-16 sm:py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 mb-4 sm:mb-6">
              <div className="h-px w-8 bg-gold" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark">Who We Are</span>
            </motion.div>

            <motion.h2 variants={fadeUp} custom={1} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight font-[family-name:var(--font-playfair)]">
              Ahmedabad&apos;s Most Trusted
              <span className="text-gradient-gold"> Real Estate Partner</span>
            </motion.h2>

            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              <strong className="text-foreground">AB Corporation</strong>, headquartered in the heart of 
              <strong className="text-foreground"> Navrangpura, Ahmedabad</strong>, has been a cornerstone 
              of the city&apos;s real estate landscape for over 15 years. We excel in addressing all aspects 
              of property consulting and real estate management.
            </motion.p>

            <motion.p variants={fadeUp} custom={3} className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-8 sm:mb-10">
              Our deep understanding of Ahmedabad&apos;s dynamic property market — from established 
              neighborhoods like Navrangpura and Vastrapur to emerging corridors along SG Highway 
              and Bopal — enables us to deliver exceptional value to every client.
            </motion.p>

            {/* Key Points */}
            <motion.div variants={fadeUp} custom={4} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
              {[
                'RERA Registered & Compliant',
                '150+ Active Property Listings',
                'Pan-Ahmedabad Coverage',
                'Free Property Valuation',
                'Home Loan Assistance',
                'Transparent No-Broker Deals',
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold-dark flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">{point}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUp} custom={5} className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 bg-gradient-to-r from-charcoal to-charcoal-light text-cream rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                Schedule a Visit
                <CalendarDays className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=Hi, I'd like to know more about AB Corporation's services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 border-2 border-border rounded-full font-semibold hover:border-gold hover:text-gold-dark transition-all duration-300"
              >
                <MessageSquare className="w-4 h-4" />
                Talk to Us
              </a>
            </motion.div>
          </div>

          {/* Right - Image + Card */}
          <motion.div variants={fadeUp} custom={2} className="relative order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
              <img
                src="/images/property-1.png"
                alt="Luxury property in Ahmedabad"
                className="w-full aspect-[16/10] sm:aspect-[4/5] lg:aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <div className="glass rounded-xl p-3 sm:p-5">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm sm:text-base">Justdial Verified</div>
                      <div className="text-cream/70 text-xs sm:text-sm">Premium Real Estate Agent</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-wrap">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-gold text-gold" />
                    ))}
                    <span className="text-cream/80 text-xs sm:text-sm ml-1">Rated 4.8/5 by 250+ clients</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge - repositioned for mobile */}
            <motion.div
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 md:-right-8 bg-gradient-to-br from-gold to-gold-dark text-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl animate-float"
              initial={{ scale: 0, rotate: -10 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-playfair)]">15+</div>
              <div className="text-[10px] sm:text-xs font-medium opacity-90">Years of Trust</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

/* ───────────── SERVICES ───────────── */
function Services() {
  return (
    <Section id="services" className="py-16 sm:py-24 md:py-32 bg-cream/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 mb-4 sm:mb-6">
            <div className="h-px w-8 bg-gold" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark">Our Expertise</span>
            <div className="h-px w-8 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 font-[family-name:var(--font-playfair)]">
            Complete Real Estate <span className="text-gradient-gold">Solutions</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-base sm:text-lg">
            From property search to possession — we handle every step of your real estate journey with expertise and care.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              className="group relative bg-background rounded-2xl p-5 sm:p-6 md:p-8 border border-border/50 hover:border-gold/30 transition-all duration-500 hover:shadow-xl hover:shadow-gold/5 hover:-translate-y-1"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 flex items-center justify-center mb-4 sm:mb-5 group-hover:from-gold/20 group-hover:to-gold/10 transition-colors duration-300">
                <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold-dark" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{service.desc}</p>
              <div className="mt-4 sm:mt-5 flex items-center gap-2 text-gold-dark text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ───────────── PROPERTIES ───────────── */
function Properties() {
  const [activeFilter, setActiveFilter] = useState('all');
  const filters = ['all', '2 BHK', '3 BHK', '4 BHK'];

  const filtered = activeFilter === 'all'
    ? PROPERTIES
    : PROPERTIES.filter(p => p.type.includes(activeFilter));

  return (
    <Section id="properties" className="py-16 sm:py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 mb-4 sm:mb-6">
              <div className="h-px w-8 bg-gold" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark">Featured Listings</span>
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground font-[family-name:var(--font-playfair)]">
              Handpicked <span className="text-gradient-gold">Properties</span>
            </motion.h2>
          </div>
          <motion.div variants={fadeUp} custom={2} className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 sm:overflow-visible">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 capitalize whitespace-nowrap flex-shrink-0 ${
                  activeFilter === f
                    ? 'bg-gradient-to-r from-charcoal to-charcoal-light text-cream shadow-lg'
                    : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80'
                }`}
              >
                {f}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((property, i) => (
              <motion.div
                key={property.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-background rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 transition-all duration-500 hover:shadow-xl hover:shadow-gold/5"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] sm:aspect-[16/10] overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                  {property.featured && (
                    <Badge className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-gold text-charcoal font-bold text-[10px] sm:text-xs">
                      <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" /> Featured
                    </Badge>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                    <div className="text-xl sm:text-2xl font-bold text-white font-[family-name:var(--font-playfair)]">{property.price}</div>
                    <div className="flex items-center gap-1 text-cream/80 text-xs sm:text-sm">
                      <MapPin className="w-3 h-3" />
                      {property.location}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 sm:p-5">
                  {/* Title and type - stacked on mobile, inline on desktop */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0 mb-3">
                    <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">{property.title}</h3>
                    <span className="text-[10px] sm:text-xs font-medium text-muted-foreground bg-secondary px-2.5 py-1 rounded-full self-start sm:ml-3">
                      {property.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                    <div className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      {property.area}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                    {property.tags.map(tag => (
                      <span key={tag} className="text-[10px] sm:text-xs font-medium text-foreground bg-secondary/80 px-2 sm:px-2.5 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}?text=Hi, I'm interested in: ${property.title} (${property.price}) at ${property.location}. Please share more details.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 bg-gradient-to-r from-charcoal to-charcoal-light text-cream rounded-xl font-semibold text-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Enquire Now
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Areas Served */}
        <motion.div variants={fadeUp} custom={5} className="mt-10 sm:mt-16 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">We serve properties across all major areas of Ahmedabad</p>
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {AREAS.map(area => (
              <span key={area} className="px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium text-muted-foreground bg-secondary rounded-full hover:bg-gold/10 hover:text-gold-dark transition-colors cursor-default">
                {area}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

/* ───────────── TESTIMONIALS ───────────── */
function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive(a => (a + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Section id="testimonials" className="py-16 sm:py-24 md:py-32 bg-charcoal text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 mb-4 sm:mb-6">
            <div className="h-px w-8 bg-gold" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-gold">Client Stories</span>
            <div className="h-px w-8 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white font-[family-name:var(--font-playfair)]">
            Trusted by <span className="text-gradient-gold">2500+ Families</span>
          </motion.h2>
        </div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto px-2 sm:px-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-12 border border-white/10"
            >
              <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-gold/40 mb-4 sm:mb-6" />
              <p className="text-base sm:text-lg md:text-xl text-cream/90 leading-relaxed mb-6 sm:mb-8">
                &ldquo;{TESTIMONIALS[active].text}&rdquo;
              </p>
              {/* Author info - stacked on mobile, row on desktop */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-charcoal font-bold text-base sm:text-lg flex-shrink-0">
                    {TESTIMONIALS[active].initials}
                  </div>
                  <div>
                    <div className="font-bold text-white text-base sm:text-lg">{TESTIMONIALS[active].name}</div>
                    <div className="text-cream/60 text-xs sm:text-sm">{TESTIMONIALS[active].role}</div>
                  </div>
                </div>
                <div className="flex gap-0.5 sm:ml-auto">
                  {[...Array(TESTIMONIALS[active].rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-gold text-gold" />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 sm:gap-3 mt-6 sm:mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? 'w-6 sm:w-8 bg-gold' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div variants={fadeUp} custom={3} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-20 pt-10 sm:pt-16 border-t border-white/10">
          {[
            { icon: Shield, label: 'RERA Certified' },
            { icon: Award, label: 'Justdial Verified' },
            { icon: Users, label: '2500+ Clients' },
            { icon: TrendingUp, label: '15+ Years' },
          ].map((badge, i) => (
            <div key={i} className="flex flex-col items-center gap-2 sm:gap-3 text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/5 flex items-center justify-center">
                <badge.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-cream/70">{badge.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

/* ───────────── LEAD FORM ───────────── */
function LeadForm() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get('name') as string,
      phone: data.get('phone') as string,
      email: data.get('email') as string,
      propertyType: data.get('propertyType') as string,
      budget: data.get('budget') as string,
      message: data.get('message') as string,
    };

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (result.success) {
        setSubmitted(true);
        toast({
          title: 'Consultation Booked!',
          description: 'Our expert will call you within 30 minutes.',
        });
      } else {
        toast({
          title: 'Oops!',
          description: result.error || 'Something went wrong. Please try again.',
          variant: 'destructive',
        });
      }
    } catch {
      toast({
        title: 'Error',
        description: 'Network error. Please check your connection and try again.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section id="contact" className="py-16 sm:py-24 md:py-32 bg-cream/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left - Info */}
          <div>
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 mb-4 sm:mb-6">
              <div className="h-px w-8 bg-gold" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark">Get Started</span>
            </motion.div>

            <motion.h2 variants={fadeUp} custom={1} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 font-[family-name:var(--font-playfair)]">
              Book Your <span className="text-gradient-gold">Free Consultation</span>
            </motion.h2>

            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 sm:mb-10">
              Whether you&apos;re buying, selling, or investing — our property experts in Navrangpura 
              are ready to help. Share your requirements and we&apos;ll get back to you within 30 minutes.
            </motion.p>

            {/* Contact Info Cards */}
            <motion.div variants={fadeUp} custom={3} className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
              <a href="tel:+919426016334" className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-background border border-border/50 hover:border-gold/30 transition-colors group">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors flex-shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm text-muted-foreground">Call Us</div>
                  <div className="font-semibold text-foreground text-sm sm:text-base">{COMPANY.phone}</div>
                </div>
              </a>

              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=Hi, I'm interested in properties in Ahmedabad.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-background border border-border/50 hover:border-green-200 transition-colors group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors flex-shrink-0">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-muted-foreground">WhatsApp</div>
                  <div className="font-semibold text-foreground text-sm sm:text-base">Chat Instantly</div>
                </div>
              </a>

              <div className="flex items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-background border border-border/50">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm text-muted-foreground">Visit Our Office</div>
                  <div className="font-semibold text-foreground text-xs sm:text-sm leading-snug">{COMPANY.address}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-background border border-border/50">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Working Hours</div>
                  <div className="font-semibold text-foreground text-sm sm:text-base">Mon–Sat: 9:00 AM – 8:00 PM</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right - Form */}
          <motion.div variants={fadeUp} custom={2}>
            <div className="bg-background rounded-2xl p-4 sm:p-6 md:p-8 border border-border/50 shadow-xl shadow-black/5">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onSubmit={handleSubmit}
                    className="space-y-4 sm:space-y-5"
                  >
                    <div className="text-center mb-4 sm:mb-6">
                      <h3 className="text-lg sm:text-xl font-bold text-foreground">Share Your Requirements</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1">We&apos;ll call you back within 30 minutes</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="name" className="text-sm">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Your name"
                          required
                          className="h-11 rounded-xl bg-secondary/50 border-border/50 focus:border-gold/50 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="phone" className="text-sm">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="10-digit mobile"
                          required
                          pattern="[6-9][0-9]{9}"
                          maxLength={10}
                          className="h-11 rounded-xl bg-secondary/50 border-border/50 focus:border-gold/50 text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="email" className="text-sm">Email (Optional)</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        className="h-11 rounded-xl bg-secondary/50 border-border/50 focus:border-gold/50 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="propertyType" className="text-sm">Property Type</Label>
                        <select
                          id="propertyType"
                          name="propertyType"
                          className="w-full h-11 px-3 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 appearance-none"
                        >
                          <option value="">Select type</option>
                          <option value="1 BHK">1 BHK</option>
                          <option value="2 BHK">2 BHK</option>
                          <option value="3 BHK">3 BHK</option>
                          <option value="4 BHK">4 BHK</option>
                          <option value="Villa/Bungalow">Villa / Bungalow</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Plot/Land">Plot / Land</option>
                        </select>
                      </div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="budget" className="text-sm">Budget Range</Label>
                        <select
                          id="budget"
                          name="budget"
                          className="w-full h-11 px-3 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/50 appearance-none"
                        >
                          <option value="">Select budget</option>
                          <option value="Under ₹50 Lac">Under ₹50 Lac</option>
                          <option value="₹50 Lac - ₹1 Cr">₹50 Lac – ₹1 Cr</option>
                          <option value="₹1 Cr - ₹2 Cr">₹1 Cr – ₹2 Cr</option>
                          <option value="₹2 Cr - ₹5 Cr">₹2 Cr – ₹5 Cr</option>
                          <option value="₹5 Cr+">₹5 Cr+</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="message" className="text-sm">Your Message (Optional)</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your requirements, preferred area, timeline, etc."
                        rows={3}
                        className="rounded-xl bg-secondary/50 border-border/50 focus:border-gold/50 resize-none text-sm"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-12 bg-gradient-to-r from-gold to-gold-dark text-charcoal rounded-xl font-bold text-base hover:shadow-lg hover:shadow-gold/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70"
                    >
                      {submitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="w-4 h-4" />
                          Get Free Consultation
                        </span>
                      )}
                    </Button>

                    <p className="text-[10px] sm:text-xs text-muted-foreground text-center">
                      By submitting, you agree to be contacted by AB Corporation. 
                      Your data is safe with us.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 sm:py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4 sm:mb-6"
                    >
                      <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
                    </motion.div>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-3">Thank You!</h3>
                    <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6 max-w-sm mx-auto">
                      Your consultation request has been received. Our property expert will call you within <strong>30 minutes</strong>.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
                      <a
                        href={`https://wa.me/${COMPANY.whatsapp}?text=Hi, I just submitted a consultation request on your website.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors text-sm"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Chat on WhatsApp Now
                      </a>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="px-5 sm:px-6 py-3 border border-border rounded-xl font-semibold hover:bg-secondary transition-colors text-sm"
                      >
                        Submit Another
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

/* ───────────── FOOTER ───────────── */
function Footer() {
  return (
    <footer className="bg-charcoal text-cream pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-8 sm:pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div>
                <div className="text-base sm:text-lg font-bold text-white font-[family-name:var(--font-playfair)]">{COMPANY.name}</div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-cream/50">Real Estate</div>
              </div>
            </div>
            <p className="text-cream/60 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
              Ahmedabad&apos;s most trusted real estate consultancy since 2010. 
              Expert property consulting for residential & commercial properties.
            </p>
            <div className="flex gap-2 sm:gap-3">
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-9 sm:h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-green-600 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="tel:+919426016334"
                className="w-9 h-9 sm:w-9 sm:h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="w-9 h-9 sm:w-9 sm:h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-red-600 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-sm sm:text-base mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream/60 hover:text-gold text-xs sm:text-sm transition-colors flex items-center gap-1">
                    <ChevronRight className="w-3 h-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white text-sm sm:text-base mb-3 sm:mb-4">Our Services</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {SERVICES.slice(0, 5).map((s, i) => (
                <li key={i}>
                  <a href="#services" className="text-cream/60 hover:text-gold text-xs sm:text-sm transition-colors flex items-center gap-1">
                    <ChevronRight className="w-3 h-3" />
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-bold text-white text-sm sm:text-base mb-3 sm:mb-4">Contact Us</h4>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-cream/60 text-xs sm:text-sm leading-relaxed">{COMPANY.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold flex-shrink-0" />
                <a href="tel:+919426016334" className="text-cream/60 hover:text-gold text-xs sm:text-sm transition-colors">
                  {COMPANY.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold flex-shrink-0" />
                <span className="text-cream/60 text-xs sm:text-sm">Mon–Sat: 9AM–8PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
          <p className="text-cream/40 text-xs sm:text-sm">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="text-cream/30 text-[10px] sm:text-xs text-center sm:text-right">
            RERA Registered | Justdial Verified | Gujarat Real Estate Regulatory Authority
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ───────────── FLOATING WHATSAPP BUTTON ───────────── */
function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          href={`https://wa.me/${COMPANY.whatsapp}?text=Hi, I'm interested in properties in Ahmedabad. Please share available options.`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-13 h-13 sm:w-14 sm:h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-600 hover:scale-110 transition-all duration-300 animate-pulse-glow"
          style={{
            '--tw-shadow-color': 'oklch(0.52 0.18 145 / 30%)',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          } as React.CSSProperties}
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/* ───────────── SCROLL TO TOP ───────────── */
function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br from-charcoal to-charcoal-light text-cream rounded-full flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' } as React.CSSProperties}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ───────────── MAIN PAGE ───────────── */
export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Properties />
      <Testimonials />
      <LeadForm />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </main>
  );
}
