import Link from 'next/link';
import { MapPin, Calendar, Shield, Star, Search, CheckCircle, Zap } from 'lucide-react';

/* ─── SVG sport illustrations ─── */

function FutbolIllustration() {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="200" height="140" fill="#15803d" />
      <rect x="0"   y="0" width="40" height="140" fill="#166534" fillOpacity="0.5" />
      <rect x="80"  y="0" width="40" height="140" fill="#166534" fillOpacity="0.5" />
      <rect x="160" y="0" width="40" height="140" fill="#166534" fillOpacity="0.5" />
      <circle cx="100" cy="70" r="48" stroke="white" strokeWidth="1.5" strokeOpacity="0.25" />
      <circle cx="100" cy="70" r="2"  fill="white" fillOpacity="0.4" />
      {/* ball */}
      <circle cx="100" cy="70" r="28" fill="white" stroke="#d1d5db" strokeWidth="0.5" />
      <polygon points="100,50 116,61 110,80 90,80 84,61" fill="#111827" />
      <line x1="100" y1="50" x2="93"  y2="33"  stroke="#111827" strokeWidth="1.5" />
      <line x1="116" y1="61" x2="133" y2="54"  stroke="#111827" strokeWidth="1.5" />
      <line x1="110" y1="80" x2="122" y2="95"  stroke="#111827" strokeWidth="1.5" />
      <line x1="90"  y1="80" x2="78"  y2="95"  stroke="#111827" strokeWidth="1.5" />
      <line x1="84"  y1="61" x2="67"  y2="54"  stroke="#111827" strokeWidth="1.5" />
    </svg>
  );
}

function TenisIllustration() {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="200" height="140" fill="#c2410c" />
      {/* court */}
      <rect x="18" y="12" width="164" height="116" stroke="white" strokeWidth="2"   strokeOpacity="0.55" />
      <rect x="48" y="12" width="104" height="55"  stroke="white" strokeWidth="1"   strokeOpacity="0.4" />
      <rect x="48" y="73" width="104" height="55"  stroke="white" strokeWidth="1"   strokeOpacity="0.4" />
      <line x1="100" y1="12"  x2="100" y2="128" stroke="white" strokeWidth="1.5" strokeOpacity="0.4" />
      {/* net */}
      <rect x="14" y="66" width="172" height="8" fill="#0f172a" fillOpacity="0.45" />
      <line x1="14" y1="70" x2="186" y2="70" stroke="white" strokeWidth="2.5" strokeOpacity="0.7" />
      {/* ball */}
      <circle cx="135" cy="42" r="14" fill="#bef264" />
      <path d="M135,28 Q147,35 147,42 Q147,49 135,56" stroke="white" strokeWidth="1.5" fill="none" />
      <path d="M135,28 Q123,35 123,42 Q123,49 135,56" stroke="white" strokeWidth="1.5" fill="none" />
      {/* racket silhouette */}
      <ellipse cx="62" cy="90" rx="18" ry="22" stroke="white" strokeWidth="2" strokeOpacity="0.6" />
      <line x1="62" y1="62" x2="62" y2="112" stroke="white" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="44" y1="90" x2="80" y2="90" stroke="white" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="62" y1="112" x2="62" y2="130" stroke="white" strokeWidth="2.5" strokeOpacity="0.6" />
    </svg>
  );
}

function PadelIllustration() {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="200" height="140" fill="#0369a1" />
      <rect x="12" y="8"  width="176" height="124" rx="2" stroke="#7dd3fc" strokeWidth="2.5" strokeOpacity="0.5" />
      <line x1="100" y1="8"   x2="100" y2="132" stroke="white" strokeWidth="1.5" strokeOpacity="0.4" />
      <line x1="12"  y1="70"  x2="188" y2="70"  stroke="white" strokeWidth="3"   strokeOpacity="0.6" />
      <rect x="12" y="8"  width="176" height="124" stroke="white" strokeWidth="1.5" strokeOpacity="0.2" />
      {/* paddle */}
      <rect x="118" y="22" width="42" height="54" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
      <circle cx="130" cy="42" r="3.5" fill="#94a3b8" />
      <circle cx="143" cy="36" r="3.5" fill="#94a3b8" />
      <circle cx="153" cy="46" r="3.5" fill="#94a3b8" />
      <circle cx="130" cy="55" r="3.5" fill="#94a3b8" />
      <circle cx="143" cy="60" r="3.5" fill="#94a3b8" />
      <circle cx="153" cy="63" r="3.5" fill="#94a3b8" />
      <rect x="133" y="76" width="12" height="26" rx="5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
      {/* ball */}
      <circle cx="68" cy="55" r="13" fill="white" stroke="#e5e7eb" strokeWidth="0.5" />
    </svg>
  );
}

