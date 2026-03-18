import React, { useState, useEffect, useCallback } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithCustomToken,
  signInAnonymously,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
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
  Dumbbell,
  Apple,
  CheckCircle2,
  Camera,
  Globe,
  Users,
  ChevronDown,
  ClipboardList,
  TrendingUp,
} from 'lucide-react';

// --- Firebase setup ---
// Uses VITE_FIREBASE_CONFIG env var (JSON string) or falls back to null
let app = null;
let auth = null;
let db = null;
const appId = import.meta.env.VITE_APP_ID || 'default-app-id';

try {
  const configStr = import.meta.env.VITE_FIREBASE_CONFIG;
  if (configStr) {
    const firebaseConfig = JSON.parse(configStr);
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  }
} catch (err) {
  console.warn('Firebase no configurado:', err.message);
}

// --- Constants ---
const LOGO_URL =
  'https://lh3.googleusercontent.com/d/1MMuaT-13lxdtzwUkGIQgNUOua6OYkLbm';
const FOTO_URL =
  'https://lh3.googleusercontent.com/d/1HzFWKQ0K-wX8--s_sLp2ikNlqEOSkqfJ';
const WHATSAPP_LINK = 'https://wa.me/message/YONGDDTHAIDLP1';
const INSTAGRAM_LINK = 'https://www.instagram.com/nakilinares';
const EMAIL = 'nakiilinares@gmail.com';
const BRAND_SUBTITLE = 'COACH & PERSONAL TRAINER WELLNESS';

const TRANSFORMACIONES = [
  {
    id: 1,
    nombre: 'Proceso 1',
    tiempo: 'Cambio Progresivo',
    imagen:
      'https://lh3.googleusercontent.com/d/1of7FsXjArsn9MSiMTwj2lKSgXd8Rk5pX',
    testimonio:
      'Disciplina y constancia reflejadas en resultados reales.',
  },
  {
    id: 2,
    nombre: 'Proceso 2',
    tiempo: 'Evolución',
    imagen:
      'https://lh3.googleusercontent.com/d/1sMwQMQrSghgp3N4nt7aJvFNHPHpS0ccn',
    testimonio:
      'Transformación integral enfocada en salud y bienestar.',
  },
  {
    id: 3,
    nombre: 'Proceso 3',
    tiempo: 'Resultados ECI',
    imagen:
      'https://lh3.googleusercontent.com/d/1hIMO3a25l1ZwV1xv1dQ4wAnlohf7yX3U',
    testimonio:
      'El poder de entrenar con intención y estructura.',
  },
];

const CATEGORIAS_PROGRAMA = [
  {
    id: 'nutricion',
    titulo: 'Nutrición Consciente',
    Icon: Apple,
    desc: 'Aprende a nutrir tu cuerpo sin restricciones, enfocándote en alimentos reales que potencien tu energía y salud.',
    detalle:
      'Guía alimenticia personalizada, educación nutricional y recetas saludables.',
  },
  {
    id: 'entrenamiento',
    titulo: 'Planes de Entrenamiento',
    Icon: Dumbbell,
    desc: 'Servicios presenciales y online diseñados bajo el método ECI para resultados serios y guiados.',
    detalle:
      'Evaluación inicial, pesaje, seguimiento y planes personalizados.',
  },
  {
    id: 'progreso',
    titulo: 'Evolución & Resultados',
    Icon: Camera,
    desc: 'Mira el impacto real de la constancia. Galería de procesos y testimonios de transformación integral.',
    detalle: 'Casos de éxito, cambios físicos y evolución de hábitos.',
  },
];

