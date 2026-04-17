/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Wrench, 
  Settings, 
  Gauge, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X, 
  Star, 
  Mail, 
  ShieldCheck,
  Zap,
  Car
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Diferenciación', href: '#porque-nosotros' },
    { name: 'Opiniones', href: '#opiniones' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-secondary/95 backdrop-blur-md border-b-4 border-primary shadow-lg">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <span className="text-white font-extrabold text-2xl tracking-tighter">
              CAMPOS <span className="text-primary">AUTOSPORT</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-white hover:text-primary text-sm font-bold transition-colors tracking-widest uppercase"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-6">
              <span className="text-white text-sm font-bold tracking-tight">938 04 25 10</span>
              <a 
                href="tel:+34938042510" 
                className="bg-primary hover:bg-orange-600 text-white px-6 py-2 rounded font-bold text-sm transition-all transform hover:scale-105 active:scale-95"
              >
                PEDIR CITA ONLINE
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2 text-primary">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary border-b border-primary"
          >
            <div className="px-6 pt-4 pb-8 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-primary text-lg font-bold uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:+34938042510" 
                className="w-full bg-primary text-white px-6 py-4 rounded font-bold flex items-center justify-center gap-2 uppercase text-sm"
              >
                <Phone className="w-5 h-5" />
                LLAMAR AHORA
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="mb-12">
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className={`text-primary font-extrabold tracking-[0.2em] uppercase text-sm mb-3 block`}
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`text-4xl md:text-5xl font-black tracking-tight ${light ? 'text-white' : 'text-secondary'} uppercase`}
    >
      {children}
    </motion.h2>
  </div>
);

