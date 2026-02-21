import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Star, 
  Instagram, 
  Linkedin, 
  Facebook,
  Building2,
  HardHat,
  Users,
  Clock
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { PROJECTS, Project } from './constants';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/#portfolio' },
    { name: 'Why Us', path: '/#why-us' },
    { name: 'Testimonials', path: '/#testimonials' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300",
      scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-primary flex items-center justify-center rounded-lg group-hover:bg-brand-accent transition-colors">
            <Building2 className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-xl leading-none tracking-tight">MEGHANA SINHA</span>
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-brand-accent">Constructions</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.path}
              className="text-sm font-medium hover:text-brand-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-brand-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-brand-accent transition-all"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-t border-gray-100 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium py-2 border-b border-gray-50"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="bg-brand-primary text-white px-6 py-3 rounded-xl text-center font-medium mt-4"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-brand-primary text-white pt-20 pb-10 px-6 md:px-12 lg:px-24">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-accent flex items-center justify-center rounded">
            <Building2 className="text-white w-5 h-5" />
          </div>
          <span className="font-serif font-bold text-xl tracking-tight">MEGHANA SINHA</span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">
          Building excellence since 2010. We specialize in luxury residential, commercial, and restoration projects across Bangalore.
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
            <Instagram size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
            <Facebook size={18} />
          </a>
        </div>
      </div>

      <div>
        <h4 className="font-serif text-lg mb-6">Quick Links</h4>
        <ul className="space-y-4 text-gray-400 text-sm">
          <li><a href="/" className="hover:text-brand-accent transition-colors">Home</a></li>
          <li><a href="#portfolio" className="hover:text-brand-accent transition-colors">Our Portfolio</a></li>
          <li><a href="#why-us" className="hover:text-brand-accent transition-colors">Why Choose Us</a></li>
          <li><a href="#testimonials" className="hover:text-brand-accent transition-colors">Testimonials</a></li>
          <li><a href="#contact" className="hover:text-brand-accent transition-colors">Contact Us</a></li>
        </ul>
      </div>

      <div>
        <h4 className="font-serif text-lg mb-6">Our Services</h4>
        <ul className="space-y-4 text-gray-400 text-sm">
          <li>Residential Construction</li>
          <li>Commercial Spaces</li>
          <li>Interior Design</li>
          <li>Project Management</li>
          <li>Heritage Restoration</li>
        </ul>
      </div>

      <div>
        <h4 className="font-serif text-lg mb-6">Contact Info</h4>
        <ul className="space-y-4 text-gray-400 text-sm">
          <li className="flex items-start gap-3">
            <MapPin size={18} className="text-brand-accent shrink-0" />
            <span>123, Prestige Tower, Residency Road, Bangalore, KA 560001</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={18} className="text-brand-accent shrink-0" />
            <span>+91 80 4567 8900</span>
          </li>
          <li className="flex items-center gap-3">
            <Mail size={18} className="text-brand-accent shrink-0" />
            <span>info@meghanasinha.com</span>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
      <p>© 2024 Meghana Sinha Constructions. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = () => {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const yText = useTransform(scrollY, [0, 500], [0, -100]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            style={{ y: yBg }}
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover opacity-60"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            style={{ y: yText, opacity: opacityText }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-brand-accent font-mono text-sm tracking-widest uppercase mb-4 block">Building the Future of Bangalore</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-[1.1]">
              Crafting <span className="italic">Spaces</span> That Inspire Excellence.
            </h1>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Meghana Sinha Constructions brings over a decade of expertise in delivering premium residential and commercial landmarks across India's Silicon Valley.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#portfolio" className="bg-brand-primary text-white px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-brand-accent transition-all group">
                View Our Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="border border-brand-primary text-brand-primary px-8 py-4 rounded-full font-medium flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all">
                Start a Project
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 right-6 md:right-12 hidden lg:flex gap-12">
          {[
            { label: 'Projects Completed', value: '150+' },
            { label: 'Years Experience', value: '14' },
            { label: 'Happy Clients', value: '200+' }
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-right"
            >
              <div className="text-3xl font-serif font-bold">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-brand-accent font-mono text-xs tracking-widest uppercase mb-2 block">Our Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-serif">Featured <span className="italic">Masterpieces</span></h2>
            </div>
            <p className="text-gray-500 max-w-md text-sm">
              Explore our diverse range of projects, from high-rise residential complexes to bespoke commercial spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Link to={`/project/${project.id}`}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="bg-white/90 backdrop-blur p-4 rounded-xl flex justify-between items-center">
                        <span className="font-medium text-sm">View Details</span>
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-brand-accent">{project.category}</span>
                      <span className="text-[10px] text-gray-400">{project.location}</span>
                    </div>
                    <h3 className="text-2xl font-serif group-hover:text-brand-accent transition-colors">{project.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="section-padding bg-brand-bg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800" 
                alt="Our team at work"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 bg-brand-primary text-white p-8 rounded-3xl hidden md:block">
              <div className="text-4xl font-serif mb-2">14+</div>
              <p className="text-sm text-gray-400">Years of delivering excellence in the construction industry.</p>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <span className="text-brand-accent font-mono text-xs tracking-widest uppercase mb-2 block">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Built on <span className="italic">Trust</span> & Integrity</h2>
              <p className="text-gray-600 leading-relaxed">
                At Meghana Sinha Constructions, we don't just build structures; we build relationships. Our commitment to quality, transparency, and timely delivery has made us a preferred choice for developers and homeowners in Bangalore.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: HardHat, title: 'Expert Engineering', desc: 'Our team consists of top-tier architects and structural engineers.' },
                { icon: Clock, title: 'Timely Delivery', desc: 'We pride ourselves on meeting deadlines without compromising quality.' },
                { icon: CheckCircle2, title: 'Quality Materials', desc: 'We use only premium, certified materials for every project.' },
                { icon: Users, title: 'Client Centric', desc: 'Your vision is our priority. We work closely with you at every step.' }
              ].map((item) => (
                <div key={item.title} className="space-y-3">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-accent shadow-sm">
                    <item.icon size={24} />
                  </div>
                  <h4 className="font-serif text-xl">{item.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-padding bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-accent font-mono text-xs tracking-widest uppercase mb-2 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif">What Our <span className="italic">Clients</span> Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Ananya Rao',
                role: 'Homeowner, Urban Heights',
                text: 'The attention to detail and the quality of finish at Urban Heights is exceptional. Meghana and her team were professional throughout the process.',
                rating: 5,
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
              },
              {
                name: 'Vikram Mehta',
                role: 'CEO, Tech Solutions',
                text: 'Building our corporate office with MSC was a breeze. They understood our requirements for a modern, collaborative space and delivered perfectly.',
                rating: 5,
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'
              },
              {
                name: 'Suresh Kumar',
                role: 'Developer',
                text: 'Reliability is hard to find in construction. MSC has consistently delivered high-quality work on time for multiple of our residential projects.',
                rating: 5,
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
              }
            ].map((t, i) => (
              <motion.div 
                key={t.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-brand-bg p-8 rounded-3xl space-y-6"
              >
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} className="fill-brand-accent text-brand-accent" />)}
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-serif font-bold">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-brand-accent font-mono text-xs tracking-widest uppercase mb-2 block">Contact Us</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8">Let's Build Your <span className="italic text-brand-accent">Vision</span> Together</h2>
            <p className="text-gray-400 mb-12 max-w-md">
              Ready to start your next project? Get in touch with us for a consultation and a detailed quote.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Visit Us</h4>
                  <p className="text-gray-400 text-sm">123, Prestige Tower, Residency Road, Bangalore, KA 560001</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Call Us</h4>
                  <p className="text-gray-400 text-sm">+91 80 4567 8900</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Email Us</h4>
                  <p className="text-gray-400 text-sm">info@meghanasinha.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 text-brand-primary">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                  <input type="text" className="w-full border-b border-gray-200 py-3 focus:border-brand-accent outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                  <input type="email" className="w-full border-b border-gray-200 py-3 focus:border-brand-accent outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Project Type</label>
                <select className="w-full border-b border-gray-200 py-3 focus:border-brand-accent outline-none transition-colors bg-transparent">
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Interior Design</option>
                  <option>Restoration</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message</label>
                <textarea rows={4} className="w-full border-b border-gray-200 py-3 focus:border-brand-accent outline-none transition-colors resize-none" placeholder="Tell us about your project..." />
              </div>
              <button className="w-full bg-brand-primary text-white py-4 rounded-xl font-medium hover:bg-brand-accent transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

const ProjectDetailPage = () => {
  const { id } = useLocation().pathname.split('/').pop() ? { id: useLocation().pathname.split('/').pop() } : { id: '' };
  const project = PROJECTS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) return <div className="h-screen flex items-center justify-center">Project not found</div>;

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-accent mb-12 transition-colors">
          <X size={16} /> Back to Projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          <div>
            <span className="text-brand-accent font-mono text-xs tracking-widest uppercase mb-4 block">{project.category} • {project.location}</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">{project.title}</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              {project.fullDescription}
            </p>

            <div className="grid grid-cols-3 gap-8 border-y border-gray-100 py-10">
              {project.stats.map(stat => (
                <div key={stat.label}>
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{stat.label}</div>
                  <div className="text-xl font-serif">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden aspect-[4/5]">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-serif mb-6">Key Features</h3>
            <ul className="space-y-4">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-600">
                  <CheckCircle2 size={18} className="text-brand-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2 space-y-8">
            <h3 className="text-2xl font-serif">Project Gallery</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100">
                <img src={`https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800`} className="w-full h-full object-cover" />
              </div>
              <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100">
                <img src={`https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800`} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/project/:id" element={<ProjectDetailPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
