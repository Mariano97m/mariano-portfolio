
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Download,
  Menu,
  X,
  Code2,
  Database,
  Server,
  Terminal,
  Languages,
  Sparkles,
  Layers3,
  ExternalLink,
  GitBranch,
  ShoppingBag,
  ClipboardList,
  Coffee,
  CheckCircle2,
  ShieldCheck,
  Workflow,
  Braces,
  Monitor,
  MessageCircle,
} from "lucide-react";

import {
  SiGithub,
  SiGitlab,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiDotnet,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiPython,
  SiDjango,
} from "@icons-pack/react-simple-icons";

// REDES SOCIALES
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Mariano97m",
    icon: SiGithub,
  },
  {
    label: "GitLab",
    href: "https://gitlab.com/marianomartinez632",
    icon: SiGitlab,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mariano-mart%C3%ADnez-165259229/",
    icon: ExternalLink,
  },
];

// TECNOLOGÍAS
const technologies = [
  {
    title: "Frontend",
    subtitle: "Interfaces y experiencias web",
    icon: Code2,
    items: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: Code2, color: "#FFFFFF" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    title: "Backend",
    subtitle: "Desarrollo de aplicaciones y APIs",
    icon: Server,
    items: [
      { name: ".NET", icon: SiDotnet, color: "#512BD4" },
      { name: "C#", icon: Code2, color: "#9B4F96" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Django", icon: SiDjango, color: "#44B78B" },
    ],
  },
  {
    title: "Bases de datos",
    subtitle: "Persistencia y almacenamiento",
    icon: Database,
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    title: "Herramientas",
    subtitle: "Desarrollo y control de versiones",
    icon: Terminal,
    items: [
      { name: "Git", icon: GitBranch, color: "#F05032" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
    ],
  },
];

// TECNOLOGÍAS PRINCIPALES
const primaryTechnologies = [
  { name: "C#", icon: Code2, color: "#9B4F96" },
  { name: ".NET", icon: SiDotnet, color: "#A78BFA" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#60A5FA" },
];

// PROYECTOS
const projects = [
  {
    number: "01",
    name: "SweetClub",
    category: "E-commerce",
    role: "Desarrollo Backend",
    description:
      "Backend de una plataforma de comercio electrónico desarrollado en equipo. Trabajé en la lógica del servidor, autenticación, gestión de productos, carrito, pedidos e inventario.",
    technologies: [".NET 10", "C#", "PostgreSQL", "EF Core", "JWT", "Cloudinary"],
    repository: "https://github.com/santynadamas/SweetClub",
    frontend: null,
    provider: "github",
    featured: true,
    icon: ShoppingBag,
    accent: "violet",
    highlights: [
      "API REST",
      "Autenticación JWT",
      "Gestión de pedidos",
      "Control de inventario",
    ],
  },
  {
    number: "02",
    name: "Sistema de Turnero",
    category: "Aplicación web",
    role: "Proyecto de formación",
    description:
      "Sistema de gestión de turnos que permite administrar clientes, tickets y prioridades. Desarrollado durante el bootcamp utilizando Python y Django.",
    technologies: ["Python", "Django", "HTML", "CSS"],
    repository: "https://gitlab.com/bootcamp314/proyecto-turnero",
    frontend: null,
    provider: "gitlab",
    featured: false,
    icon: ClipboardList,
    accent: "cyan",
    highlights: [
      "Gestión de turnos",
      "Administración de clientes",
      "Sistema de prioridades",
    ],
  },
  {
    number: "03",
    name: "Coffee Time",
    category: "Sistema de cafetería",
    role: "Proyecto Full Stack",
    description:
      "Sistema de pedidos para cafetería que permite registrar solicitudes desde tablets y enviarlas al área de cocina. El proyecto cuenta con un frontend y un backend integrados.",
    technologies: ["React", "Python", "Django REST", "MongoDB"],
    repository: "https://gitlab.com/bootcamp328/proyecto-cafeteria",
    frontend: "https://gitlab.com/bootcamp328/front-end-cafeteria",
    provider: "gitlab",
    featured: false,
    icon: Coffee,
    accent: "orange",
    highlights: [
      "Pedidos desde tablets",
      "Comunicación con cocina",
      "Frontend y backend",
    ],
  },
];

// FORMACIÓN
const education = [
  {
    period: "2026",
    title: "BootCamp 5.0",
    institution: "Devligth",
    description:
      "Formación en desarrollo web Full Stack, tecnologías frontend y backend.",
  },
  {
    period: "2022",
    title: "Formación académica",
    institution: "FP-UNA",
    description:
      "Formación académica y desarrollo de conocimientos técnicos.",
  },
];

// ANIMACIONES
const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const projectAccents = {
  violet: {
    border: "hover:border-violet-400/40",
    glow: "bg-violet-500/20",
    icon: "bg-violet-500/15 text-violet-300",
    text: "text-violet-300",
    badge: "border-violet-400/20 bg-violet-400/10 text-violet-300",
    gradient: "from-violet-500/20 via-purple-500/5 to-transparent",
    dot: "bg-violet-400",
    button:
      "hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-violet-200",
  },
  cyan: {
    border: "hover:border-cyan-400/40",
    glow: "bg-cyan-500/20",
    icon: "bg-cyan-500/15 text-cyan-300",
    text: "text-cyan-300",
    badge: "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
    gradient: "from-cyan-500/20 via-blue-500/5 to-transparent",
    dot: "bg-cyan-400",
    button:
      "hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200",
  },
  orange: {
    border: "hover:border-orange-400/40",
    glow: "bg-orange-500/20",
    icon: "bg-orange-500/15 text-orange-300",
    text: "text-orange-300",
    badge: "border-orange-400/20 bg-orange-400/10 text-orange-300",
    gradient: "from-orange-500/20 via-amber-500/5 to-transparent",
    dot: "bg-orange-400",
    button:
      "hover:border-orange-400/50 hover:bg-orange-500/10 hover:text-orange-200",
  },
};

function ProjectPreview({
  name,
  accent,
}: {
  name: string;
  accent: "violet" | "cyan" | "orange";
}) {
  const accentColor = {
    violet: "text-violet-300",
    cyan: "text-cyan-300",
    orange: "text-orange-300",
  }[accent];

  const accentBg = {
    violet: "bg-violet-400/10 border-violet-400/20",
    cyan: "bg-cyan-400/10 border-cyan-400/20",
    orange: "bg-orange-400/10 border-orange-400/20",
  }[accent];

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="absolute -inset-5 rounded-[30px] bg-white/[0.03] blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020]/95 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[10px] text-gray-500">Vista ilustrativa</span>
        </div>

        {name === "SweetClub" && (
          <div className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`rounded-xl border p-3 ${accentBg}`}>
                  <ShoppingBag size={21} className={accentColor} />
                </div>
                <div>
                  <p className="font-bold text-white">SweetClub</p>
                  <p className="text-[10px] text-gray-500">
                    Plataforma e-commerce
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] text-emerald-300">
                Backend
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Productos", icon: ShoppingBag },
                { label: "Pedidos", icon: ClipboardList },
                { label: "Usuarios", icon: ShieldCheck },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                  >
                    <Icon size={17} className="mb-3 text-violet-300" />
                    <p className="text-[10px] text-gray-400">{item.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
              <p className="mb-3 text-xs font-semibold text-gray-300">
                Módulos del sistema
              </p>
              {[
                "Autenticación y autorización",
                "Gestión de productos y categorías",
                "Carrito y pedidos",
                "Control de inventario",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 border-t border-white/[0.05] py-2"
                >
                  <CheckCircle2 size={13} className="text-violet-300" />
                  <span className="text-[10px] text-gray-400">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {name === "Sistema de Turnero" && (
          <div className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                  Sistema de atención
                </p>
                <p className="mt-1 text-lg font-bold text-white">
                  Gestión de turnos
                </p>
              </div>
              <div className={`rounded-xl border p-3 ${accentBg}`}>
                <ClipboardList size={22} className={accentColor} />
              </div>
            </div>

            <div className={`rounded-xl border p-4 ${accentBg}`}>
              <p className={`text-[10px] uppercase tracking-wider ${accentColor}`}>
                Ejemplo de turno
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-3xl font-bold text-white">A-024</span>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[10px] text-gray-300">
                  En atención
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {[
                ["Turno siguiente", "Pendiente"],
                ["Cliente", "Registrado"],
                ["Prioridad", "Administrada"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-3"
                >
                  <span className="text-xs text-gray-400">{label}</span>
                  <span className="text-xs font-medium text-gray-200">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {name === "Coffee Time" && (
          <div className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`rounded-xl border p-3 ${accentBg}`}>
                  <Coffee size={21} className={accentColor} />
                </div>
                <div>
                  <p className="font-bold text-white">Coffee Time</p>
                  <p className="text-[10px] text-gray-500">
                    Sistema de pedidos
                  </p>
                </div>
              </div>
              <Monitor size={20} className="text-orange-300" />
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-200">
                  Pedido de cafetería
                </span>
                <span className="text-[10px] text-orange-300">
                  Ejemplo visual
                </span>
              </div>

              {[
                "Selección de productos",
                "Registro del pedido",
                "Envío al área de cocina",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-t border-white/[0.05] py-3"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-orange-400/10 text-[10px] text-orange-300">
                    0{index + 1}
                  </span>
                  <span className="text-xs text-gray-400">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-lg bg-orange-400/10 p-3">
              <Workflow size={15} className="text-orange-300" />
              <span className="text-[10px] text-orange-200">
                Flujo entre frontend y backend
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Inicio", href: "#inicio" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Tecnologías", href: "#tecnologias" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Formación", href: "#formacion" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b14] text-white">
      {/* FONDO */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />
        <div className="absolute -right-40 top-[35%] h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-cyan-600/5 blur-[130px]" />
      </div>

      {/* NAVBAR */}
      <header className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-[#080b14]/85 backdrop-blur-xl">
        <nav className="container-main mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="#inicio" className="text-xl font-bold tracking-tight">
            Mariano<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-400 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contacto"
            className="hidden rounded-full border border-violet-400/40 px-5 py-2.5 text-sm font-medium text-violet-300 transition hover:bg-violet-500 hover:text-white md:block"
          >
            Hablemos
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-300 md:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#080b14] px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-gray-300 transition hover:text-violet-400"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative z-10 flex min-h-screen items-center px-6 pb-24 pt-32"
      >
        <div className="container-main mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-xs font-medium text-emerald-300 sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Abierto a oportunidades laborales
            </div>

            <p className="mb-3 text-lg font-medium text-violet-400">
              Hola, soy Mariano Martínez
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Desarrollador
              <span className="block bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Full Stack
              </span>
              <span className="mt-3 block text-2xl font-medium text-gray-300 sm:text-3xl">
                Backend orientado a .NET
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Desarrollador Web Full Stack Junior con formación y experiencia
              práctica en proyectos web. Me especializo en el desarrollo
              backend con{" "}
              <strong className="font-semibold text-gray-200">
                C#, .NET y ASP.NET Core
              </strong>
              , creando APIs REST, trabajando con bases de datos e implementando
              soluciones de software. También cuento con conocimientos en
              React, Next.js y tecnologías frontend.
            </p>

            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Tecnologías principales
              </p>

              <div className="flex flex-wrap gap-2.5">
                {primaryTechnologies.map((tech) => {
                  const Icon = tech.icon;

                  return (
                    <div
                      key={tech.name}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 transition hover:-translate-y-1 hover:border-violet-400/40"
                    >
                      <Icon size={19} color={tech.color} />
                      <span className="text-sm font-medium text-gray-200">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-3.5 text-sm font-semibold shadow-lg shadow-violet-950/30 transition hover:-translate-y-1 hover:shadow-violet-500/20"
              >
                Ver mis proyectos
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="/documents/CV-Mariano.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-gray-300 transition hover:-translate-y-1 hover:border-violet-400 hover:text-white"
              >
                <Download size={18} />
                Descargar CV
              </a>
            </div>

            <div className="mt-9 flex items-center gap-4">
              <span className="text-xs text-gray-500">Encontrame en</span>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition hover:-translate-y-1 hover:border-violet-400/50 hover:text-violet-300"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* FOTO Y TARJETA DE PERFIL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[390px]"
          >
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-violet-600/30 to-cyan-500/20 opacity-70 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111827] p-3 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#151b2b]">
                <Image
                  src="/images/mariano-foto.jpg"
                  alt="Fotografía de Mariano Martínez"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 390px"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080b14]/90 via-[#080b14]/30 to-transparent p-6 pt-20">
                  <p className="text-xl font-bold">Mariano Martínez</p>
                  <p className="mt-1 text-sm text-gray-300">
                    Full Stack Developer
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between px-4 py-5">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Disponible para trabajar
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                    <MapPin size={13} />
                    Encarnación, Paraguay
                  </p>
                </div>

                <div className="rounded-xl border border-violet-400/20 bg-violet-400/10 p-3">
                  <Sparkles className="text-violet-300" size={23} />
                </div>
              </div>
            </div>

            <div className="absolute -left-10 top-16 hidden rounded-2xl border border-white/10 bg-[#151b2b] p-4 shadow-xl sm:block">
              <SiReact size={30} color="#61DAFB" />
            </div>

            <div className="absolute -right-8 bottom-32 hidden rounded-2xl border border-white/10 bg-[#151b2b] p-4 shadow-xl sm:block">
              <SiDotnet size={30} color="#A78BFA" />
            </div>

            <div className="absolute -left-8 bottom-20 hidden rounded-2xl border border-white/10 bg-[#151b2b] p-3 shadow-xl sm:block">
              <SiPostgresql size={25} color="#60A5FA" />
            </div>
          </motion.div>
        </div>

        <a
          href="#sobre-mi"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-gray-500 transition hover:text-violet-400 md:block"
          aria-label="Ir a la siguiente sección"
        >
          <ArrowDown size={22} />
        </a>
      </section>

      {/* SOBRE MÍ */}
      <section id="sobre-mi" className="relative z-10 px-6 py-28">
        <div className="container-main mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              Conóceme
            </p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Sobre <span className="text-violet-400">mí</span>
            </h2>

            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              <div className="space-y-6 text-lg leading-8 text-gray-400">
                <p>
                  Soy desarrollador web Full Stack Junior, con formación en
                  tecnologías modernas para el desarrollo de aplicaciones web.
                </p>

                <p>
                  Me interesa tanto el desarrollo frontend como el backend,
                  especialmente la creación de APIs, el diseño de interfaces
                  y la conexión entre sistemas y bases de datos.
                </p>

                <p>
                  Me considero una persona responsable, comprometida con el
                  aprendizaje continuo y con muchas ganas de seguir creciendo
                  profesionalmente dentro del mundo del desarrollo.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Code2,
                    title: "Frontend",
                    description: "Interfaces modernas y experiencias web.",
                  },
                  {
                    icon: Server,
                    title: "Backend",
                    description: "Lógica de negocio y APIs REST.",
                  },
                  {
                    icon: Database,
                    title: "Datos",
                    description: "Bases de datos relacionales y NoSQL.",
                  },
                  {
                    icon: Layers3,
                    title: "Full Stack",
                    description: "Integración de tecnologías y sistemas.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:border-violet-400/40"
                    >
                      <Icon className="mb-5 text-violet-400" size={27} />
                      <h3 className="mb-2 font-semibold">{item.title}</h3>
                      <p className="text-sm leading-6 text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TECNOLOGÍAS */}
      <section id="tecnologias" className="relative z-10 px-6 py-28">
        <div className="container-main mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              Mi stack tecnológico
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Tecnologías que <span className="text-violet-400">utilizo</span>
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-gray-400">
              Herramientas y tecnologías con las que he trabajado durante mi
              formación y el desarrollo de proyectos.
            </p>
          </div>

          {/* BACKEND DESTACADO */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="group relative mb-8 overflow-hidden rounded-[30px] border border-violet-400/20 bg-gradient-to-br from-[#17142b] via-[#101827] to-[#0d1422] p-7 shadow-2xl shadow-violet-950/10 md:p-10"
          >
            <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-[100px] transition duration-700 group-hover:bg-violet-500/30" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-300">
                  <Sparkles size={14} />
                  Área de enfoque principal
                </div>

                <div className="mb-5 flex items-center gap-4">
                  <div className="rounded-2xl border border-violet-300/20 bg-violet-400/10 p-4">
                    <SiDotnet size={42} color="#A78BFA" />
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                      Backend Development
                    </h3>
                    <p className="mt-1 text-sm font-medium text-violet-300">
                      C# · .NET · ASP.NET Core
                    </p>
                  </div>
                </div>

                <p className="max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
                  Desarrollo de aplicaciones backend y APIs REST, trabajando
                  con lógica de negocio, persistencia de datos, autenticación
                  y conexión con bases de datos.
                </p>

                <div className="mt-8 flex flex-wrap gap-2.5">
                  {["C#", ".NET 10", "ASP.NET Core", "Entity Framework Core"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-violet-300/15 bg-violet-300/[0.07] px-3 py-2 text-xs font-medium text-violet-200"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="relative">
                <div className="rounded-2xl border border-white/10 bg-[#090e19]/80 p-5 shadow-2xl backdrop-blur-sm sm:p-6">
                  <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <div className="flex items-center gap-2">
                      <Terminal size={17} className="text-violet-300" />
                      <span className="text-sm font-semibold text-gray-200">
                        Backend Stack
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                      Desarrollo
                    </span>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        icon: Workflow,
                        title: "APIs REST",
                        description: "Endpoints y lógica de negocio",
                        color: "text-violet-300",
                        bg: "bg-violet-400/10",
                      },
                      {
                        icon: Database,
                        title: "Entity Framework Core",
                        description: "Acceso y persistencia de datos",
                        color: "text-blue-300",
                        bg: "bg-blue-400/10",
                      },
                      {
                        icon: ShieldCheck,
                        title: "JWT e Identity",
                        description: "Autenticación y autorización",
                        color: "text-cyan-300",
                        bg: "bg-cyan-400/10",
                      },
                      {
                        icon: Braces,
                        title: "C# y .NET",
                        description: "Desarrollo de aplicaciones backend",
                        color: "text-purple-300",
                        bg: "bg-purple-400/10",
                      },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.title}
                          className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 transition hover:border-violet-300/20 hover:bg-white/[0.05]"
                        >
                          <div className={`rounded-xl p-3 ${item.bg}`}>
                            <Icon size={21} className={item.color} />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-gray-200">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {item.description}
                            </p>
                          </div>

                          <CheckCircle2
                            size={16}
                            className="ml-auto shrink-0 text-emerald-400/70"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="absolute -right-3 -top-4 hidden rounded-xl border border-violet-300/20 bg-[#17142b] p-3 shadow-xl sm:block">
                  <SiDotnet size={25} color="#A78BFA" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* GRUPOS DE TECNOLOGÍAS */}
          <div className="grid gap-5 md:grid-cols-2">
            {technologies.map((group, index) => {
              const GroupIcon = group.icon;

              return (
                <motion.div
                  key={group.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/25 hover:bg-white/[0.04] md:p-7"
                >
                  <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-xl border border-violet-400/10 bg-violet-500/10 p-3 transition group-hover:bg-violet-500/15">
                      <GroupIcon className="text-violet-400" size={22} />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold">{group.title}</h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {group.items.map((tech) => {
                      const Icon = tech.icon;

                      return (
                        <div
                          key={tech.name}
                          className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-4 transition hover:border-violet-400/30 hover:bg-white/[0.05]"
                        >
                          <Icon
                            size={23}
                            color={tech.color}
                            className="shrink-0"
                          />
                          <span className="text-sm text-gray-300">
                            {tech.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROYECTOS */}
      <section id="proyectos" className="relative z-10 px-6 py-28">
        <div className="container-main mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                Trabajo realizado
              </p>

              <h2 className="text-4xl font-bold sm:text-5xl">
                Proyectos <span className="text-violet-400">destacados</span>
              </h2>

              <p className="mt-5 max-w-2xl leading-7 text-gray-400">
                Proyectos en los que apliqué mis conocimientos para construir
                soluciones web, trabajar con APIs y conectar diferentes
                tecnologías.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Code2 size={17} className="text-violet-400" />
              <span>Proyectos de desarrollo</span>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => {
              const ProjectIcon = project.icon;
              const accent =
                projectAccents[
                  project.accent as keyof typeof projectAccents
                ];
              const RepositoryIcon =
                project.provider === "github" ? SiGithub : SiGitlab;

              return (
                <motion.article
                  key={project.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0e1422] transition duration-500 ${accent.border} ${
                    project.featured ? "lg:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[100px] opacity-30 transition duration-500 group-hover:opacity-70 ${accent.glow}`}
                  />

                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-40 ${accent.gradient}`}
                  />

                  <div
                    className={`relative grid flex-1 ${
                      project.featured
                        ? "lg:grid-cols-[1.05fr_0.95fr]"
                        : "grid-cols-1"
                    }`}
                  >
                    <div
                      className={`relative flex items-center justify-center overflow-hidden border-b border-white/[0.06] p-6 sm:p-8 ${
                        project.featured
                          ? "min-h-[320px] lg:min-h-[390px] lg:border-b-0 lg:border-r"
                          : "min-h-[280px]"
                      }`}
                    >
                      <div className="absolute left-6 top-6 z-10 flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                          Proyecto {project.number}
                        </span>
                      </div>

                      <ProjectPreview
                        name={project.name}
                        accent={
                          project.accent as "violet" | "cyan" | "orange"
                        }
                      />

                      <span className="pointer-events-none absolute bottom-3 right-5 text-6xl font-black text-white/[0.035]">
                        {project.number}
                      </span>
                    </div>

                    <div className="relative flex flex-col p-6 sm:p-8">
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${accent.badge}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                          {project.category}
                        </span>

                        {project.featured && (
                          <span className="flex items-center gap-1.5 text-xs font-medium text-amber-300">
                            <Sparkles size={14} />
                            Proyecto destacado
                          </span>
                        )}
                      </div>

                      <div className="mb-4 flex items-center gap-3">
                        <div className={`rounded-xl p-3 ${accent.icon}`}>
                          <ProjectIcon size={24} />
                        </div>

                        <div>
                          <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            {project.name}
                          </h3>
                          <p className={`mt-1 text-xs font-medium ${accent.text}`}>
                            {project.role}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm leading-7 text-gray-400">
                        {project.description}
                      </p>

                      <div className="mt-6">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
                          Características
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-2 text-[11px] text-gray-300"
                            >
                              <CheckCircle2
                                size={12}
                                className={accent.text}
                              />
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
                          Stack tecnológico
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/[0.08] bg-[#080b14]/60 px-2.5 py-1.5 text-[11px] font-medium text-gray-300 transition hover:border-white/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto flex flex-wrap gap-3 pt-7">
                        <a
                          href={project.repository}
                          target="_blank"
                          rel="noreferrer"
                          className="group/repo inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#080b14] transition hover:-translate-y-0.5 hover:bg-violet-200"
                        >
                          <RepositoryIcon size={16} />
                          Repositorio{" "}
                          {project.provider === "github" ? "GitHub" : "GitLab"}
                          <ArrowUpRight
                            size={14}
                            className="transition group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5"
                          />
                        </a>

                        {project.frontend && (
                          <a
                            href={project.frontend}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold text-gray-300 transition hover:-translate-y-0.5 ${accent.button}`}
                          >
                            <Code2 size={16} />
                            Repositorio frontend
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORMACIÓN */}
      <section id="formacion" className="relative z-10 px-6 py-28">
        <div className="container-main mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              Mi recorrido
            </p>
            <h2 className="text-4xl font-bold sm:text-5xl">
              Formación <span className="text-violet-400">académica</span>
            </h2>
          </div>

          <div className="relative ml-3 border-l border-violet-500/30 pl-9">
            {education.map((item) => (
              <div key={item.title} className="relative mb-12 last:mb-0">
                <div className="absolute -left-[43px] top-1 h-5 w-5 rounded-full border-4 border-[#080b14] bg-violet-400 shadow-[0_0_15px_rgba(167,139,250,0.5)]" />

                <span className="text-sm font-semibold text-violet-400">
                  {item.period}
                </span>

                <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
                <p className="mt-1 text-gray-300">{item.institution}</p>
                <p className="mt-3 max-w-2xl leading-7 text-gray-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IDIOMAS */}
      <section className="relative z-10 px-6 py-20">
        <div className="container-main mx-auto max-w-7xl">
          <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-violet-500/[0.08] to-blue-500/[0.04] p-8 md:p-10">
            <div className="mb-8 flex items-center gap-3">
              <Languages className="text-violet-400" size={26} />
              <h2 className="text-2xl font-bold">Idiomas</h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-3">
              {[
                { name: "Español", level: "Avanzado" },
                { name: "Guaraní", level: "Avanzado" },
                { name: "Inglés", level: "Básico" },
              ].map((language) => (
                <div key={language.name}>
                  <p className="text-lg font-semibold">{language.name}</p>
                  <p className="mt-2 text-sm text-gray-400">
                    {language.level}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="relative z-10 overflow-hidden px-6 py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[130px]" />

        <div className="container-main relative mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              ¿Trabajamos juntos?
            </div>

            <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Hablemos de tu
              <span className="block bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                próximo proyecto.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Estoy abierto a nuevas oportunidades laborales, proyectos y
              desafíos que me permitan seguir creciendo como desarrollador.
              ¡Será un gusto conversar contigo!
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="mailto:marianomartinez632@gmail.com?subject=Contacto%20desde%20tu%20portfolio"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 font-semibold shadow-lg shadow-violet-950/30 transition duration-300 hover:-translate-y-1 hover:shadow-violet-500/20"
              >
                <Mail size={19} />
                Enviarme un correo
                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href="https://wa.me/595971589658?text=Hola%20Mariano%2C%20vi%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20contactarte."
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-400/[0.07] px-8 py-4 font-semibold text-emerald-300 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:bg-emerald-400/15"
              >
                <MessageCircle size={19} />
                Contactar por WhatsApp
                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </motion.div>

          {/* TARJETAS DE CONTACTO */}
          <div className="mt-20 grid gap-4 md:grid-cols-3">
            <a
              href="mailto:marianomartinez632@gmail.com"
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/[0.04]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300 transition group-hover:bg-violet-400/20">
                <Mail size={22} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                Correo electrónico
              </p>
              <p className="mt-2 break-all text-sm font-medium text-gray-200 transition group-hover:text-violet-300">
                marianomartinez632@gmail.com
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 transition group-hover:text-violet-300">
                Escribirme
                <ArrowUpRight size={14} />
              </div>
            </a>

            <a
              href="https://wa.me/595971589658"
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-emerald-400/[0.04]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300 transition group-hover:bg-emerald-400/20">
                <Phone size={22} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                Teléfono / WhatsApp
              </p>
              <p className="mt-2 text-sm font-medium text-gray-200 transition group-hover:text-emerald-300">
                0971 589 658
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 transition group-hover:text-emerald-300">
                Enviar mensaje
                <ArrowUpRight size={14} />
              </div>
            </a>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-300">
                <MapPin size={22} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                Ubicación
              </p>
              <p className="mt-2 text-sm font-medium text-gray-200">
                Encarnación, Itapúa
              </p>
              <p className="mt-1 text-xs text-gray-500">Paraguay</p>
            </div>
          </div>

          {/* REDES PROFESIONALES */}
          <div className="mt-16 border-t border-white/[0.07] pt-10 text-center">
            <p className="text-sm text-gray-400">
              También podés encontrarme en mis redes profesionales
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visitar mi perfil de ${social.label}`}
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.025] px-5 py-3 text-sm font-medium text-gray-300 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/[0.06] hover:text-violet-200"
                  >
                    <Icon size={18} />
                    {social.label}
                    <ArrowUpRight
                      size={14}
                      className="text-gray-500 transition group-hover:text-violet-300"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.07] px-6 py-8">
        <div className="container-main mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 Mariano Martínez. Todos los derechos reservados.</p>

          <a
            href="#inicio"
            className="flex items-center gap-2 transition hover:text-violet-400"
          >
            Volver arriba
            <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </main>
  );
}