const ServiceCard = ({ icon: Icon, title, description, features }: { icon: any, title: string, description: string, features: string[] }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-lg border border-slate-200 shadow-md relative overflow-hidden group transition-shadow hover:shadow-xl"
  >
    <div className="mb-6 flex items-center justify-between">
      <div className="bg-background-polish p-4 border-l-4 border-primary">
        <Icon className="text-primary w-8 h-8" />
      </div>
    </div>
    <h3 className="text-lg font-extrabold mb-3 uppercase tracking-tight text-secondary">{title}</h3>
    <p className="text-gray-polish mb-6 leading-relaxed text-sm">
      {description}
    </p>
    <ul className="space-y-3">
      {features.map((f, i) => (
        <li key={i} className="flex items-start gap-2 text-xs font-semibold text-text-main uppercase tracking-tight">
          <div className="text-primary font-black mt-0.5">✓</div>
          <span>{f}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const TestimonialCard = ({ name, content, car }: { name: string, content: string, car: string }) => (
  <div className="bg-white p-6 rounded-lg border-l-4 border-primary shadow-sm">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-primary text-primary" />)}
    </div>
    <p className="text-slate-600 italic mb-6 leading-relaxed text-sm">"{content}"</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-xs">
        {name.charAt(0)}
      </div>
      <div>
        <p className="font-extrabold text-secondary uppercase text-xs tracking-widest">{name}</p>
        <p className="text-gray-polish text-[10px] font-bold uppercase">{car}</p>
      </div>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-2 group"
      >
        <span className="font-bold text-sm text-secondary group-hover:text-primary transition-colors tracking-tight uppercase">{question}</span>
        {isOpen ? <X className="w-4 h-4 text-primary" /> : <ChevronRight className="w-4 h-4 text-gray-polish" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="text-gray-polish text-xs mt-2 pb-2 leading-relaxed font-medium">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-background-polish font-sans text-text-main selection:bg-primary selection:text-white">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1486006920555-c77dcf18193b?q=80&w=2000&auto=format&fit=crop" 
            alt="Mechanic working on high performance car" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/90 via-secondary/70 to-secondary"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10 py-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="inline-block bg-primary text-white px-4 py-1 rounded text-[10px] font-extrabold uppercase tracking-widest mb-8">
              Tu taller mecánico en Igualada
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-none text-white tracking-tighter mb-8 uppercase">
              Precisión Mecánica,<br/><span className="text-primary italic">Confianza Total.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-12 leading-relaxed max-w-2xl font-medium">
              No somos solo mecánicos, somos especialistas en alargar la vida de tu motor. Recambios originales, diagnóstico avanzado y garantía certificada en cada reparación.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href="#contacto" 
                className="bg-primary hover:bg-orange-600 text-white px-10 py-5 rounded font-black text-base tracking-widest uppercase flex items-center justify-center gap-3 shadow-lg shadow-primary/20 transition-all active:scale-95"
              >
                SOLICITAR PRESUPUESTO
              </a>
              <div className="flex items-center gap-4 px-8 border-l-2 border-white/10 hidden sm:flex">
                <div className="bg-white/5 p-3 rounded-full">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                   <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Llámanos</p>
                   <p className="text-lg text-white font-black tracking-tight tracking-widest">938 04 25 10</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="servicios" className="py-24 px-6 sm:px-8 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-slate-200 pb-12">
            <SectionHeading subtitle="Especialidades">
              Servicios <span className="text-primary">Profesionales</span>
            </SectionHeading>
            <p className="text-gray-polish max-w-md text-sm leading-relaxed mb-4">
              Equipamiento tecnológico de última generación para garantizar que tu vehículo reciba el tratamiento más preciso del mercado.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              icon={Wrench}
              title="Mantenimiento"
              description="Revisiones preventivas exhaustivas para evitar averías mayores en el futuro."
              features={['Aceite y filtros', 'Revisión 40 puntos', 'Líquidos y correas']}
            />
            <ServiceCard 
              icon={Settings}
              title="Diagnosis"
              description="Detección precisa de fallos electrónicos mediante software especializado multimarca."
              features={['Escaneo de errores', 'Reset de servicios', 'Calibración sensores']}
            />
            <ServiceCard 
              icon={Gauge}
              title="Mecánica"
              description="Reparaciones estructurales y de rendimiento con componentes de primer nivel."
              features={['Frenos y discos', 'Embragues', 'Distribución']}
            />
            <ServiceCard 
              icon={ShieldCheck}
              title="Pre-ITV"
              description="Aseguramos que tu vehículo supere la inspección técnica sin sorpresas ni repeticiones."
              features={['Prueba emisiones', 'Alumbrado y seguridad', 'Apto a la primera']}
            />
          </div>
        </div>
      </section>

      {/* --- DIFFERENTIATION SECTION --- */}
      <section id="porque-nosotros" className="py-24 bg-secondary text-white relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-lg overflow-hidden border-2 border-white/5 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?q=80&w=1200&auto=format&fit=crop" 
                  alt="Professional mechanic workshop" 
                  className="w-full aspect-video object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <SectionHeading subtitle="Diferenciales" light>
                ¿Por qué <span className="text-primary tracking-tighter">Campos Autosport?</span>
              </SectionHeading>
              
              <ul className="space-y-6 mt-10">
                <li className="flex gap-5">
                  <div className="shrink-0 w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-white text-sm">01</div>
                  <div>
                    <h4 className="text-base font-extrabold uppercase tracking-tight mb-1">Presupuesto Cerrado</h4>
                    <p className="text-slate-400 text-sm">Sabrás el coste exacto antes de empezar. Sin sorpresas inesperadas en tu factura final.</p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="shrink-0 w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-white text-sm">02</div>
                  <div>
                    <h4 className="text-base font-extrabold uppercase tracking-tight mb-1">Recambios Premium</h4>
                    <p className="text-slate-400 text-sm">Solo marcas líderes (Bosch, Brembo, Castrol). Calidad y garantía en cada componente.</p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <div className="shrink-0 w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-white text-sm">03</div>
                  <div>
                    <h4 className="text-base font-extrabold uppercase tracking-tight mb-1">Coche de Sustitución</h4>
                    <p className="text-slate-400 text-sm">No te detengas. Disponemos de flota propia de cortesía mientras reparamos tu vehículo.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS & FAQ GRID --- */}
      <section className="py-24 bg-white px-6 sm:px-8 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Testimonials */}
            <div className="lg:col-span-2">
              <SectionHeading subtitle="Opiniones de clientes">
                Resultados que <span className="text-primary italic">Hablan</span>
              </SectionHeading>
              <div className="grid sm:grid-cols-2 gap-6">
                <TestimonialCard 
                  name="Joan M."
                  content="Trato impecable y profesionalidad de 10. Llevar el coche a Campos Autosport es saber que estás en buenas manos. Muy recomendables."
                  car="Igualada"
                />
                <TestimonialCard 
                  name="Carla P."
                  content="Rápidos y transparentes. Me explicaron cada detalle de la reparación antes de empezar. Un taller serio que da confianza."
                  car="Vilanova"
                />
              </div>
            </div>

            {/* Quick FAQ / Info */}
            <div className="bg-background-polish p-8 rounded-lg border border-slate-200">
              <h3 className="text-primary font-black uppercase text-sm tracking-widest mb-6">Preguntas Rápidas</h3>
              <div className="space-y-4">
                <FAQItem 
                  question="¿Ofrecéis garantía oficial?" 
                  answer="Sí, todas nuestras reparaciones cuentan con 12 meses de garantía en mano de obra y la garantía oficial del fabricante en piezas."
                />
                <FAQItem 
                  question="¿Trabajáis con seguros?" 
                  answer="Trabajamos con las principales compañías aseguradoras para facilitar los trámites de siniestros."
                />
                <FAQItem 
                  question="¿Es necesario cita previa?" 
                  answer="Recomendamos cita previa para garantizar la rapidez del servicio, aunque atendemos urgencias inmediatas según ocupación."
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- CONTACT & INFO --- */}
      <section id="contacto" className="py-24 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <SectionHeading subtitle="Ubicación y Contacto">
                Donde <span className="text-primary">Encontrarnos</span>
              </SectionHeading>
              
              <div className="grid sm:grid-cols-2 gap-10 mt-12">
                <div className="space-y-6">
                  <div>
                    <h5 className="font-extrabold text-secondary uppercase text-[10px] tracking-widest mb-2">Dirección</h5>
                    <p className="text-gray-polish text-sm font-bold">Carrer de Sant Joan Baptista, 14<br/>08700 Igualada, Barcelona</p>
                  </div>
                  <div>
                    <h5 className="font-extrabold text-secondary uppercase text-[10px] tracking-widest mb-2">Teléfono</h5>
                    <p className="text-primary text-xl font-black">938 04 25 10</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <h5 className="font-extrabold text-secondary uppercase text-[10px] tracking-widest mb-2">Horario Comercial</h5>
                    <p className="text-gray-polish text-sm font-bold leading-relaxed">
                      Lunes a Viernes<br/>
                      Mañana: 08:30 – 13:30<br/>
                      Tarde: 15:00 – 19:30
                    </p>
                  </div>
                  <div>
                    <h5 className="font-extrabold text-secondary uppercase text-[10px] tracking-widest mb-2">Soporte Express</h5>
                    <p className="text-gray-polish text-sm font-bold italic">info@camposautosport.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 bg-slate-200 min-h-[300px] rounded-lg relative overflow-hidden flex items-center justify-center border border-slate-300">
               <div className="absolute inset-0 bg-secondary/10 z-10"></div>
               <img 
                 src="https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?q=80&w=1200&auto=format&fit=crop" 
                 alt="Maps location" 
                 className="w-full h-full object-cover grayscale brightness-110"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute z-20 bg-white p-6 rounded shadow-2xl border border-slate-200 max-w-xs scale-90 sm:scale-100">
                 <div className="flex items-center gap-3 mb-2">
                    <MapPin className="text-primary w-5 h-5" />
                    <span className="font-black text-secondary text-base uppercase tracking-tight">Igualada</span>
                 </div>
                 <p className="text-gray-polish text-[10px] font-bold uppercase mb-4">Ubicación Estratégica</p>
                 <a href="https://maps.google.com" target="_blank" className="text-primary font-black text-xs uppercase underline tracking-widest">Abrir en navegación</a>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-secondary text-white py-12 px-6 sm:px-8 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-10">
          <div>
            <div className="mb-4">
              <span className="text-white font-extrabold text-xl tracking-tighter">
                CAMPOS <span className="text-primary italic">AUTOSPORT</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em]">Especialistas en mecánica de alta precisión</p>
          </div>

          <nav className="flex gap-10">
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Aviso Legal</span>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Privacidad</span>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Cookies</span>
          </nav>

          <div className="text-right">
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">© 2024 Campos Autosport</p>
             <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Igualada | Barcelona</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
