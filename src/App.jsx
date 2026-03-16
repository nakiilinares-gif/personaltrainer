import React, { useState } from 'react';
import {
  Instagram,
  Mail,
  MessageCircle,
  Menu,
  X,
  Target,
  Zap,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Trophy,
  Heart,
  Dumbbell,
  Apple,
  CheckCircle2,
  Leaf,
  Camera,
  Quote
} from 'lucide-react';

// URLs de recursos
const LOGO_URL = "https://lh3.googleusercontent.com/d/1MMuaT-13lxdtzwUkGIQgNUOua6OYkLbm";
const FOTO_URL = "https://lh3.googleusercontent.com/d/1HzFWKQ0K-wX8--s_sLp2ikNlqEOSkqfJ";
const WHATSAPP_LINK = "https://wa.me/message/YONGDDTHAIDLP1";
const INSTAGRAM_LINK = "https://www.instagram.com/nakilinares";
const EMAIL = "nakiilinares@gmail.com";
const BRAND_SUBTITLE = "COACH & PERSONAL TRAINER WELLNESS";

const TRANSFORMACIONES = [
  {
    id: 1,
    nombre: "Proceso 1",
    tiempo: "Cambio Progresivo",
    imagen: "https://lh3.googleusercontent.com/d/1of7FsXjArsn9MSiMTwj2lKSgXd8Rk5pX",
    testimonio: "Disciplina y constancia reflejadas en resultados reales."
  },
  {
    id: 2,
    nombre: "Proceso 2",
    tiempo: "Evolución",
    imagen: "https://lh3.googleusercontent.com/d/1sMwQMQrSghgp3N4nt7aJvFNHPHpS0ccn",
    testimonio: "Transformación integral enfocada en salud y bienestar."
  },
  {
    id: 3,
    nombre: "Proceso 3",
    tiempo: "Resultados ECI",
    imagen: "https://lh3.googleusercontent.com/d/1hIMO3a25l1ZwV1xv1dQ4wAnlohf7yX3U",
    testimonio: "El poder de entrenar con intención y estructura."
  }
];

const CATEGORIAS_PROGRAMA = [
  {
    id: 'nutricion',
    titulo: "Nutrición Consciente",
    Icon: Apple,
    desc: "Aprende a nutrir tu cuerpo sin restricciones, enfocándote en alimentos reales que potencien tu energía y salud.",
    detalle: "Guía alimenticia personalizada, educación nutricional y recetas saludables."
  },
  {
    id: 'entrenamiento',
    titulo: "Planes de Entrenamiento",
    Icon: Dumbbell,
    desc: "Rutinas diseñadas bajo el método ECI para ganar fuerza, tono muscular y funcionalidad, adaptadas a tu nivel.",
    detalle: "Programación mensual, videos de técnica y seguimiento de progreso."
  },
  {
    id: 'progreso',
    titulo: "Evolución & Resultados",
    Icon: Camera,
    desc: "Mira el impacto real de la constancia. Galería de procesos y testimonios de transformación integral.",
    detalle: "Casos de éxito, cambios físicos y evolución de hábitos."
  },
  {
    id: 'wellness',
    titulo: "Wellness & Salud",
    Icon: Heart,
    desc: "Un enfoque holístico que combina movimiento, gestión del estrés y hábitos para un bienestar integral.",
    detalle: "Ideal para mantener un equilibrio mental y físico a largo plazo."
  }
];