function BasquetIllustration() {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* hardwood floor */}
      <rect width="200" height="140" fill="#92400e" />
      <line x1="0"   y1="18"  x2="200" y2="18"  stroke="#78350f" strokeWidth="1.8" strokeOpacity="0.5" />
      <line x1="0"   y1="36"  x2="200" y2="36"  stroke="#78350f" strokeWidth="1.8" strokeOpacity="0.5" />
      <line x1="0"   y1="54"  x2="200" y2="54"  stroke="#78350f" strokeWidth="1.8" strokeOpacity="0.5" />
      <line x1="0"   y1="72"  x2="200" y2="72"  stroke="#78350f" strokeWidth="1.8" strokeOpacity="0.5" />
      <line x1="0"   y1="90"  x2="200" y2="90"  stroke="#78350f" strokeWidth="1.8" strokeOpacity="0.5" />
      <line x1="0"   y1="108" x2="200" y2="108" stroke="#78350f" strokeWidth="1.8" strokeOpacity="0.5" />
      <line x1="0"   y1="126" x2="200" y2="126" stroke="#78350f" strokeWidth="1.8" strokeOpacity="0.5" />
      {/* court circle */}
      <circle cx="100" cy="70" r="42" stroke="white" strokeWidth="1.5" strokeOpacity="0.35" />
      {/* basketball */}
      <circle cx="100" cy="70" r="30" fill="#ea580c" />
      <circle cx="100" cy="70" r="30" stroke="#9a3412" strokeWidth="0.8" />
      <line x1="70"  y1="70"  x2="130" y2="70"  stroke="#7c2d12" strokeWidth="2" />
      <path d="M82,43  Q100,56 82,97"  stroke="#7c2d12" strokeWidth="2" fill="none" />
      <path d="M118,43 Q100,56 118,97" stroke="#7c2d12" strokeWidth="2" fill="none" />
      <path d="M75,55  Q100,62 125,55" stroke="#7c2d12" strokeWidth="1.5" fill="none" />
      <path d="M75,85  Q100,78 125,85" stroke="#7c2d12" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function VoleyIllustration() {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* sky */}
      <rect width="200" height="95" fill="#0ea5e9" />
      {/* sand */}
      <rect y="95" width="200" height="45" fill="#d97706" />
      {/* clouds */}
      <ellipse cx="38"  cy="28" rx="18" ry="10" fill="white" fillOpacity="0.25" />
      <ellipse cx="55"  cy="20" rx="14" ry="9"  fill="white" fillOpacity="0.25" />
      <ellipse cx="162" cy="32" rx="14" ry="9"  fill="white" fillOpacity="0.2" />
      {/* net posts */}
      <rect x="0"   y="42" width="3"  height="56" fill="#92400e" />
      <rect x="197" y="42" width="3"  height="56" fill="#92400e" />
      {/* net top line */}
      <line x1="0" y1="45" x2="200" y2="45" stroke="white" strokeWidth="2.5" />
      {/* net verticals */}
      <line x1="22"  y1="45" x2="22"  y2="95" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="44"  y1="45" x2="44"  y2="95" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="66"  y1="45" x2="66"  y2="95" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="88"  y1="45" x2="88"  y2="95" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="110" y1="45" x2="110" y2="95" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="132" y1="45" x2="132" y2="95" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="154" y1="45" x2="154" y2="95" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="176" y1="45" x2="176" y2="95" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      {/* net horizontals */}
      <line x1="0" y1="58" x2="200" y2="58" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="0" y1="71" x2="200" y2="71" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="0" y1="84" x2="200" y2="84" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      {/* volleyball */}
      <circle cx="100" cy="22" r="18" fill="white" stroke="#e5e7eb" strokeWidth="0.5" />
      <path d="M100,4  Q114,13 100,40" stroke="#3b82f6" strokeWidth="2" fill="none" />
      <path d="M100,4  Q86,13  100,40" stroke="#ef4444" strokeWidth="2" fill="none" />
      <path d="M84,15  Q100,8  116,15" stroke="#22c55e" strokeWidth="2" fill="none" />
      <path d="M84,29  Q100,36 116,29" stroke="#f59e0b" strokeWidth="2" fill="none" />
    </svg>
  );
}

function MasIllustration() {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="mas-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#14b8a6" />
          <stop offset="50%"  stopColor="#6366f1" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <rect width="200" height="140" fill="url(#mas-g)" />
      <circle cx="30"  cy="28"  r="18" fill="white" fillOpacity="0.12" />
      <circle cx="170" cy="28"  r="14" fill="white" fillOpacity="0.12" />
      <circle cx="30"  cy="112" r="14" fill="white" fillOpacity="0.12" />
      <circle cx="170" cy="112" r="18" fill="white" fillOpacity="0.12" />
      {/* plus icon */}
      <rect x="88" y="42" width="24" height="56" rx="6" fill="white" fillOpacity="0.9" />
      <rect x="72" y="58" width="56" height="24" rx="6" fill="white" fillOpacity="0.9" />
    </svg>
  );
}

