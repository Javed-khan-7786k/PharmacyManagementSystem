import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Pill, 
  ArrowRight, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  Award,
  HeartPulse,
  PackageCheck,
  Instagram,
  Facebook,
  Share2,
  ExternalLink,
  UserCheck,
  Stethoscope,
  BookOpen,
  MessageSquare,
  ChevronRight,
  Code2,
  Database,
  Terminal,
  Cpu,
  GraduationCap,
  FolderGit2,
  Layers,
  Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

import ownerPhoto1 from '../assets/owner_photo1.jpg';
import ownerPhoto2 from '../assets/owner_photo2.jpg';
import kpjLogo from '../assets/kpj_logo.jpg';
import ownerPortrait from '../assets/owner_portrait.png';

const Landing = () => {
  const { user } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const handleLaunch = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const socialLinks = {
    instagram: 'https://www.instagram.com/drx_parvej_khan/',
    threads: 'https://www.threads.com/@drx_parvej_khan?xmt=AQG0V2PiM-EyMKcyAcFOP_tgSJfBrPrbETY259_AvqkBT0Q',
    facebook: 'https://www.facebook.com/profile.php?id=100090263231716'
  };

  const developerInfo = {
    name: 'JAVED ALAM',
    title: 'MERN Stack Developer',
    email: 'javedkhan7786king@gmail.com',
    phone: '+91 8423264753',
    location: 'Gorakhpur, Uttar Pradesh',
    education: 'Bachelor of Computer Applications (BCA)',
    university: 'Deen Dayal Upadhyaya Gorakhpur University, Gorakhpur (Expected 2027)',
    bio: 'BCA student with hands-on experience building full-stack web applications using the MERN stack (MongoDB, Express, React, Node.js). Skilled in creating responsive, user-friendly interfaces with React and Tailwind CSS, and building secure, well-structured RESTful backend APIs with JWT authentication.',
    skills: {
      languages: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
      frontend: ['React.js', 'Redux Toolkit', 'Context API', 'Tailwind CSS', 'Bootstrap', 'jQuery'],
      backend: ['Node.js', 'Express.js', 'JWT Authentication', 'REST APIs'],
      database: ['MongoDB', 'Mongoose ORM'],
      tools: ['Git', 'GitHub', 'npm', 'VS Code']
    },
    projects: [
      {
        title: 'Pharmacy Management System',
        tech: 'React, Node.js, Express.js, MongoDB, JWT',
        desc: 'Developed a full-stack pharmacy management system to handle inventory, billing, POS thermal receipts, and role-based staff access.',
        isCurrent: true
      },
      {
        title: 'MY_BLOG — Full-Stack Blog Platform',
        tech: 'React, Redux Toolkit, Tailwind CSS, Express.js, MongoDB, JWT',
        desc: 'Built a full-stack blogging platform with CRUD post operations, secured REST APIs, and global Redux state management.'
      },
      {
        title: 'Product Portfolio App',
        tech: 'React, Context API, Tailwind CSS, Express.js, MongoDB',
        desc: 'Full-stack product showcase application with CRUD operations, Context API state management, and mobile-first UI.'
      },
      {
        title: 'School Management Dashboard',
        tech: 'React, Redux Toolkit, Tailwind CSS, Node.js, Express.js',
        desc: 'Role-based school admin dashboard with sidebar navigation and granular permissions for admin, teacher, librarian, and student views.'
      }
    ]
  };

  const skills = [
    {
      icon: Stethoscope,
      title: 'Pharmaceutical Dispensing & Prescriptions',
      desc: 'Expertise in validating doctor prescriptions, calculating accurate dosages, and ensuring patient medication safety.'
    },
    {
      icon: PackageCheck,
      title: 'Medicine Quality & Cold-Chain Control',
      desc: 'Strict temperature management for insulin, vaccines, and daily batch expiry audits guaranteeing 100% genuine products.'
    },
    {
      icon: HeartPulse,
      title: 'Patient Counseling & Chronic Care',
      desc: 'Personalized patient guidance for managing hypertension, diabetes, seasonal allergies, and wellness supplements.'
    },
    {
      icon: Award,
      title: 'Pharmacy Store Administration',
      desc: 'Chief Administrator of Life Care Medical Store, leading digital counter billing, supplier logistics, and customer service.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-slate-900 font-sans selection:bg-emerald-600 selection:text-white antialiased">
      {/* Top Navbar */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src={kpjLogo} 
            alt="Drx Parvej Khan Logo" 
            className="w-12 h-10 rounded-xl object-cover shadow-md border border-purple-200"
          />
          <div>
            <span className="font-extrabold text-slate-900 text-lg tracking-tight block leading-none">
              Drx Parvej Khan
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Pharmacist Portfolio & Life Care Owner
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleLaunch}
            className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg transition-all duration-200 flex items-center gap-2 active:scale-95"
          >
            <span>{user ? 'Go to Dashboard' : 'Staff Portal Login'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16">
        <div className="bg-[#F3EEF8] rounded-[2.5rem] p-8 sm:p-14 border border-purple-100 shadow-sm relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Text Column */}
          <div className="lg:w-1/2 space-y-6 text-left z-10">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-purple-700" />
              <span>REGISTERED PHARMACIST PORTFOLIO</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-[1.1]">
              Drx Parvej Khan
            </h1>

            <p className="text-base sm:text-lg text-purple-900 font-bold tracking-wide">
              Registered Chief Pharmacist & Owner of Life Care Medical Store
            </p>

            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
              Dedicated to serving the Lotan Bazar & Siddharthnagar community with authentic medicines, expert prescription consultation, and 24/7 emergency healthcare support.
            </p>

            {/* Social Accounts Pill Bar */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition active:scale-95"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>

              <a
                href={socialLinks.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 hover:bg-black text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition active:scale-95"
              >
                <Share2 className="w-4 h-4 text-purple-400" />
                <span>Threads</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>

              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition active:scale-95"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#about"
                className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-sm px-8 py-4 rounded-full shadow-xl transition duration-200 flex items-center justify-center gap-3 active:scale-95"
              >
                <span>Read Full Bio & Experience</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <button
                onClick={handleLaunch}
                className="bg-white/90 hover:bg-white text-slate-900 border border-purple-200 font-bold text-sm px-6 py-4 rounded-full transition shadow-sm flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Store Management Portal</span>
              </button>
            </div>
          </div>

          {/* Right Featured Portrait Photo Card */}
          <div className="lg:w-1/2 w-full z-10 flex justify-center">
            <div className="relative max-w-sm w-full">
              <div className="bg-white p-3.5 rounded-[2.5rem] shadow-2xl border border-purple-100 rotate-1 hover:rotate-0 transition duration-300">
                <img 
                  src={ownerPhoto1} 
                  alt="Drx Parvej Khan" 
                  className="rounded-[2rem] w-full h-[420px] object-cover shadow-inner"
                />
              </div>

              {/* Status Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-extrabold text-xs px-5 py-2 rounded-full shadow-xl border-2 border-white flex items-center gap-2 whitespace-nowrap">
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
                <span>Chief Pharmacist On-Duty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-purple-100 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1.5 rounded-full w-max">
            <UserCheck className="w-4 h-4 text-purple-700" />
            <span>BIOGRAPHY & HEALTHCARE MISSION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight">
            About Drx Parvej Khan (Parvej Alam)
          </h2>

          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            <p>
              Welcome to my portfolio! I am <strong>Drx Parvej Khan</strong> (Parvej Alam), a licensed registered pharmacist and founder of <strong>Life Care Medical Store</strong> located in Lotan Bazar, Siddharthnagar, Uttar Pradesh, INDIA.
            </p>
            <p>
              With extensive training in pharmaceutical sciences, prescription dispensing, and patient health consultation, my mission is to make authentic healthcare products and professional advice accessible to everyone in our region.
            </p>
            <p>
              Under my stewardship, Life Care Medical Store maintains 100% genuine pharma inventory, cold-chain vaccine storage, digital invoice logging, and emergency round-the-clock availability.
            </p>
          </div>

          {/* Credentials Badges */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <span className="bg-emerald-50 text-emerald-800 text-xs font-bold px-4 py-2 rounded-full border border-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Life Care Certified
            </span>
            <span className="bg-purple-50 text-purple-800 text-xs font-bold px-4 py-2 rounded-full border border-purple-200 flex items-center gap-2">
              <Award className="w-4 h-4 text-purple-600" />
              Licensed Pharmacist
            </span>
            <span className="bg-blue-50 text-blue-800 text-xs font-bold px-4 py-2 rounded-full border border-blue-200 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              Lotan Bazar, Siddharthnagar, UP
            </span>
          </div>
        </div>
      </section>

      {/* Photo Gallery Showcase */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1 rounded-full">
            PORTFOLIO GALLERY
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mt-2">
            Drx Parvej Khan Photo Gallery
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Photo 1: Close-up Portrait Card */}
          <div className="bg-white p-3.5 rounded-3xl shadow-lg border border-purple-100 hover:shadow-xl transition">
            <img 
              src={ownerPortrait} 
              alt="Drx Parvej Khan Portrait" 
              className="w-full h-80 object-cover rounded-2xl"
            />
            <div className="p-3 text-center">
              <h4 className="font-serif font-bold text-slate-900 text-base">Drx Parvej Khan</h4>
              <p className="text-xs text-purple-700 font-bold">Chief Pharmacist Portrait</p>
            </div>
          </div>

          {/* Photo 2: Sitting Card */}
          <div className="bg-white p-3.5 rounded-3xl shadow-lg border border-purple-100 hover:shadow-xl transition">
            <img 
              src={ownerPhoto1} 
              alt="Drx Parvej Khan Portfolio Photo 1" 
              className="w-full h-80 object-cover rounded-2xl"
            />
            <div className="p-3 text-center">
              <h4 className="font-serif font-bold text-slate-900 text-base">Drx Parvej Khan</h4>
              <p className="text-xs text-slate-500 font-medium">Store Administrator & Pharmacist</p>
            </div>
          </div>

          {/* Photo 3: Standing Card */}
          <div className="bg-white p-3.5 rounded-3xl shadow-lg border border-purple-100 hover:shadow-xl transition">
            <img 
              src={ownerPhoto2} 
              alt="Drx Parvej Khan Portfolio Photo 2" 
              className="w-full h-80 object-cover rounded-2xl"
            />
            <div className="p-3 text-center">
              <h4 className="font-serif font-bold text-slate-900 text-base">Drx Parvej Khan</h4>
              <p className="text-xs text-slate-500 font-medium">Serving Lotan Bazar, Siddharthnagar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1 rounded-full">
            PROFESSIONAL EXPERTISE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mt-2">
            Pharmacist Skills & Specializations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-purple-300 transition flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* DEVELOPER SHOWCASE SECTION (Javed Alam) */}
      <section id="developer" className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-purple-100 space-y-8 relative overflow-hidden">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-purple-100 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-900 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-purple-200">
                <Code2 className="w-4 h-4 text-purple-700" />
                <span>SYSTEM DEVELOPER SHOWCASE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">
                {developerInfo.name}
              </h2>
              <p className="text-base font-bold text-purple-900">
                {developerInfo.title} • {developerInfo.location}
              </p>
            </div>

            {/* Developer Contact Quick Badges */}
            <div className="flex flex-col sm:flex-row gap-2 text-xs font-mono">
              <a
                href={`mailto:${developerInfo.email}`}
                className="bg-purple-50 hover:bg-purple-100 text-purple-900 px-4 py-2 rounded-full border border-purple-200 flex items-center gap-2 transition font-bold"
              >
                <Mail className="w-3.5 h-3.5 text-purple-700" />
                <span>{developerInfo.email}</span>
              </a>
              <a
                href={`tel:${developerInfo.phone}`}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full border border-emerald-200 flex items-center gap-2 transition font-bold"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>{developerInfo.phone}</span>
              </a>
            </div>
          </div>

          {/* Developer Bio & Education */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-serif font-bold text-xl text-slate-900 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-purple-700" />
                <span>Developer Summary</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {developerInfo.bio}
              </p>

              {/* Education Badge */}
              <div className="pt-2">
                <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 flex items-start gap-3">
                  <GraduationCap className="w-6 h-6 text-purple-700 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{developerInfo.education}</h4>
                    <p className="text-xs text-purple-900 font-bold">{developerInfo.university}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Skills Stack List */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-purple-100 space-y-4">
              <h3 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-emerald-600" />
                <span>Technical Stack</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">Languages</span>
                  <div className="flex flex-wrap gap-1.5">
                    {developerInfo.skills.languages.map((s, i) => (
                      <span key={i} className="bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold border border-purple-200">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">Frontend</span>
                  <div className="flex flex-wrap gap-1.5">
                    {developerInfo.skills.frontend.map((s, i) => (
                      <span key={i} className="bg-blue-50 text-blue-800 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold border border-blue-200">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">Backend & DB</span>
                  <div className="flex flex-wrap gap-1.5">
                    {developerInfo.skills.backend.concat(developerInfo.skills.database).map((s, i) => (
                      <span key={i} className="bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold border border-emerald-200">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Full-Stack Projects */}
          <div className="space-y-4 pt-4 border-t border-purple-100">
            <h3 className="font-serif font-bold text-xl text-slate-900 flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-purple-700" />
              <span>Full-Stack Projects Built by Javed Alam</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {developerInfo.projects.map((proj, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border transition duration-200 space-y-2 ${
                    proj.isCurrent
                      ? 'bg-purple-50/60 border-purple-300 shadow-xs'
                      : 'bg-white border-purple-100 hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <span>{proj.title}</span>
                      {proj.isCurrent && (
                        <span className="bg-emerald-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Active System
                        </span>
                      )}
                    </h4>
                  </div>
                  <p className="text-[11px] font-mono text-purple-900 font-bold">{proj.tech}</p>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{proj.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & Contact Section */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center space-y-10">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1 rounded-full">
            CONNECT WITH US
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-slate-900 tracking-tight mt-3">
            Social Media & Direct Contact
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
            Follow Drx Parvej Khan on social media or visit Life Care Medical Store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1: Social Profiles */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Social Profiles</h3>
            <div className="flex flex-col gap-2.5 text-xs font-semibold">
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline flex items-center justify-between bg-pink-50 p-2.5 rounded-xl border border-pink-200">
                <span className="flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a href={socialLinks.threads} target="_blank" rel="noopener noreferrer" className="text-slate-900 hover:underline flex items-center justify-between bg-slate-100 p-2.5 rounded-xl border border-slate-200">
                <span className="flex items-center gap-2"><Share2 className="w-4 h-4" /> Threads</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center justify-between bg-blue-50 p-2.5 rounded-xl border border-blue-200">
                <span className="flex items-center gap-2"><Facebook className="w-4 h-4" /> Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Store Address */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Pharmacy Address</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA'}
            </p>
            <div className="text-xs font-mono text-emerald-700 font-bold pt-2">
              Life Care Medical Store
            </div>
          </div>

          {/* Card 3: Contact Phone & Hours */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Phone & Hours</h3>
            <div className="text-xs text-slate-600 space-y-1 font-mono font-medium">
              <p>Ph: {settings.phone || '+91 98765 43210'}</p>
              <p>Alt: +91 98765 00001</p>
            </div>
            <p className="text-xs text-slate-500 font-medium pt-1">
              Open 7 Days a Week • <strong>8:00 AM – 10:00 PM</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E1B26] text-slate-400 py-8 px-6 text-xs border-t border-purple-950">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Pill className="w-4 h-4 text-purple-400" />
            <span className="font-bold text-white">Drx Parvej Khan</span>
            <span>• Owner, Life Care Medical Store</span>
            <span className="text-slate-600">|</span>
            <span>Designed & Engineered by <strong className="text-purple-300">Javed Alam (MERN Stack Developer)</strong></span>
          </div>

          <div className="flex items-center gap-4">
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a>
            <a href={socialLinks.threads} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Threads</a>
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