export default function App() {
  const [view, setView] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', whatsapp: '' });
  const [status, setStatus] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('enviando');
    try {
      await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const messageText = `Hola Nakary! Mi nombre es ${formData.name}. Me gustaría recibir más información sobre tus servicios.\n\nMi correo: ${formData.email}\nMi WhatsApp: ${formData.whatsapp}`;
      const fullLink = `${WHATSAPP_LINK}?text=${encodeURIComponent(messageText)}`;
      window.open(fullLink, '_blank');
      setFormData({ name: '', email: '', whatsapp: '' });
      setStatus('exito');
      setTimeout(() => setStatus(''), 5000);
    } catch (error) {
      console.error("Error:", error);
      setStatus('error');
    }
  };

  const navigateToCategory = (id) => {
    if (id === 'nutricion') setView('nutricion-detalle');
    else if (id === 'progreso') setView('progreso-detalle');
    else if (id === 'entrenamiento' || id === 'wellness') {
      window.open(WHATSAPP_LINK, '_blank');
    }
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const Navbar = () => (
    <nav className="sticky top-0 z-[100] bg-[#FAF9F6]/80 backdrop-blur-md border-b border-[#E8E6E1]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button onClick={() => setView('home')}>
          <img src={LOGO_URL} alt="Logo" className="h-8 md:h-10 w-auto object-contain" />
        </button>

        <div className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase letter-spacing-xl">
          <button onClick={() => setView('home')} className={`hover:text-[#808B6B] transition-colors ${view === 'home' ? 'text-[#808B6B]' : ''}`}>Inicio</button>
          <button onClick={() => setView('categorias')} className={`hover:text-[#808B6B] transition-colors ${view === 'categorias' || view.includes('detalle') ? 'text-[#808B6B]' : ''}`}>Categorías</button>
          <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-[#808B6B] transition-colors">Instagram</a>
          <a href="#contacto" onClick={scrollToContact} className="bg-[#3A4333] text-white px-6 py-2.5 rounded-full hover:bg-[#808B6B] transition-all">Más Información</a>
        </div>

        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-6 flex flex-col gap-6">
          <button onClick={() => { setView('home'); setIsMenuOpen(false); }} className="text-left font-bold uppercase text-[10px]">Inicio</button>
          <button onClick={() => { setView('categorias'); setIsMenuOpen(false); }} className="text-left font-bold uppercase text-[10px]">Categorías</button>
          <a href={INSTAGRAM_LINK} className="flex items-center gap-3 text-sm font-medium"> <Instagram size={18} /> Instagram </a>
          <a href="#contacto" onClick={scrollToContact} className="bg-[#3A4333] text-white text-center py-4 rounded-xl font-bold uppercase text-[10px] letter-spacing-xl">Más Información</a>
        </div>
      )}
    </nav>
  );

  const NutricionDetalleView = () => (
    <div className="animate-in fade-in duration-700 bg-white min-h-screen">
      <section className="py-16 lg:py-24 px-6 max-w-4xl mx-auto">
        <button
          onClick={() => setView('categorias')}
          className="flex items-center gap-2 text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-12 hover:-translate-x-2 transition-transform"
        >
          <ArrowLeft size={16} /> Volver a Categorías
        </button>

        <div className="space-y-16">
          <header>
            <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-4">Categoría Especializada</p>
            <div className="flex items-center gap-4 text-[#808B6B] mb-6">
              <Leaf size={32} />
              <div className="h-px flex-1 bg-[#E8E6E1]"></div>
            </div>
            <h1 className="text-5xl md:text-7xl font-editorial text-[#1A1F16] mb-8">Nutrición <br /><span className="text-[#808B6B] italic font-light">Consciente</span></h1>
            <p className="text-xl text-[#5C664A] font-light leading-relaxed">
              No es una dieta, es un estilo de vida. La nutrición consciente se trata de reconectar con las señales de tu cuerpo, elegir alimentos que te nutran y disfrutar del proceso sin culpas.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-[#FAF9F6] p-10 rounded-[2.5rem] border border-[#E8E6E1]">
              <h3 className="text-2xl font-editorial mb-6 text-[#3A4333]">Pilares Fundamentales</h3>
              <ul className="space-y-6">
                {[
                  "Escucha a tu hambre real",
                  "Prioriza alimentos densos en nutrientes",
                  "Disfruta cada bocado con atención",
                  "Hidratación como base de energía",
                  "Flexibilidad, no restricción"
                ].map((pilar, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#808B6B] mt-1 flex-shrink-0" />
                    <span className="text-[#5C664A] font-light">{pilar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-editorial mb-4 text-[#3A4333]">¿Qué logramos juntas?</h3>
              <p className="text-[#5C664A] font-light mb-8 leading-relaxed">
                A través de mi guía, aprenderás a identificar qué alimentos funcionan mejor para TU metabolismo, mejorando tu digestión, tu piel y tus niveles de energía diarios.
              </p>
              <div className="h-px w-full bg-[#E8E6E1] mb-8"></div>
              <p className="text-sm font-bold uppercase letter-spacing-xl text-[#808B6B]">Enfoque Wellness</p>
            </div>
          </div>

          <div className="bg-[#3A4333] text-white p-12 rounded-[3rem] text-center relative overflow-hidden">
            <Sparkles className="absolute top-10 right-10 opacity-10" size={100} />
            <h3 className="text-3xl font-editorial mb-6">Transforma tu relación con la comida</h3>
            <p className="opacity-70 mb-10 max-w-lg mx-auto font-light italic">
              "Comer de forma consciente es un acto de amor propio que se refleja en cada célula de tu cuerpo."
            </p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#808B6B] text-white px-10 py-5 rounded-2xl font-bold text-[10px] uppercase letter-spacing-xl hover:scale-105 transition-all">
              Solicitar Guía Nutricional
            </a>
          </div>
        </div>
      </section>
    </div>
  );

  const ProgresoDetalleView = () => (
    <div className="animate-in fade-in duration-700 bg-[#FAF9F6] min-h-screen">
      <section className="py-16 lg:py-24 px-6 max-w-6xl mx-auto">
        <button
          onClick={() => setView('categorias')}
          className="flex items-center gap-2 text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-12 hover:-translate-x-2 transition-transform"
        >
          <ArrowLeft size={16} /> Volver a Categorías
        </button>

        <div className="mb-16">
          <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-4 flex items-center gap-2">
            <Trophy size={14} /> Categoría de Resultados
          </p>
          <h2 className="text-5xl md:text-7xl font-editorial text-[#1A1F16] mb-6">Evolución <br /><span className="text-[#808B6B] italic font-light">& Resultados</span></h2>
          <p className="text-lg text-[#5C664A] font-light max-w-2xl leading-relaxed">
            Estos no son solo cambios físicos; son testimonios de disciplina, amor propio y un compromiso inquebrantable con la salud integral.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TRANSFORMACIONES.map((item) => (
            <div key={item.id} className="group">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-white border border-[#E8E6E1] shadow-sm mb-6 transition-transform duration-500 group-hover:-translate-y-2">
                <img src={item.imagen} alt={item.nombre} className="w-full h-auto" />
                <div className="absolute top-6 left-6">
                  <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-black/5">
                    <span className="text-[10px] font-bold text-[#3A4333] uppercase letter-spacing-xl">{item.tiempo}</span>
                  </div>
                </div>
              </div>
              <div className="px-4 text-center">
                <Quote size={20} className="text-[#808B6B] mb-4 mx-auto opacity-30" />
                <p className="text-[#3A4333] italic font-light text-base leading-relaxed">
                  "{item.testimonio}"
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-white rounded-[3rem] border border-[#E8E6E1] text-center">
          <h3 className="text-3xl font-editorial mb-4 text-[#3A4333]">¿Lista para ser la próxima?</h3>
          <p className="text-[#5C664A] mb-8 max-w-md mx-auto font-light">Tu proceso comienza hoy. No busques perfección, busca progreso real.</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#3A4333] text-white px-10 py-5 rounded-2xl font-bold text-[10px] uppercase letter-spacing-xl hover:bg-[#808B6B] transition-all">Empezar Mi Cambio</a>
        </div>
      </section>
    </div>
  );

  const HomeView = () => (
    <>
      {/* Hero Section */}
      <section className="relative pt-16 lg:pt-32 pb-24 text-center px-6">
        <div className="max-w-4xl mx-auto animate-in fade-in duration-1000">
          <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-6">{BRAND_SUBTITLE}</p>
          <h1 className="text-5xl md:text-8xl font-editorial leading-[1.1] mb-8 text-[#1A1F16]">
            Diseña tu <br />
            <span className="text-[#808B6B] italic font-light">mejor versión</span>.
          </h1>
          <p className="text-sm md:text-lg font-light text-[#5C664A] mb-12 max-w-xl mx-auto opacity-70">
            Selecciona una categoría para comenzar tu transformación:
          </p>

          {/* Categorías Directas en el Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {CATEGORIAS_PROGRAMA.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigateToCategory(cat.id)}
                className="group flex flex-col items-center justify-center bg-white border border-[#E8E6E1] p-6 rounded-[2rem] hover:bg-[#3A4333] hover:border-[#3A4333] transition-all shadow-sm hover:shadow-xl hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-full bg-[#FAF9F6] flex items-center justify-center text-[#808B6B] mb-4 group-hover:bg-[#808B6B] group-hover:text-white transition-all">
                  <cat.Icon size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase letter-spacing-xl text-[#3A4333] group-hover:text-white transition-colors">
                  {cat.titulo}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-12">
            <button onClick={() => setView('categorias')} className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] hover:underline underline-offset-4">
              Ver todos los servicios
            </button>
          </div>
        </div>
      </section>

      {/* Filosofía */}
      <section className="relative py-24 lg:py-48 bg-white overflow-hidden border-y border-[#E8E6E1]">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 text-reveal relative z-30">
              <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-8">Mi Filosofía</p>
              <h2 className="text-4xl md:text-7xl font-editorial leading-tight text-[#1A1F16] mb-8">
                "No se trata de cambiar quién eres, sino de <br />
                <span className="text-[#808B6B] italic font-light lg:relative lg:z-30">liberar</span> a la mujer fuerte <br />
                que ya vive en ti."
              </h2>
              <div className="h-px w-20 bg-[#808B6B]/30 mb-8"></div>
              <p className="text-[#5C664A] text-base md:text-xl font-light max-w-xl leading-relaxed lg:pr-24">
                Creo en un enfoque donde la estética es el resultado natural de una salud óptima. Transformación sostenible, inteligente y empoderadora.
              </p>
            </div>

            <div className="lg:col-span-4 mt-12 lg:mt-0 flex justify-center items-center lg:block relative">
              <div className="image-overlap max-w-sm lg:max-w-none opacity-90">
                <img
                  src={FOTO_URL}
                  alt="Nakary Linares"
                  className="foto-blend w-full h-auto object-contain filter drop-shadow-[-20px_20px_50px_rgba(0,0,0,0.1)] animate-in fade-in zoom-in-95 duration-1000"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FAF9F6] -z-0 hidden lg:block"></div>
      </section>

      {/* MÉTODO ECI */}
      <section className="relative py-24 lg:py-32 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-4xl">
            <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-6">Metodología Propia</p>
            <h2 className="text-5xl md:text-7xl font-editorial text-[#1A1F16] mb-4">Método ECI</h2>
            <p className="text-xl md:text-2xl text-[#3A4333] font-light mb-16 italic border-l-2 border-[#808B6B] pl-6">
              Entrena con estructura, constancia e intención.
            </p>

            <div className="space-y-12">
              {[
                { icon: <Target size={24} />, title: "Estructura", desc: "Planificación basada en ciencia para que cada paso tenga un por qué y un objetivo claro." },
                { icon: <Zap size={24} />, title: "Constancia", desc: "El hábito como motor del cambio. Herramientas para mantener el ritmo sin sacrificar tu equilibrio." },
                { icon: <ShieldCheck size={24} />, title: "Intención", desc: "Entrenar con propósito. Conexión mente-músculo para maximizar cada sesión y cada resultado." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#808B6B] shadow-sm group-hover:bg-[#3A4333] group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">{item.title} <ChevronRight size={16} className="opacity-30" /></h3>
                    <p className="text-base text-[#5C664A] leading-relaxed max-w-2xl">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const CategoriasView = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="py-16 lg:py-24 px-6 bg-[#FAF9F6]">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => setView('home')}
            className="flex items-center gap-2 text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-12 hover:-translate-x-2 transition-transform"
          >
            <ArrowLeft size={16} /> Volver al Inicio
          </button>

          <div className="mb-12">
            <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-2 tracking-widest">Servicios Disponibles</p>
            <h2 className="text-5xl md:text-8xl font-editorial text-[#1A1F16] leading-none mb-6">Nuestras <br /><span className="text-[#808B6B] italic font-light">Categorías</span></h2>
          </div>

          <p className="text-[#5C664A] text-lg font-light mb-16 max-w-xl">
            Cada mujer es un mundo. Elige el camino que mejor se adapte a tu momento actual y a tus objetivos de vida.
          </p>

          <div className="grid gap-8">
            {CATEGORIAS_PROGRAMA.map((cat) => (
              <div key={cat.id} className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-[#E8E6E1] hover:border-[#808B6B] transition-colors group">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-16 h-16 bg-[#FAF9F6] rounded-2xl flex items-center justify-center text-[#808B6B] group-hover:bg-[#3A4333] group-hover:text-white transition-all">
                    <cat.Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[9px] font-bold uppercase text-[#808B6B] mb-2 tracking-widest">Categoría</p>
                    <h3 className="text-2xl md:text-3xl font-editorial text-[#1A1F16] mb-4">{cat.titulo}</h3>
                    <p className="text-[#5C664A] font-light text-lg mb-6 leading-relaxed">{cat.desc}</p>
                    <div className="p-6 bg-[#FAF9F6] rounded-2xl border border-[#E8E6E1]">
                      <p className="text-sm text-[#3A4333] font-medium opacity-80">{cat.detalle}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigateToCategory(cat.id)}
                    className="mt-6 md:mt-0 bg-[#3A4333] text-white p-5 rounded-2xl hover:bg-[#808B6B] transition-all flex items-center gap-2"
                  >
                    <span className="md:hidden text-[10px] font-bold uppercase">Ver más detalles</span>
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 p-12 bg-[#3A4333] rounded-[3rem] text-white text-center">
            <Trophy className="mx-auto mb-6 text-[#808B6B]" size={40} />
            <h3 className="text-3xl font-editorial mb-4">¿Dudas sobre cuál elegir?</h3>
            <p className="opacity-70 mb-8 max-w-md mx-auto font-light">Escríbeme y evaluamos juntas cuál es el punto de partida ideal para ti.</p>
            <a href={WHATSAPP_LINK} className="inline-block bg-[#808B6B] text-white px-8 py-4 rounded-xl font-bold text-[10px] uppercase letter-spacing-xl">Consulta Gratuita</a>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-light selection:bg-[#808B6B]/20 overflow-x-hidden">
      <Navbar />

      {view === 'home' && <HomeView />}
      {view === 'categorias' && <CategoriasView />}
      {view === 'nutricion-detalle' && <NutricionDetalleView />}
      {view === 'progreso-detalle' && <ProgresoDetalleView />}

      {/* Contacto (Compartido) */}
      <section id="contacto" className="py-24 px-6 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto bg-[#3A4333] rounded-[3rem] p-8 lg:p-20 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-6xl font-editorial mb-8 leading-tight">Más <br />información <br /><span className="opacity-40 italic">personalizada</span>.</h2>
              <div className="space-y-6">
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 hover:text-[#808B6B] transition-colors group">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#3A4333] transition-all"><Mail size={20} /></div>
                  <div><p className="text-[10px] font-bold uppercase letter-spacing-xl opacity-50">Email</p><p className="text-sm md:text-base font-medium">{EMAIL}</p></div>
                </a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-[#25D366] transition-colors group">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all"><MessageCircle size={20} /></div>
                  <div><p className="text-[10px] font-bold uppercase letter-spacing-xl opacity-50">WhatsApp</p><p className="text-sm md:text-base font-medium">Mensaje Directo</p></div>
                </a>
              </div>
            </div>

            <div className="lg:w-1/2 bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { label: "Nombre", type: "text", key: "name", placeholder: "Tu nombre completo" },
                  { label: "Email", type: "email", key: "email", placeholder: "ejemplo@correo.com" },
                  { label: "WhatsApp", type: "tel", key: "whatsapp", placeholder: "+58 412..." }
                ].map((field) => (
                  <div key={field.key} className="space-y-2">
                    <label className="text-[10px] font-bold uppercase opacity-40">{field.label}</label>
                    <input
                      type={field.type}
                      value={formData[field.key]}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      className="w-full bg-transparent border-b border-white/20 py-2 outline-none focus:border-[#808B6B] transition-colors"
                      required
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  disabled={status === 'enviando'}
                  className="w-full bg-white text-[#3A4333] py-5 rounded-xl font-bold uppercase text-[10px] letter-spacing-xl hover:bg-[#808B6B] hover:text-white transition-all duration-500 disabled:opacity-50"
                >
                  {status === 'enviando' ? 'Enviando...' : 'Solicitar Información'}
                </button>
                {status === 'exito' && <p className="text-xs text-[#808B6B] text-center font-bold animate-pulse">¡Redirigiendo a WhatsApp!</p>}
                {status === 'error' && <p className="text-xs text-red-400 text-center font-bold">Error al enviar. Intenta de nuevo.</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center bg-white border-t border-[#E8E6E1]">
        <img src={LOGO_URL} alt="Logo" className="h-6 mx-auto mb-6 opacity-20 grayscale" />
        <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#3A4333] mb-2 tracking-[0.3em]">{BRAND_SUBTITLE}</p>
        <p className="text-[9px] font-medium uppercase letter-spacing-xl text-[#A1A1A1] opacity-60">
          © {new Date().getFullYear()} NAKARY LINARES STUDIO
        </p>
      </footer>
    </div>
  );
}