const sports = [
  { label: 'Fútbol',  sub: 'El rey de los deportes', href: '/venues', Img: FutbolIllustration },
  { label: 'Tenis',   sub: 'Pistas al aire libre',   href: '/venues', Img: TenisIllustration },
  { label: 'Pádel',   sub: 'El deporte de moda',     href: '/venues', Img: PadelIllustration },
  { label: 'Básquet', sub: 'Canchas techadas',        href: '/venues', Img: BasquetIllustration },
  { label: 'Vóley',   sub: 'Indoor y de playa',       href: '/venues', Img: VoleyIllustration },
  { label: 'Y más...', sub: 'Otros deportes',         href: '/venues', Img: MasIllustration },
];

const steps = [
  {
    num: '01',
    icon: <Search className="w-6 h-6 text-emerald-600" />,
    title: 'Explorá las canchas',
    desc: 'Filtrá por deporte, ubicación o nombre y encontrá el complejo perfecto.',
  },
  {
    num: '02',
    icon: <Calendar className="w-6 h-6 text-emerald-600" />,
    title: 'Elegí fecha y hora',
    desc: 'Consultá la disponibilidad en tiempo real y seleccioná el horario que querés.',
  },
  {
    num: '03',
    icon: <CheckCircle className="w-6 h-6 text-emerald-600" />,
    title: 'Confirmá tu reserva',
    desc: 'En segundos tu turno queda registrado. Sin llamadas, sin esperas.',
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20">

      {/* ─── Hero ─── */}
      <section className="relative text-center py-20 px-6 rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-500 to-emerald-700">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        <div className="relative">
          <span className="inline-block bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
            🏟️ Reservas online · Rápido y fácil
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-5 leading-tight tracking-tight">
            Tu cancha favorita<br />a un clic de distancia
          </h1>
          <p className="text-emerald-100 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Encontrá y reservá canchas de fútbol, pádel, tenis y más deportes cerca de ti.
            Sin filas, sin llamadas.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/venues"
              className="bg-white text-emerald-700 px-9 py-3.5 rounded-2xl font-extrabold hover:bg-emerald-50 transition text-base shadow-xl"
            >
              Ver canchas disponibles
            </Link>
            <Link
              href="/auth/register"
              className="border-2 border-white/50 text-white px-9 py-3.5 rounded-2xl font-semibold hover:bg-white/10 transition text-base"
            >
              Crear cuenta gratis
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Sports showcase ─── */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Elegí tu deporte</h2>
          <p className="text-gray-500 mt-2">Canchas disponibles para todos los gustos</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {sports.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-200 bg-white"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <s.Img />
              </div>
              <div className="p-3 text-center">
                <p className="font-extrabold text-gray-900 text-sm leading-tight group-hover:text-emerald-600 transition">{s.label}</p>
                <p className="text-gray-400 text-xs mt-0.5 leading-tight">{s.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">¿Cómo funciona?</h2>
          <p className="text-gray-500 mt-2">Reservá en menos de 2 minutos</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center hover:shadow-md transition">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-extrabold w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                {step.num}
              </div>
              <div className="bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mt-4 mb-4">
                {step.icon}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Features ─── */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Todo lo que necesitás</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
              <MapPin className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Múltiples deportes</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Fútbol, pádel, tenis, básquet, vóley y más. Todo centralizado.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="bg-blue-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Disponibilidad en tiempo real</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Horarios actualizados al instante. Reservá sin llamadas telefónicas.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="bg-purple-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Panel de gestión</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Si sos propietario, administrá tus canchas y reservas desde tu dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* ─── CTA owners ─── */}
      <section className="relative bg-gradient-to-r from-emerald-600 to-green-500 rounded-3xl p-12 text-center text-white shadow-lg overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        <div className="relative">
          <div className="inline-flex items-center justify-center bg-white/20 w-16 h-16 rounded-2xl mb-5">
            <Star className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold mb-3">¿Tenés un complejo deportivo?</h2>
          <p className="text-emerald-100 mb-8 max-w-lg mx-auto text-lg leading-relaxed">
            Registrate y empezá a recibir reservas online hoy mismo.
            Sin comisiones ocultas.
          </p>
          <Link
            href="/auth/register"
            className="bg-white text-emerald-700 px-10 py-3.5 rounded-2xl font-extrabold hover:bg-emerald-50 transition inline-block shadow-xl text-base"
          >
            Registrar mi complejo
          </Link>
        </div>
      </section>

    </div>
  );
}