// --- App ---
export default function App() {
  const [view, setView] = useState('home');
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    interest: 'Entrenamiento Presencial',
  });
  const [status, setStatus] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Firebase auth (only when configured)
  const authenticate = useCallback(async (retries = 3, delay = 1000) => {
    if (!auth) return;
    try {
      const token = import.meta.env.VITE_INITIAL_AUTH_TOKEN;
      if (token) {
        await signInWithCustomToken(auth, token);
      } else {
        await signInAnonymously(auth);
      }
    } catch (error) {
      if (retries > 0) {
        await new Promise((r) => setTimeout(r, delay));
        return authenticate(retries - 1, delay * 2);
      }
      console.warn('Auth failed:', error.message);
    }
  }, []);

  useEffect(() => {
    if (!auth) return;
    authenticate();
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, [authenticate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('enviando');

    // Try saving to Firestore if available
    try {
      if (db && user) {
        const contactRef = collection(
          db,
          'artifacts',
          appId,
          'public',
          'data',
          'asesorias'
        );
        await addDoc(contactRef, {
          name: formData.name,
          email: formData.email,
          whatsapp: formData.whatsapp,
          interest: formData.interest,
          userId: user.uid,
          createdAt: serverTimestamp(),
        });
      }
    } catch (error) {
      console.error('Error guardando en Firestore:', error);
    }

    // Always redirect to WhatsApp
    const messageText = `¡Hola Nakary! 👋 Mi nombre es ${formData.name}. Estoy interesada en tu servicio de: *${formData.interest}*.\n\n📧 Mi correo: ${formData.email}\n📱 Mi WhatsApp: ${formData.whatsapp}`;
    const fullLink = `${WHATSAPP_LINK}?text=${encodeURIComponent(messageText)}`;
    window.open(fullLink, '_blank');

    setFormData({
      name: '',
      email: '',
      whatsapp: '',
      interest: 'Entrenamiento Presencial',
    });
    setStatus('exito');
    setTimeout(() => setStatus(''), 5000);
  };

  const navigateToCategory = (id) => {
    if (id === 'nutricion') setView('nutricion-detalle');
    else if (id === 'entrenamiento') setView('entrenamiento-detalle');
    else if (id === 'progreso') setView('progreso-detalle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goTo = (v) => {
    setView(v);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Navbar ---
  const Navbar = () => (
    <nav className="sticky top-0 z-[100] bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E8E6E1]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button onClick={() => goTo('home')} className="flex-shrink-0">
          <img
            src={LOGO_URL}
            alt="Nakary Linares"
            className="h-8 md:h-10 w-auto object-contain"
          />
        </button>

        <div className="hidden md:flex items-center gap-6 text-[10px] font-bold uppercase letter-spacing-xl">
          <button
            onClick={() => goTo('home')}
            className={`hover:text-[#808B6B] transition-colors ${view === 'home' ? 'text-[#808B6B]' : ''}`}
          >
            Inicio
          </button>
          <button
            onClick={() => goTo('categorias')}
            className={`hover:text-[#808B6B] transition-colors ${view === 'categorias' || view.includes('detalle') ? 'text-[#808B6B]' : ''}`}
          >
            Categorías
          </button>
          <a
            href={INSTAGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#808B6B] transition-colors"
          >
            Instagram
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#25D366] transition-colors"
          >
            <MessageCircle size={14} /> WhatsApp
          </a>
          <a
            href="#contacto"
            className="bg-[#3A4333] text-white px-6 py-2.5 rounded-full hover:bg-[#808B6B] transition-all"
          >
            Más Información
          </a>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menú"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-6 flex flex-col gap-6">
          <button
            onClick={() => goTo('home')}
            className="text-left font-bold uppercase text-[10px]"
          >
            Inicio
          </button>
          <button
            onClick={() => goTo('categorias')}
            className="text-left font-bold uppercase text-[10px]"
          >
            Categorías
          </button>
          <a
            href={INSTAGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm font-medium"
          >
            <Instagram size={18} /> Instagram
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm font-medium"
          >
            <MessageCircle size={18} /> WhatsApp
          </a>
          <a
            href="#contacto"
            onClick={() => setIsMenuOpen(false)}
            className="bg-[#3A4333] text-white text-center py-4 rounded-xl font-bold uppercase text-[10px] letter-spacing-xl"
          >
            Más Información
          </a>
        </div>
      )}
    </nav>
  );

  // --- Home ---
  const HomeView = () => (
    <>
      <section className="relative pt-16 lg:pt-32 pb-24 text-center px-6">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-6">
            {BRAND_SUBTITLE}
          </p>
          <h1 className="text-5xl md:text-8xl font-editorial leading-[1.1] mb-8 text-[#1A1F16]">
            Diseña tu <br />
            <span className="text-[#808B6B] italic font-light">
              mejor versión
            </span>
            .
          </h1>
          <p className="text-sm md:text-lg font-light text-[#5C664A] mb-12 max-w-xl mx-auto opacity-70">
            Selecciona una categoría para comenzar tu transformación:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {CATEGORIAS_PROGRAMA.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigateToCategory(cat.id)}
                className="group flex flex-col items-center justify-center bg-white border border-[#E8E6E1] p-8 rounded-[2rem] hover:bg-[#3A4333] hover:border-[#3A4333] transition-all shadow-sm hover:shadow-xl hover:-translate-y-1"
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
        </div>
      </section>

      {/* Filosofía */}
      <section className="py-24 bg-white border-y border-[#E8E6E1]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="w-full flex justify-center lg:justify-end">
              <div className="w-full max-w-md aspect-[4/5] overflow-hidden rounded-[2rem]">
                <img
                  src={FOTO_URL}
                  alt="Nakary Linares"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-6">
                  Mi Filosofía
                </p>
                <h2 className="text-4xl md:text-6xl font-editorial leading-tight text-[#1A1F16] mb-8">
                  &ldquo;No se trata de cambiar quién eres, sino de{' '}
                  <br />
                  <span className="text-[#808B6B] italic font-light">
                    liberar
                  </span>{' '}
                  a la mujer fuerte que ya vive en ti.&rdquo;
                </h2>
                <div className="h-px w-20 bg-[#808B6B]/30 mb-8"></div>
                <p className="text-[#5C664A] text-lg font-light leading-relaxed">
                  Creo en un enfoque donde la estética es el resultado
                  natural de una salud óptima. Mi compromiso es guiarte
                  hacia una transformación sostenible, inteligente y
                  profundamente empoderadora.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1 p-6 bg-[#FAF9F6] rounded-2xl border border-[#E8E6E1]">
                  <p className="text-2xl font-editorial text-[#3A4333] mb-2">
                    100%
                  </p>
                  <p className="text-[10px] font-bold uppercase text-[#808B6B] letter-spacing-xl">
                    Compromiso
                  </p>
                </div>
                <div className="flex-1 p-6 bg-[#FAF9F6] rounded-2xl border border-[#E8E6E1]">
                  <p className="text-2xl font-editorial text-[#3A4333] mb-2">
                    +Resultados
                  </p>
                  <p className="text-[10px] font-bold uppercase text-[#808B6B] letter-spacing-xl">
                    Método ECI
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Método ECI */}
      <section className="relative py-24 lg:py-32 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-4xl">
            <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-6">
              Metodología Propia
            </p>
            <h2 className="text-5xl md:text-7xl font-editorial text-[#1A1F16] mb-4">
              Método ECI
            </h2>
            <p className="text-xl md:text-2xl text-[#3A4333] font-light mb-16 italic border-l-2 border-[#808B6B] pl-6">
              Entrena con estructura, constancia e intención.
            </p>

            <div className="space-y-12">
              {[
                {
                  icon: <Target size={24} />,
                  title: 'Estructura',
                  desc: 'Planificación basada en ciencia para que cada paso tenga un por qué y un objetivo claro.',
                },
                {
                  icon: <Zap size={24} />,
                  title: 'Constancia',
                  desc: 'El hábito como motor del cambio. Herramientas para mantener el ritmo sin sacrificar tu equilibrio.',
                },
                {
                  icon: <ShieldCheck size={24} />,
                  title: 'Intención',
                  desc: 'Entrenar con propósito. Conexión mente-músculo para maximizar cada sesión y cada resultado.',
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#808B6B] shadow-sm group-hover:bg-[#3A4333] group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                      {item.title}{' '}
                      <ChevronRight
                        size={16}
                        className="opacity-30"
                      />
                    </h3>
                    <p className="text-base text-[#5C664A] leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );

  // --- Categorías ---
  const CategoriasView = () => (
    <div className="animate-fade-in bg-[#FAF9F6] py-16 lg:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <button
          onClick={() => goTo('home')}
          className="flex items-center gap-2 text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-12 hover:-translate-x-2 transition-transform"
        >
          <ArrowLeft size={16} /> Volver al Inicio
        </button>
        <h2 className="text-5xl md:text-8xl font-editorial text-[#1A1F16] mb-12">
          Categorías
        </h2>
        <div className="grid gap-8">
          {CATEGORIAS_PROGRAMA.map((cat) => (
            <div
              key={cat.id}
              className="bg-white p-8 rounded-[2.5rem] border border-[#E8E6E1] flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="w-16 h-16 bg-[#FAF9F6] rounded-2xl flex items-center justify-center text-[#808B6B]">
                <cat.Icon size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-editorial mb-4">
                  {cat.titulo}
                </h3>
                <p className="text-[#5C664A] mb-6">{cat.desc}</p>
                <button
                  onClick={() => navigateToCategory(cat.id)}
                  className="bg-[#3A4333] text-white px-8 py-3 rounded-xl font-bold uppercase text-[10px] letter-spacing-xl hover:bg-[#808B6B] transition-all"
                >
                  Ver Más
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // --- Nutrición Detalle ---
  const NutricionDetalleView = () => (
    <div className="py-24 px-6 bg-white max-w-4xl mx-auto animate-fade-in">
      <button
        onClick={() => goTo('categorias')}
        className="flex items-center gap-2 text-[10px] font-bold uppercase text-[#808B6B] mb-12"
      >
        <ArrowLeft size={16} /> Volver
      </button>
      <h1 className="text-5xl md:text-7xl font-editorial mb-8">
        Nutrición{' '}
        <span className="italic font-light text-[#808B6B]">
          Consciente
        </span>
      </h1>
      <p className="text-xl font-light text-[#5C664A] mb-12 leading-relaxed">
        Enfoque en salud y relación positiva con la comida.
      </p>
      <div className="bg-[#FAF9F6] p-10 rounded-[2.5rem] border border-[#E8E6E1]">
        <h3 className="text-2xl font-editorial mb-6">
          ¿Qué incluye?
        </h3>
        <ul className="space-y-4">
          {[
            'Guía personalizada',
            'Educación nutricional',
            'Recetas sugeridas',
          ].map((li, i) => (
            <li key={i} className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-[#808B6B]" />{' '}
              {li}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  // --- Entrenamiento Detalle ---
  const EntrenamientoDetalleView = () => (
    <div className="py-24 px-6 bg-white max-w-6xl mx-auto animate-fade-in">
      <button
        onClick={() => goTo('categorias')}
        className="flex items-center gap-2 text-[10px] font-bold uppercase text-[#808B6B] mb-12"
      >
        <ArrowLeft size={16} /> Volver
      </button>
      <div className="text-center mb-16">
        <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#808B6B] mb-4">
          Elige tu modalidad
        </p>
        <h1 className="text-5xl md:text-8xl font-editorial">
          Nuestros{' '}
          <span className="italic font-light text-[#808B6B]">
            Planes
          </span>
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Plan Presencial */}
        <div className="bg-[#FAF9F6] p-8 md:p-12 rounded-[3.5rem] border border-[#E8E6E1] flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-[#808B6B]/10 group-hover:text-[#808B6B]/20 transition-colors">
            <Users size={120} strokeWidth={1} />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-[#3A4333] text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Sede Valencia
              </span>
            </div>
            <h3 className="text-3xl font-editorial mb-2">
              Entrenamiento Presencial
            </h3>
            <p className="text-sm text-[#5C664A] mb-8 opacity-70">
              Acompañamiento directo y corrección técnica en tiempo
              real.
            </p>

            <div className="flex items-baseline gap-2 mb-10">
              <span className="text-5xl font-editorial text-[#3A4333]">
                60€
              </span>
              <span className="text-sm font-bold uppercase text-[#808B6B] tracking-widest">
                / Mes
              </span>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <p className="text-[10px] font-bold uppercase text-[#808B6B] mb-4 tracking-[0.2em] flex items-center gap-2">
                  <ClipboardList size={14} /> Metodología Incluida
                </p>
                <ul className="space-y-4">
                  {[
                    'Asistencia 5 días a la semana',
                    'Evaluación antropométrica inicial',
                    'Pesaje y control de medidas mensual',
                    'Corrección de postura y técnica ECI',
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-[#3A4333]"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#808B6B] mt-0.5 flex-shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-white/50 rounded-2xl border border-[#E8E6E1]">
                <p className="text-[10px] font-bold uppercase text-[#3A4333] mb-3 opacity-40">
                  Ideal para:
                </p>
                <p className="text-sm font-light italic leading-relaxed text-[#5C664A]">
                  Mujeres que buscan máxima disciplina, motivación
                  grupal y supervisión constante para evitar lesiones y
                  asegurar resultados.
                </p>
              </div>
            </div>

            <a
              href="#contacto"
              className="mt-auto block w-full text-center bg-[#3A4333] text-white py-5 rounded-2xl font-bold uppercase text-[11px] letter-spacing-xl hover:bg-[#808B6B] transition-all shadow-lg shadow-[#3A4333]/10"
            >
              Quiero Empezar Presencial
            </a>
          </div>
        </div>

        {/* Plan Online */}
        <div className="bg-white p-8 md:p-12 rounded-[3.5rem] border border-[#E8E6E1] flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-[#808B6B]/10 group-hover:text-[#808B6B]/20 transition-colors">
            <Globe size={120} strokeWidth={1} />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-[#FAF9F6] text-[#808B6B] border border-[#E8E6E1] text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Sin Fronteras
              </span>
            </div>
            <h3 className="text-3xl font-editorial mb-2">
              Asesoría Online
            </h3>
            <p className="text-sm text-[#5C664A] mb-8 opacity-70">
              Entrena desde donde estés con una estructura profesional.
            </p>

            <div className="flex items-baseline gap-2 mb-10">
              <span className="text-5xl font-editorial text-[#3A4333]">
                25€
              </span>
              <span className="text-sm font-bold uppercase text-[#808B6B] tracking-widest">
                / Mes
              </span>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <p className="text-[10px] font-bold uppercase text-[#808B6B] mb-4 tracking-[0.2em] flex items-center gap-2">
                  <TrendingUp size={14} /> Soporte & Herramientas
                </p>
                <ul className="space-y-4">
                  {[
                    'Plan de entrenamiento vía WhatsApp',
                    'Guía de ejercicios con videos/fotos',
                    'Check-in semanal de progresos',
                    'Resolución de dudas técnica online',
                    'Adaptación del plan a tu espacio/equipo',
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-[#3A4333]"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#808B6B] mt-0.5 flex-shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-[#FAF9F6] rounded-2xl border border-[#E8E6E1]">
                <p className="text-[10px] font-bold uppercase text-[#3A4333] mb-3 opacity-40">
                  Ideal para:
                </p>
                <p className="text-sm font-light italic leading-relaxed text-[#5C664A]">
                  Personas con horarios rotativos o que viajan mucho,
                  que ya tienen una base de disciplina pero necesitan un
                  plan experto para avanzar.
                </p>
              </div>
            </div>

            <a
              href="#contacto"
              className="mt-auto block w-full text-center border-2 border-[#3A4333] text-[#3A4333] py-5 rounded-2xl font-bold uppercase text-[11px] letter-spacing-xl hover:bg-[#3A4333] hover:text-white transition-all"
            >
              Solicitar Plan Online
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  // --- Progreso Detalle ---
  const ProgresoDetalleView = () => (
    <div className="py-24 px-6 bg-[#FAF9F6] max-w-6xl mx-auto animate-fade-in">
      <button
        onClick={() => goTo('categorias')}
        className="flex items-center gap-2 text-[10px] font-bold uppercase text-[#808B6B] mb-12"
      >
        <ArrowLeft size={16} /> Volver
      </button>
      <h2 className="text-5xl md:text-7xl font-editorial mb-16">
        Evolución
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {TRANSFORMACIONES.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-[2.5rem] overflow-hidden border border-[#E8E6E1]"
          >
            <img
              src={t.imagen}
              alt={t.nombre}
              className="w-full grayscale hover:grayscale-0 transition-all duration-500"
            />
            <div className="p-6">
              <p className="text-sm italic opacity-70">
                &ldquo;{t.testimonio}&rdquo;
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // --- Render ---
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-light selection:bg-[#808B6B]/20">
      <Navbar />

      {view === 'home' && <HomeView />}
      {view === 'categorias' && <CategoriasView />}
      {view === 'nutricion-detalle' && <NutricionDetalleView />}
      {view === 'progreso-detalle' && <ProgresoDetalleView />}
      {view === 'entrenamiento-detalle' && <EntrenamientoDetalleView />}

      {/* Contacto */}
      <section id="contacto" className="py-24 px-6 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto bg-[#3A4333] rounded-[3rem] p-8 lg:p-20 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-6xl font-editorial mb-8 leading-tight">
                Más <br />
                información <br />
                <span className="opacity-40 italic">
                  personalizada
                </span>
                .
              </h2>
              <p className="text-lg opacity-60 mb-12 font-light">
                Completa los datos y cuéntanos en qué plan estás
                interesada para comenzar tu proceso.
              </p>

              <div className="space-y-6">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-4 hover:text-[#808B6B] transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#3A4333] transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase letter-spacing-xl opacity-50">
                      Email
                    </p>
                    <p className="text-sm md:text-base font-medium">
                      {EMAIL}
                    </p>
                  </div>
                </a>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-[#25D366] transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase letter-spacing-xl opacity-50">
                      WhatsApp
                    </p>
                    <p className="text-sm md:text-base font-medium">
                      Asesoría Directa
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:w-1/2 bg-white/5 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase opacity-40 tracking-widest">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="¿Cómo te llamas?"
                    className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-[#808B6B] transition-colors placeholder:text-white/20"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase opacity-40 tracking-widest">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      placeholder="tu@correo.com"
                      className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-[#808B6B] transition-colors placeholder:text-white/20"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase opacity-40 tracking-widest">
                      WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          whatsapp: e.target.value,
                        })
                      }
                      placeholder="+58 412..."
                      className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-[#808B6B] transition-colors placeholder:text-white/20"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase opacity-40 tracking-widest">
                    ¿Qué plan te interesa?
                  </label>
                  <div className="relative">
                    <select
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          interest: e.target.value,
                        })
                      }
                      className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-[#808B6B] transition-colors appearance-none cursor-pointer"
                    >
                      <option className="text-black" value="Entrenamiento Presencial">
                        Entrenamiento Presencial
                      </option>
                      <option className="text-black" value="Asesoría Online">
                        Asesoría Online
                      </option>
                      <option className="text-black" value="Nutrición Consciente">
                        Nutrición Consciente
                      </option>
                      <option className="text-black" value="Combo Completo">
                        Combo (Entrenamiento + Nutrición)
                      </option>
                    </select>
                    <ChevronDown
                      className="absolute right-0 top-1/2 -translate-y-1/2 opacity-30 pointer-events-none"
                      size={16}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'enviando'}
                  className="w-full bg-[#808B6B] text-white py-5 rounded-2xl font-bold uppercase text-[10px] letter-spacing-xl hover:bg-white hover:text-[#3A4333] transition-all duration-500 disabled:opacity-50"
                >
                  {status === 'enviando'
                    ? 'Enviando...'
                    : 'Solicitar y Enviar a WhatsApp'}
                </button>
                {status === 'exito' && (
                  <p className="text-xs text-[#808B6B] text-center font-bold animate-pulse">
                    ¡Redirigiendo a WhatsApp!
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-[#E8E6E1]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <img
            src={LOGO_URL}
            alt="Nakary Linares"
            className="h-6 mb-8 opacity-20 grayscale"
          />

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 mb-8">
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[10px] font-bold uppercase letter-spacing-xl text-[#3A4333] hover:text-[#808B6B] transition-colors"
            >
              <Instagram size={14} /> Instagram
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[10px] font-bold uppercase letter-spacing-xl text-[#3A4333] hover:text-[#25D366] transition-colors"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
            <p className="text-[10px] font-bold uppercase letter-spacing-xl text-[#3A4333] tracking-[0.3em]">
              {BRAND_SUBTITLE}
            </p>
          </div>

          <p className="text-[9px] font-medium uppercase letter-spacing-xl text-[#A1A1A1] opacity-60">
            © {new Date().getFullYear()} Todos los derechos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}
