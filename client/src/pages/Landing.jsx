// // import React from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import { 
// //   Pill, 
// //   ArrowRight, 
// //   ShieldCheck, 
// //   MapPin, 
// //   Phone, 
// //   Mail, 
// //   Clock, 
// //   CheckCircle2, 
// //   Sparkles,
// //   Award,
// //   HeartPulse,
// //   PackageCheck,
// //   Instagram,
// //   Facebook,
// //   Share2,
// //   ExternalLink,
// //   UserCheck,
// //   Stethoscope,
// //   BookOpen,
// //   MessageSquare,
// //   ChevronRight,
// //   Code2,
// //   Database,
// //   Terminal,
// //   Cpu,
// //   GraduationCap,
// //   FolderGit2,
// //   Layers,
// //   Check
// // } from 'lucide-react';
// // import { useAuth } from '../context/AuthContext';
// // import { useSettings } from '../context/SettingsContext';

// // import ownerPhoto1 from '../assets/owner_photo1.jpg';
// // import ownerPhoto2 from '../assets/owner_photo2.jpg';
// // import kpjLogo from '../assets/kpj_logo.jpg';
// // import ownerPortrait from '../assets/owner_portrait.png';

// // const Landing = () => {
// //   const { user } = useAuth();
// //   const { settings } = useSettings();
// //   const navigate = useNavigate();

// //   const handleLaunch = () => {
// //     if (user) {
// //       navigate('/dashboard');
// //     } else {
// //       navigate('/login');
// //     }
// //   };

// //   const socialLinks = {
// //     instagram: 'https://www.instagram.com/drx_parvej_khan/',
// //     threads: 'https://www.threads.com/@drx_parvej_khan?xmt=AQG0V2PiM-EyMKcyAcFOP_tgSJfBrPrbETY259_AvqkBT0Q',
// //     facebook: 'https://www.facebook.com/profile.php?id=100090263231716'
// //   };

// //   const developerInfo = {
// //     name: 'JAVED ALAM',
// //     title: 'MERN Stack Developer',
// //     email: 'javedkhan7786king@gmail.com',
// //     phone: '+91 8423264753',
// //     location: 'Gorakhpur, Uttar Pradesh',
// //     education: 'Bachelor of Computer Applications (BCA)',
// //     university: 'Deen Dayal Upadhyaya Gorakhpur University, Gorakhpur (Expected 2027)',
// //     bio: 'BCA student with hands-on experience building full-stack web applications using the MERN stack (MongoDB, Express, React, Node.js). Skilled in creating responsive, user-friendly interfaces with React and Tailwind CSS, and building secure, well-structured RESTful backend APIs with JWT authentication.',
// //     skills: {
// //       languages: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
// //       frontend: ['React.js', 'Redux Toolkit', 'Context API', 'Tailwind CSS', 'Bootstrap', 'jQuery'],
// //       backend: ['Node.js', 'Express.js', 'JWT Authentication', 'REST APIs'],
// //       database: ['MongoDB', 'Mongoose ORM'],
// //       tools: ['Git', 'GitHub', 'npm', 'VS Code']
// //     },
// //     projects: [
// //       {
// //         title: 'Pharmacy Management System',
// //         tech: 'React, Node.js, Express.js, MongoDB, JWT',
// //         desc: 'Developed a full-stack pharmacy management system to handle inventory, billing, POS thermal receipts, and role-based staff access.',
// //         isCurrent: true
// //       },
// //       {
// //         title: 'MY_BLOG — Full-Stack Blog Platform',
// //         tech: 'React, Redux Toolkit, Tailwind CSS, Express.js, MongoDB, JWT',
// //         desc: 'Built a full-stack blogging platform with CRUD post operations, secured REST APIs, and global Redux state management.'
// //       },
// //       {
// //         title: 'Product Portfolio App',
// //         tech: 'React, Context API, Tailwind CSS, Express.js, MongoDB',
// //         desc: 'Full-stack product showcase application with CRUD operations, Context API state management, and mobile-first UI.'
// //       },
// //       {
// //         title: 'School Management Dashboard',
// //         tech: 'React, Redux Toolkit, Tailwind CSS, Node.js, Express.js',
// //         desc: 'Role-based school admin dashboard with sidebar navigation and granular permissions for admin, teacher, librarian, and student views.'
// //       }
// //     ]
// //   };

// //   const skills = [
// //     {
// //       icon: Stethoscope,
// //       title: 'Pharmaceutical Dispensing & Prescriptions',
// //       desc: 'Expertise in validating doctor prescriptions, calculating accurate dosages, and ensuring patient medication safety.'
// //     },
// //     {
// //       icon: PackageCheck,
// //       title: 'Medicine Quality & Cold-Chain Control',
// //       desc: 'Strict temperature management for insulin, vaccines, and daily batch expiry audits guaranteeing 100% genuine products.'
// //     },
// //     {
// //       icon: HeartPulse,
// //       title: 'Patient Counseling & Chronic Care',
// //       desc: 'Personalized patient guidance for managing hypertension, diabetes, seasonal allergies, and wellness supplements.'
// //     },
// //     {
// //       icon: Award,
// //       title: 'Pharmacy Store Administration',
// //       desc: 'Chief Administrator of Life Care Medical Store, leading digital counter billing, supplier logistics, and customer service.'
// //     }
// //   ];

// //   return (
// //     <div className="min-h-screen bg-[#FAF8FC] text-slate-900 font-sans selection:bg-emerald-600 selection:text-white antialiased">
// //       {/* Top Navbar */}
// //       <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
// //         <div className="flex items-center gap-3">
// //           <img 
// //             src={kpjLogo} 
// //             alt="Drx Parvej Khan Logo" 
// //             className="w-12 h-10 rounded-xl object-cover shadow-md border border-purple-200"
// //           />
// //           <div>
// //             <span className="font-extrabold text-slate-900 text-lg tracking-tight block leading-none">
// //               Drx Parvej Khan
// //             </span>
// //             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
// //               Pharmacist Portfolio & Life Care Owner
// //             </span>
// //           </div>
// //         </div>

// //         <div className="flex items-center gap-3">
// //           <button
// //             onClick={handleLaunch}
// //             className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg transition-all duration-200 flex items-center gap-2 active:scale-95"
// //           >
// //             <span>{user ? 'Go to Dashboard' : 'Staff Portal Login'}</span>
// //             <ArrowRight className="w-4 h-4" />
// //           </button>
// //         </div>
// //       </header>

// //       {/* Hero Section Container */}
// //       <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16">
// //         <div className="bg-[#F3EEF8] rounded-[2.5rem] p-8 sm:p-14 border border-purple-100 shadow-sm relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10">
// //           {/* Left Text Column */}
// //           <div className="lg:w-1/2 space-y-6 text-left z-10">
// //             <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
// //               <Sparkles className="w-4 h-4 text-purple-700" />
// //               <span>REGISTERED PHARMACIST PORTFOLIO</span>
// //             </div>

// //             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-[1.1]">
// //               Drx Parvej Khan
// //             </h1>

// //             <p className="text-base sm:text-lg text-purple-900 font-bold tracking-wide">
// //               Registered Chief Pharmacist & Owner of Life Care Medical Store
// //             </p>

// //             <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
// //               Dedicated to serving the Lotan Bazar & Siddharthnagar community with authentic medicines, expert prescription consultation, and 24/7 emergency healthcare support.
// //             </p>

// //             {/* Social Accounts Pill Bar */}
// //             <div className="flex flex-wrap items-center gap-2.5 pt-2">
// //               <a
// //                 href={socialLinks.instagram}
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition active:scale-95"
// //               >
// //                 <Instagram className="w-4 h-4" />
// //                 <span>Instagram</span>
// //                 <ExternalLink className="w-3 h-3 opacity-80" />
// //               </a>

// //               <a
// //                 href={socialLinks.threads}
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 className="bg-slate-900 hover:bg-black text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition active:scale-95"
// //               >
// //                 <Share2 className="w-4 h-4 text-purple-400" />
// //                 <span>Threads</span>
// //                 <ExternalLink className="w-3 h-3 opacity-80" />
// //               </a>

// //               <a
// //                 href={socialLinks.facebook}
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition active:scale-95"
// //               >
// //                 <Facebook className="w-4 h-4" />
// //                 <span>Facebook</span>
// //                 <ExternalLink className="w-3 h-3 opacity-80" />
// //               </a>
// //             </div>

// //             <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
// //               <a
// //                 href="#about"
// //                 className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-sm px-8 py-4 rounded-full shadow-xl transition duration-200 flex items-center justify-center gap-3 active:scale-95"
// //               >
// //                 <span>Read Full Bio & Experience</span>
// //                 <ChevronRight className="w-4 h-4" />
// //               </a>

// //               <button
// //                 onClick={handleLaunch}
// //                 className="bg-white/90 hover:bg-white text-slate-900 border border-purple-200 font-bold text-sm px-6 py-4 rounded-full transition shadow-sm flex items-center justify-center gap-2"
// //               >
// //                 <ShieldCheck className="w-4 h-4 text-emerald-600" />
// //                 <span>Store Management Portal</span>
// //               </button>
// //             </div>
// //           </div>

// //           {/* Right Featured Portrait Photo Card */}
// //           <div className="lg:w-1/2 w-full z-10 flex justify-center">
// //             <div className="relative max-w-sm w-full">
// //               <div className="bg-white p-3.5 rounded-[2.5rem] shadow-2xl border border-purple-100 rotate-1 hover:rotate-0 transition duration-300">
// //                 <img 
// //                   src={ownerPortrait} 
// //                   alt="Drx Parvej Khan" 
// //                   className="rounded-[2rem] w-full h-[420px] object-cover shadow-inner"
// //                 />
// //               </div>

// //               {/* Status Badge */}
// //               <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-extrabold text-xs px-5 py-2 rounded-full shadow-xl border-2 border-white flex items-center gap-2 whitespace-nowrap">
// //                 <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
// //                 <span>Chief Pharmacist On-Duty</span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* About Me Section */}
// //       <section id="about" className="max-w-7xl mx-auto px-6 py-12">
// //         <div className="bg-white rounded-3xl p-8 sm:p-12 border border-purple-100 shadow-sm space-y-6">
// //           <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1.5 rounded-full w-max">
// //             <UserCheck className="w-4 h-4 text-purple-700" />
// //             <span>BIOGRAPHY & HEALTHCARE MISSION</span>
// //           </div>

// //           <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight">
// //             About Drx Parvej Khan (Parvej Alam)
// //           </h2>

// //           <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
// //             <p>
// //               Welcome to my portfolio! I am <strong>Drx Parvej Khan</strong> (Parvej Alam), a licensed registered pharmacist and founder of <strong>Life Care Medical Store</strong> located in Lotan Bazar, Siddharthnagar, Uttar Pradesh, INDIA.
// //             </p>
// //             <p>
// //               With extensive training in pharmaceutical sciences, prescription dispensing, and patient health consultation, my mission is to make authentic healthcare products and professional advice accessible to everyone in our region.
// //             </p>
// //             <p>
// //               Under my stewardship, Life Care Medical Store maintains 100% genuine pharma inventory, cold-chain vaccine storage, digital invoice logging, and emergency round-the-clock availability.
// //             </p>
// //           </div>

// //           {/* Credentials Badges */}
// //           <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
// //             <span className="bg-emerald-50 text-emerald-800 text-xs font-bold px-4 py-2 rounded-full border border-emerald-200 flex items-center gap-2">
// //               <CheckCircle2 className="w-4 h-4 text-emerald-600" />
// //               Life Care Certified
// //             </span>
// //             <span className="bg-purple-50 text-purple-800 text-xs font-bold px-4 py-2 rounded-full border border-purple-200 flex items-center gap-2">
// //               <Award className="w-4 h-4 text-purple-600" />
// //               Licensed Pharmacist
// //             </span>
// //             <span className="bg-blue-50 text-blue-800 text-xs font-bold px-4 py-2 rounded-full border border-blue-200 flex items-center gap-2">
// //               <MapPin className="w-4 h-4 text-blue-600" />
// //               Lotan Bazar, Siddharthnagar, UP
// //             </span>
// //           </div>
// //         </div>
// //       </section>



// //       {/* Skills & Expertise Section */}
// //       <section className="max-w-7xl mx-auto px-6 py-12">
// //         <div className="text-center mb-10">
// //           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1 rounded-full">
// //             PROFESSIONAL EXPERTISE
// //           </span>
// //           <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mt-2">
// //             Pharmacist Skills & Specializations
// //           </h2>
// //         </div>

// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {skills.map((s, idx) => {
// //             const Icon = s.icon;
// //             return (
// //               <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-purple-300 transition flex gap-4 items-start">
// //                 <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
// //                   <Icon className="w-6 h-6" />
// //                 </div>
// //                 <div className="space-y-1">
// //                   <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
// //                   <p className="text-xs text-slate-500 leading-relaxed font-medium">{s.desc}</p>
// //                 </div>
// //               </div>
// //             );
// //           })}
// //         </div>
// //       </section>

      
// //       {/* Social Media & Contact Section */}
// //       <section id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center space-y-10">
// //         <div>
// //           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1 rounded-full">
// //             CONNECT WITH US
// //           </span>
// //           <h2 className="text-3xl sm:text-5xl font-serif text-slate-900 tracking-tight mt-3">
// //             Social Media & Direct Contact
// //           </h2>
// //           <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
// //             Follow Drx Parvej Khan on social media or visit Life Care Medical Store.
// //           </p>
// //         </div>

// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
// //           {/* Card 1: Social Profiles */}
// //           <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
// //             <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
// //               <Share2 className="w-5 h-5" />
// //             </div>
// //             <h3 className="font-bold text-slate-900 text-base">Social Profiles</h3>
// //             <div className="flex flex-col gap-2.5 text-xs font-semibold">
// //               <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline flex items-center justify-between bg-pink-50 p-2.5 rounded-xl border border-pink-200">
// //                 <span className="flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram</span>
// //                 <ExternalLink className="w-3.5 h-3.5" />
// //               </a>
// //               <a href={socialLinks.threads} target="_blank" rel="noopener noreferrer" className="text-slate-900 hover:underline flex items-center justify-between bg-slate-100 p-2.5 rounded-xl border border-slate-200">
// //                 <span className="flex items-center gap-2"><Share2 className="w-4 h-4" /> Threads</span>
// //                 <ExternalLink className="w-3.5 h-3.5" />
// //               </a>
// //               <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center justify-between bg-blue-50 p-2.5 rounded-xl border border-blue-200">
// //                 <span className="flex items-center gap-2"><Facebook className="w-4 h-4" /> Facebook</span>
// //                 <ExternalLink className="w-3.5 h-3.5" />
// //               </a>
// //             </div>
// //           </div>

// //           {/* Card 2: Store Address */}
// //           <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
// //             <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
// //               <MapPin className="w-5 h-5" />
// //             </div>
// //             <h3 className="font-bold text-slate-900 text-base">Pharmacy Address</h3>
// //             <p className="text-xs text-slate-600 leading-relaxed font-medium">
// //               {settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA'}
// //             </p>
// //             <div className="text-xs font-mono text-emerald-700 font-bold pt-2">
// //               Life Care Medical Store
// //             </div>
// //           </div>

// //           {/* Card 3: Contact Phone & Hours */}
// //           <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
// //             <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
// //               <Phone className="w-5 h-5" />
// //             </div>
// //             <h3 className="font-bold text-slate-900 text-base">Phone & Hours</h3>
// //             <div className="text-xs text-slate-600 space-y-1 font-mono font-medium">
// //               <p>Ph: {settings.phone || '+91 98765 43210'}</p>
// //               <p>Alt: +91 98765 00001</p>
// //             </div>
// //             <p className="text-xs text-slate-500 font-medium pt-1">
// //               Open 7 Days a Week • <strong>8:00 AM – 10:00 PM</strong>
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Footer */}
// //       <footer className="bg-[#1E1B26] text-slate-400 py-8 px-6 text-xs border-t border-purple-950">
// //         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
// //           <div className="flex flex-wrap items-center gap-2">
// //             <Pill className="w-4 h-4 text-purple-400" />
// //             <span className="font-bold text-white">Drx Parvej Khan</span>
// //             <span>• Owner, Life Care Medical Store</span>
// //             <span className="text-slate-600">|</span>
// //             <span>Designed & Engineered by <strong className="text-purple-300">Javed Alam (MERN Stack Developer)</strong></span>
// //           </div>

// //           <div className="flex items-center gap-4">
// //             <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a>
// //             <a href={socialLinks.threads} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Threads</a>
// //             <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Facebook</a>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // };

// // export default Landing;






// // import React from 'react';
// // import { Link } from 'react-router-dom';
// // import { useNavigate } from 'react-router-dom';
// // import { motion, useScroll, useTransform } from 'framer-motion';
// // import { 
// //   Pill, ArrowRight, ShieldCheck, MapPin, Phone, Mail, Clock, CheckCircle2, 
// //   Sparkles, Award, HeartPulse, PackageCheck, Instagram, Facebook, Share2, 
// //   ExternalLink, UserCheck, Stethoscope, BookOpen, MessageSquare, ChevronRight
// // } from 'lucide-react';
// // import { useAuth } from '../context/AuthContext';
// // import { useSettings } from '../context/SettingsContext';

// // import ownerPhoto1 from '../assets/owner_photo1.jpg';
// // import ownerPhoto2 from '../assets/owner_photo2.jpg';
// // import kpjLogo from '../assets/kpj_logo.jpg';
// // import ownerPortrait from '../assets/owner_portrait.png';

// // // --- Animation Variants ---
// // const fadeInUp = {
// //   hidden: { opacity: 0, y: 40 },
// //   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
// // };

// // const staggerContainer = {
// //   hidden: { opacity: 0 },
// //   visible: {
// //     opacity: 1,
// //     transition: { staggerChildren: 0.15, delayChildren: 0.2 }
// //   }
// // };

// // const floatAnimation = {
// //   y: [0, -15, 0],
// //   transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
// // };

// // const shimmerButton = {
// //   hidden: { backgroundPosition: "200% center" },
// //   visible: { 
// //     backgroundPosition: "0% center",
// //     transition: { duration: 3, repeat: Infinity, ease: "linear" }
// //   }
// // };

// const Landing2 = () => {
//   const { user } = useAuth();
//   const { settings } = useSettings();
//   const navigate = useNavigate();
//   const { scrollYProgress } = useScroll();
//   const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

//   const handleLaunch = () => {
//     if (user) {
//       navigate('/dashboard');
//     } else {
//       navigate('/login');
//     }
//   };
//   const DEV_URL = 'https://portfolio-theta-gules-6gqhcqbpq3.vercel.app/';    
//   const socialLinks = {
//     instagram: 'https://www.instagram.com/drx_parvej_khan/',
//     threads: 'https://www.threads.com/@drx_parvej_khan?xmt=AQG0V2PiM-EyMKcyAcFOP_tgSJfBrPrbETY259_AvqkBT0Q',
//     facebook: 'https://www.facebook.com/profile.php?id=100090263231716'
//   };

//   const skills = [
//     {
//       icon: Stethoscope,
//       title: 'Pharmaceutical Dispensing & Prescriptions',
//       desc: 'Expertise in validating doctor prescriptions, calculating accurate dosages, and ensuring patient medication safety.'
//     },
//     {
//       icon: PackageCheck,
//       title: 'Medicine Quality & Cold-Chain Control',
//       desc: 'Strict temperature management for insulin, vaccines, and daily batch expiry audits guaranteeing 100% genuine products.'
//     },
//     {
//       icon: HeartPulse,
//       title: 'Patient Counseling & Chronic Care',
//       desc: 'Personalized patient guidance for managing hypertension, diabetes, seasonal allergies, and wellness supplements.'
//     },
//     {
//       icon: Award,
//       title: 'Pharmacy Store Administration',
//       desc: 'Chief Administrator of Life Care Medical Store, leading digital counter billing, supplier logistics, and customer service.'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-[#FAF8FC] text-slate-900 font-sans selection:bg-emerald-600 selection:text-white antialiased overflow-x-hidden">
      
//       {/* Animated Background Orbs */}
//       <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
//         <motion.div 
//           animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
//           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -top-20 -left-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"
//         />
//         <motion.div 
//           animate={{ x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
//           className="absolute top-1/3 -right-20 w-[30rem] h-[30rem] bg-emerald-300/10 rounded-full blur-3xl"
//         />
//         <motion.div 
//           animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
//           transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//           className="absolute -bottom-20 left-1/3 w-80 h-80 bg-blue-300/15 rounded-full blur-3xl"
//         />
//       </div>

//       {/* Top Navbar */}
//       <motion.header 
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-20"
//       >
//         <motion.div 
//           className="flex items-center gap-3"
//           whileHover={{ scale: 1.02 }}
//           transition={{ type: "spring", stiffness: 400 }}
//         >
//           <img 
//             src={kpjLogo} 
//             alt="Drx Parvej Khan Logo" 
//             className="w-12 h-10 rounded-xl object-cover shadow-md border border-purple-200"
//           />
//           <div>
//             <span className="font-extrabold text-slate-900 text-lg tracking-tight block leading-none">
//               Drx Parvej Khan
//             </span>
//             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
//               Pharmacist Portfolio & Life Care Owner
//             </span>
//           </div>
//         </motion.div>

//         <motion.button
//           onClick={handleLaunch}
//           whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(30, 27, 38, 0.4)" }}
//           whileTap={{ scale: 0.95 }}
//           className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg transition-all duration-200 flex items-center gap-2 relative overflow-hidden group"
//         >
//           <span className="relative z-10">{user ? 'Go to Dashboard' : 'Staff Portal Login'}</span>
//           <motion.div
//             animate={{ x: [0, 5, 0] }}
//             transition={{ duration: 1.5, repeat: Infinity }}
//           >
//             <ArrowRight className="w-4 h-4 relative z-10" />
//           </motion.div>
//           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
//         </motion.button>
//       </motion.header>

//       {/* Hero Section Container */}
//       <motion.section 
//         style={{ opacity: heroOpacity }}
//         className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16 relative z-10"
//       >
//         <motion.div 
//           variants={staggerContainer}
//           initial="hidden"
//           animate="visible"
//           className="bg-[#F3EEF8]/80 backdrop-blur-sm rounded-[2.5rem] p-8 sm:p-14 border border-purple-100 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10"
//         >
//           {/* Left Text Column */}
//           <div className="lg:w-1/2 space-y-6 text-left z-10">
//             <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-purple-100 text-purple-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-200">
//               <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
//                 <Sparkles className="w-4 h-4 text-purple-700" />
//               </motion.div>
//               <span>Registered Pharmacist Portfolio</span>
//             </motion.div>

//             <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-[1.1]">
//               Drx Parvej Khan
//             </motion.h1>

//             <motion.p variants={fadeInUp} className="text-base sm:text-lg text-purple-900 font-bold tracking-wide">
//               Registered Chief Pharmacist & Owner of Life Care Medical Store
//             </motion.p>

//             <motion.p variants={fadeInUp} className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
//               Dedicated to serving the Lotan Bazar & Siddharthnagar community with authentic medicines, expert prescription consultation, and 24/7 emergency healthcare support.
//             </motion.p>

//             {/* Social Accounts Pill Bar */}
//             <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-2.5 pt-2">
//               {[
//                 { name: 'Instagram', icon: Instagram, href: socialLinks.instagram, color: 'from-pink-500 via-red-500 to-yellow-500', hoverColor: 'hover:opacity-90' },
//                 { name: 'Threads', icon: Share2, href: socialLinks.threads, color: 'bg-slate-900', hoverColor: 'hover:bg-black' },
//                 { name: 'Facebook', icon: Facebook, href: socialLinks.facebook, color: 'bg-blue-600', hoverColor: 'hover:bg-blue-700' }
//               ].map((social, idx) => (
//                 <motion.a
//                   key={idx}
//                   href={social.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ scale: 1.05, y: -2 }}
//                   whileTap={{ scale: 0.95 }}
//                   className={`${social.color} ${social.hoverColor} text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition-all active:scale-95 relative overflow-hidden group`}
//                 >
//                   <social.icon className="w-4 h-4" />
//                   <span>{social.name}</span>
//                   <ExternalLink className="w-3 h-3 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
//                 </motion.a>
//               ))}
//             </motion.div>

//             <motion.div variants={fadeInUp} className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
//               <motion.a
//                 href="#about"
//                 whileHover={{ scale: 1.03, boxShadow: "0 20px 25px -5px rgba(30, 27, 38, 0.3)" }}
//                 whileTap={{ scale: 0.97 }}
//                 className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-sm px-8 py-4 rounded-full shadow-xl transition duration-200 flex items-center justify-center gap-3 relative overflow-hidden group"
//               >
//                 <span className="relative z-10">Read Full Bio & Experience</span>
//                 <motion.div animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
//                   <ChevronRight className="w-4 h-4 relative z-10" />
//                 </motion.div>
//               </motion.a>

//               <motion.button
//                 onClick={handleLaunch}
//                 whileHover={{ scale: 1.03, backgroundColor: "rgba(255, 255, 255, 1)" }}
//                 whileTap={{ scale: 0.97 }}
//                 className="bg-white/90 hover:bg-white text-slate-900 border border-purple-200 font-bold text-sm px-6 py-4 rounded-full transition shadow-sm flex items-center justify-center gap-2 group"
//               >
//                 <motion.div whileHover={{ rotate: 15 }} transition={{ type: "spring", stiffness: 300 }}>
//                   <ShieldCheck className="w-4 h-4 text-emerald-600" />
//                 </motion.div>
//                 <span>Store Management Portal</span>
//               </motion.button>
//             </motion.div>
//           </div>

//           {/* Right Featured Portrait Photo Card */}
//           <motion.div 
//             variants={fadeInUp}
//             className="lg:w-1/2 w-full z-10 flex justify-center"
//           >
//             <motion.div 
//               animate={floatAnimation}
//               className="relative max-w-sm w-full"
//             >
//               <motion.div 
//                 whileHover={{ rotate: 0, scale: 1.02 }}
//                 transition={{ type: "spring", stiffness: 300, damping: 20 }}
//                 className="bg-white p-3.5 rounded-[2.5rem] shadow-2xl border border-purple-100 rotate-1 transition duration-300"
//               >
//                 <img 
//                   src={ownerPortrait} 
//                   alt="Drx Parvej Khan" 
//                   className="rounded-[2rem] w-full h-[420px] object-cover shadow-inner"
//                 />
//               </motion.div>

//               {/* Status Badge */}
//               <motion.div 
//                 initial={{ scale: 0, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 transition={{ delay: 0.8, type: "spring", bounce: 0.5 }}
//                 className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-extrabold text-xs px-5 py-2 rounded-full shadow-xl border-2 border-white flex items-center gap-2 whitespace-nowrap"
//               >
//                 <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
//                 <span>Chief Pharmacist On-Duty</span>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         </motion.div>
//       </motion.section>

//       {/* About Me Section */}
//       <motion.section 
//         id="about" 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={staggerContainer}
//         className="max-w-7xl mx-auto px-6 py-12 relative z-10"
//       >
//         <motion.div variants={fadeInUp} className="bg-white rounded-3xl p-8 sm:p-12 border border-purple-100 shadow-lg space-y-6 relative overflow-hidden group">
//           <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-100 transition-colors duration-700" />
          
//           <motion.div variants={fadeInUp} className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1.5 rounded-full w-max relative z-10">
//             <UserCheck className="w-4 h-4 text-purple-700" />
//             <span>Biography & Healthcare Mission</span>
//           </motion.div>

//           <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight relative z-10">
//             About Drx Parvej Khan (Parvej Alam)
//           </motion.h2>

//           <motion.div variants={fadeInUp} className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium relative z-10">
//             <p>
//               Welcome to my portfolio! I am <strong>Drx Parvej Khan</strong> (Parvej Alam), a licensed registered pharmacist and founder of <strong>Life Care Medical Store</strong> located in Lotan Bazar, Siddharthnagar, Uttar Pradesh, INDIA.
//             </p>
//             <p>
//               With extensive training in pharmaceutical sciences, prescription dispensing, and patient health consultation, my mission is to make authentic healthcare products and professional advice accessible to everyone in our region.
//             </p>
//             <p>
//               Under my stewardship, Life Care Medical Store maintains 100% genuine pharma inventory, cold-chain vaccine storage, digital invoice logging, and emergency round-the-clock availability.
//             </p>
//           </motion.div>

//           {/* Credentials Badges */}
//           <motion.div variants={fadeInUp} className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3 relative z-10">
//             {[
//               { icon: CheckCircle2, text: 'Life Care Certified', color: 'emerald' },
//               { icon: Award, text: 'Licensed Pharmacist', color: 'purple' },
//               { icon: MapPin, text: 'Lotan Bazar, Siddharthnagar, UP', color: 'blue' }
//             ].map((badge, idx) => (
//               <motion.span 
//                 key={idx}
//                 whileHover={{ scale: 1.05, y: -2 }}
//                 className={`bg-${badge.color}-50 text-${badge.color}-800 text-xs font-bold px-4 py-2 rounded-full border border-${badge.color}-200 flex items-center gap-2 cursor-default`}
//               >
//                 <badge.icon className={`w-4 h-4 text-${badge.color}-600`} />
//                 {badge.text}
//               </motion.span>
//             ))}
//           </motion.div>
//         </motion.div>
//       </motion.section>

//       {/* Skills & Expertise Section */}
//       <motion.section 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.1 }}
//         variants={staggerContainer}
//         className="max-w-7xl mx-auto px-6 py-12 relative z-10"
//       >
//         <motion.div variants={fadeInUp} className="text-center mb-10">
//           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1 rounded-full">
//             Professional Expertise
//           </span>
//           <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mt-2">
//             Pharmacist Skills & Specializations
//           </h2>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {skills.map((s, idx) => {
//             const Icon = s.icon;
//             return (
//               <motion.div 
//                 key={idx} 
//                 variants={fadeInUp}
//                 whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)", borderColor: "rgba(168, 85, 247, 0.4)" }}
//                 className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm transition-all duration-300 flex gap-4 items-start group cursor-default"
//               >
//                 <motion.div 
//                   whileHover={{ rotate: 10, scale: 1.1 }}
//                   className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors"
//                 >
//                   <Icon className="w-6 h-6" />
//                 </motion.div>
//                 <div className="space-y-1">
//                   <h3 className="font-bold text-slate-900 text-base group-hover:text-purple-700 transition-colors">{s.title}</h3>
//                   <p className="text-xs text-slate-500 leading-relaxed font-medium">{s.desc}</p>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </motion.section>
      
//       {/* Social Media & Contact Section */}
//       <motion.section 
//         id="contact" 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.1 }}
//         variants={staggerContainer}
//         className="max-w-6xl mx-auto px-6 py-16 text-center space-y-10 relative z-10"
//       >
//         <motion.div variants={fadeInUp}>
//           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1 rounded-full">
//             Connect With Us
//           </span>
//           <h2 className="text-3xl sm:text-5xl font-serif text-slate-900 tracking-tight mt-3">
//             Social Media & Direct Contact
//           </h2>
//           <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
//             Follow Drx Parvej Khan on social media or visit Life Care Medical Store.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
//           {/* Card 1: Social Profiles */}
//           <motion.div 
//             variants={fadeInUp}
//             whileHover={{ y: -5 }}
//             className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 group hover:border-purple-200 transition-colors"
//           >
//             <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
//               <Share2 className="w-5 h-5" />
//             </motion.div>
//             <h3 className="font-bold text-slate-900 text-base">Social Profiles</h3>
//             <div className="flex flex-col gap-2.5 text-xs font-semibold">
//               {[
//                 { name: 'Instagram', icon: Instagram, href: socialLinks.instagram, color: 'pink' },
//                 { name: 'Threads', icon: Share2, href: socialLinks.threads, color: 'slate' },
//                 { name: 'Facebook', icon: Facebook, href: socialLinks.facebook, color: 'blue' }
//               ].map((social, idx) => (
//                 <motion.a 
//                   key={idx}
//                   href={social.href} 
//                   target="_blank" 
//                   rel="noopener noreferrer" 
//                   whileHover={{ x: 4 }}
//                   className={`text-${social.color}-600 hover:underline flex items-center justify-between bg-${social.color}-50 p-2.5 rounded-xl border border-${social.color}-200 group/link`}
//                 >
//                   <span className="flex items-center gap-2"><social.icon className="w-4 h-4" /> {social.name}</span>
//                   <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>

//           {/* Card 2: Store Address */}
//           <motion.div 
//             variants={fadeInUp}
//             whileHover={{ y: -5 }}
//             className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3 group hover:border-emerald-200 transition-colors"
//           >
//             <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
//               <MapPin className="w-5 h-5" />
//             </motion.div>
//             <h3 className="font-bold text-slate-900 text-base">Pharmacy Address</h3>
//             <p className="text-xs text-slate-600 leading-relaxed font-medium">
//               {settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA'}
//             </p>
//             <div className="text-xs font-mono text-emerald-700 font-bold pt-2">
//               Life Care Medical Store
//             </div>
//           </motion.div>

//           {/* Card 3: Contact Phone & Hours */}
//           <motion.div 
//             variants={fadeInUp}
//             whileHover={{ y: -5 }}
//             className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3 group hover:border-blue-200 transition-colors"
//           >
//             <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
//               <Phone className="w-5 h-5" />
//             </motion.div>
//             <h3 className="font-bold text-slate-900 text-base">Phone & Hours</h3>
//             <div className="text-xs text-slate-600 space-y-1 font-mono font-medium">
//               <p>Ph: {settings.phone || '+91 98765 43210'}</p>
//               <p>Alt: +91 98765 00001</p>
//             </div>
//             <p className="text-xs text-slate-500 font-medium pt-1">
//               Open 7 Days a Week • <strong>8:00 AM – 10:00 PM</strong>
//             </p>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* Footer */}
//       <motion.footer 
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         viewport={{ once: true }}
//         transition={{ duration: 1 }}
//         className="bg-[#1E1B26] text-slate-400 py-8 px-6 text-xs border-t border-purple-950 relative z-10"
//       >
//         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
//           <motion.div 
//             className="flex flex-wrap items-center gap-2"
//             initial={{ x: -20, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//           >
//             <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
//               <Pill className="w-4 h-4 text-purple-400" />
//             </motion.div>
//             <span className="font-bold text-white">Drx Parvej Khan</span>
//             <span>• Owner, Life Care Medical Store</span>
//             <span className="text-slate-600">|</span>
//             <span>Designed & Engineered by <Link to={DEV_URL}><strong className="text-purple-300">Javed Alam (MERN Stack Developer)</strong></Link></span>
//           </motion.div>

//           <motion.div 
//             className="flex items-center gap-4"
//             initial={{ x: 20, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.3 }}
//           >
//             {[
//               { name: 'Instagram', href: socialLinks.instagram },
//               { name: 'Threads', href: socialLinks.threads },
//               { name: 'Facebook', href: socialLinks.facebook }
//             ].map((link, idx) => (
//               <motion.a 
//                 key={idx}
//                 href={link.href} 
//                 target="_blank" 
//                 rel="noopener noreferrer" 
//                 whileHover={{ y: -2, color: "#ffffff" }}
//                 className="hover:text-white transition-colors"
//               >
//                 {link.name}
//               </motion.a>
//             ))}
//           </motion.div>
//         </div>
//       </motion.footer>
//     </div>
//   );
// };







// // this and comment part not touch by the ai 

// const DeveloperPortfolio = () => (
//   <>
//   {/* DEVELOPER SHOWCASE SECTION (Javed Alam) */}
//       <section id="developer" className="max-w-6xl mx-auto px-6 py-12">
//         <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-purple-100 space-y-8 relative overflow-hidden">
//           {/* Section Header */}
//           <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-purple-100 pb-6">
//             <div className="space-y-2">
//               <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-900 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-purple-200">
//                 <Code2 className="w-4 h-4 text-purple-700" />
//                 <span>SYSTEM DEVELOPER SHOWCASE</span>
//               </div>
//               <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">
//                 {developerInfo.name}
//               </h2>
//               <p className="text-base font-bold text-purple-900">
//                 {developerInfo.title} • {developerInfo.location}
//               </p>
//             </div>

//             {/* Developer Contact Quick Badges */}
//             <div className="flex flex-col sm:flex-row gap-2 text-xs font-mono">
//               <a
//                 href={`mailto:${developerInfo.email}`}
//                 className="bg-purple-50 hover:bg-purple-100 text-purple-900 px-4 py-2 rounded-full border border-purple-200 flex items-center gap-2 transition font-bold"
//               >
//                 <Mail className="w-3.5 h-3.5 text-purple-700" />
//                 <span>{developerInfo.email}</span>
//               </a>
//               <a
//                 href={`tel:${developerInfo.phone}`}
//                 className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full border border-emerald-200 flex items-center gap-2 transition font-bold"
//               >
//                 <Phone className="w-3.5 h-3.5 text-emerald-600" />
//                 <span>{developerInfo.phone}</span>
//               </a>
//             </div>
//           </div>

//           {/* Developer Bio & Education */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="md:col-span-2 space-y-4">
//               <h3 className="font-serif font-bold text-xl text-slate-900 flex items-center gap-2">
//                 <Terminal className="w-5 h-5 text-purple-700" />
//                 <span>Developer Summary</span>
//               </h3>
//               <p className="text-sm text-slate-600 leading-relaxed font-medium">
//                 {developerInfo.bio}
//               </p>

//               {/* Education Badge */}
//               <div className="pt-2">
//                 <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 flex items-start gap-3">
//                   <GraduationCap className="w-6 h-6 text-purple-700 shrink-0 mt-0.5" />
//                   <div>
//                     <h4 className="font-bold text-slate-900 text-sm">{developerInfo.education}</h4>
//                     <p className="text-xs text-purple-900 font-bold">{developerInfo.university}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Technical Skills Stack List */}
//             <div className="bg-slate-50 p-6 rounded-3xl border border-purple-100 space-y-4">
//               <h3 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-2">
//                 <Cpu className="w-5 h-5 text-emerald-600" />
//                 <span>Technical Stack</span>
//               </h3>

//               <div className="space-y-3 text-xs">
//                 <div>
//                   <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">Languages</span>
//                   <div className="flex flex-wrap gap-1.5">
//                     {developerInfo.skills.languages.map((s, i) => (
//                       <span key={i} className="bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold border border-purple-200">{s}</span>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">Frontend</span>
//                   <div className="flex flex-wrap gap-1.5">
//                     {developerInfo.skills.frontend.map((s, i) => (
//                       <span key={i} className="bg-blue-50 text-blue-800 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold border border-blue-200">{s}</span>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">Backend & DB</span>
//                   <div className="flex flex-wrap gap-1.5">
//                     {developerInfo.skills.backend.concat(developerInfo.skills.database).map((s, i) => (
//                       <span key={i} className="bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold border border-emerald-200">{s}</span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Featured Full-Stack Projects */}
//           <div className="space-y-4 pt-4 border-t border-purple-100">
//             <h3 className="font-serif font-bold text-xl text-slate-900 flex items-center gap-2">
//               <FolderGit2 className="w-5 h-5 text-purple-700" />
//               <span>Full-Stack Projects Built by Javed Alam</span>
//             </h3>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {developerInfo.projects.map((proj, idx) => (
//                 <div
//                   key={idx}
//                   className={`p-5 rounded-2xl border transition duration-200 space-y-2 ${
//                     proj.isCurrent
//                       ? 'bg-purple-50/60 border-purple-300 shadow-xs'
//                       : 'bg-white border-purple-100 hover:border-purple-300'
//                   }`}
//                 >
//                   <div className="flex items-center justify-between">
//                     <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
//                       <span>{proj.title}</span>
//                       {proj.isCurrent && (
//                         <span className="bg-emerald-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
//                           Active System
//                         </span>
//                       )}
//                     </h4>
//                   </div>
//                   <p className="text-[11px] font-mono text-purple-900 font-bold">{proj.tech}</p>
//                   <p className="text-xs text-slate-600 leading-relaxed font-medium">{proj.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
//       </>

// )
// const GallarySection = () => (<>
//       {/* Photo Gallery Showcase */}
//       <section className="max-w-6xl mx-auto px-6 py-10">
//         <div className="text-center mb-8">
//           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-3.5 py-1 rounded-full">
//             PORTFOLIO GALLERY
//           </span>
//           <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mt-2">
//             Drx Parvej Khan Photo Gallery
//           </h2>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
//           {/* Photo 1: Close-up Portrait Card */}
//           <div className="bg-white p-3.5 rounded-3xl shadow-lg border border-purple-100 hover:shadow-xl transition">
//             <img 
//               src={ownerPortrait} 
//               alt="Drx Parvej Khan Portrait" 
//               className="w-full h-80 object-cover rounded-2xl"
//             />
//             <div className="p-3 text-center">
//               <h4 className="font-serif font-bold text-slate-900 text-base">Drx Parvej Khan</h4>
//               <p className="text-xs text-purple-700 font-bold">Chief Pharmacist Portrait</p>
//             </div>
//           </div>

//           {/* Photo 2: Sitting Card */}
//           <div className="bg-white p-3.5 rounded-3xl shadow-lg border border-purple-100 hover:shadow-xl transition">
//             <img 
//               src={ownerPhoto1} 
//               alt="Drx Parvej Khan Portfolio Photo 1" 
//               className="w-full h-80 object-cover rounded-2xl"
//             />
//             <div className="p-3 text-center">
//               <h4 className="font-serif font-bold text-slate-900 text-base">Drx Parvej Khan</h4>
//               <p className="text-xs text-slate-500 font-medium">Store Administrator & Pharmacist</p>
//             </div>
//           </div>

//           {/* Photo 3: Standing Card */}
//           <div className="bg-white p-3.5 rounded-3xl shadow-lg border border-purple-100 hover:shadow-xl transition">
//             <img 
//               src={ownerPhoto2} 
//               alt="Drx Parvej Khan Portfolio Photo 2" 
//               className="w-full h-80 object-cover rounded-2xl"
//             />
//              <div className="p-3 text-center">
//               <h4 className="font-serif font-bold text-slate-900 text-base">Drx Parvej Khan</h4>
//               <p className="text-xs text-slate-500 font-medium">Serving Lotan Bazar, Siddharthnagar</p>
//             </div>
//           </div>
//         </div>
//       </section> 
//       </>
//       )










// import React, { useRef } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
// import { 
//   Pill, ArrowRight, ShieldCheck, MapPin, Phone, Mail, Clock, CheckCircle2, 
//   Sparkles, Award, HeartPulse, PackageCheck, Instagram, Facebook, Share2, 
//   ExternalLink, UserCheck, Stethoscope, ChevronRight, Zap, Users, Target
// } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import { useSettings } from '../context/SettingsContext';

// import kpjLogo from '../assets/kpj_logo.jpg';
// import ownerPortrait from '../assets/owner_portrait.png';

// // --- 3D & Animation Variants ---
// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
// };

// const float = (delay = 0) => ({
//   y: [0, -12, 0],
//   transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay }
// });

// // Reusable 3D Tilt Card Component
// const TiltCard = ({ children, className = "" }) => {
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
//   const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

//   const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
//   const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const width = rect.width;
//     const height = rect.height;
//     const mouseX = e.clientX - rect.left;
//     const mouseY = e.clientY - rect.top;
//     const xPct = mouseX / width - 0.5;
//     const yPct = mouseY / height - 0.5;
//     x.set(xPct);
//     y.set(yPct);
//   };

//   const handleMouseLeave = () => {
//     x.set(0);
//     y.set(0);
//   };

//   return (
//     <motion.div
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//       style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
//       className={`relative transition-shadow duration-300 ${className}`}
//     >
//       {children}
//     </motion.div>
//   );
// };

// const Landing3 = () => {
//   const { user } = useAuth();
//   const { settings } = useSettings();
//   const navigate = useNavigate();
//   const containerRef = useRef(null);
  
//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
//   const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
//   const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

//   const handleLaunch = () => navigate(user ? '/dashboard' : '/login');

//   const socialLinks = {
//     instagram: 'https://www.instagram.com/drx_parvej_khan/',
//     threads: 'https://www.threads.com/@drx_parvej_khan?xmt=AQG0V2PiM-EyMKcyAcFOP_tgSJfBrPrbETY259_AvqkBT0Q',
//     facebook: 'https://www.facebook.com/profile.php?id=100090263231716'
//   };

//   const stats = [
//     { icon: Users, value: "10,000+", label: "Patients Served", color: "bg-purple-100 text-purple-700" },
//     { icon: Award, value: "15+", label: "Years Experience", color: "bg-emerald-100 text-emerald-700" },
//     { icon: Target, value: "100%", label: "Genuine Medicines", color: "bg-blue-100 text-blue-700" },
//     { icon: Zap, value: "24/7", label: "Emergency Care", color: "bg-amber-100 text-amber-700" }
//   ];

//   const services = [
//     { icon: Stethoscope, title: 'Prescription Dispensing', desc: 'Expert validation and accurate dosage calculation for patient safety.', color: 'from-purple-500 to-indigo-500' },
//     { icon: HeartPulse, title: 'Patient Counseling', desc: 'Personalized chronic care management for hypertension and diabetes.', color: 'from-rose-500 to-pink-500' },
//     { icon: PackageCheck, title: 'Cold-Chain Control', desc: 'Strict temperature management for insulin and vaccines.', color: 'from-emerald-500 to-teal-500' },
//     { icon: ShieldCheck, title: 'Quality Assurance', desc: 'Daily batch expiry audits guaranteeing 100% genuine products.', color: 'from-blue-500 to-cyan-500' }
//   ];

//   return (
//     <div ref={containerRef} className="min-h-screen bg-[#FAF8FC] text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-900 overflow-x-hidden">
      
//       {/* Scroll Progress Bar */}
//       <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-purple-500 to-blue-500 origin-left z-[60]" style={{ scaleX }} />

//       {/* Soft Animated Background Blobs (Light Theme) */}
//       <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
//         <motion.div animate={{ x: [0, 30, 0], y: [0, 40, 0], scale: [1, 1.1, 1] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[100px]" />
//         <motion.div animate={{ x: [0, -40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-emerald-200/20 rounded-full blur-[120px]" />
//         <motion.div animate={{ x: [0, 20, 0], y: [0, -50, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute -bottom-20 left-1/3 w-[400px] h-[400px] bg-blue-200/30 rounded-full blur-[100px]" />
//       </div>

//       {/* Sticky Navbar (Always Visible, Light Glassmorphism) */}
//       <motion.header 
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm"
//       >
//         <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//           <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400 }}>
//             <div className="relative">
//               <div className="absolute inset-0 bg-emerald-400 rounded-xl blur-md opacity-20" />
//               <img src={kpjLogo} alt="Logo" className="relative w-12 h-10 rounded-xl object-cover border border-slate-200 shadow-sm" />
//             </div>
//             <div>
//               <span className="font-extrabold text-slate-900 text-lg tracking-tight block leading-none">Drx Parvej Khan</span>
//               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Pharmacist & Life Care Owner</span>
//             </div>
//           </motion.div>

//           <motion.button
//             onClick={handleLaunch}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="group relative px-6 py-3 rounded-full bg-slate-900 text-white font-bold text-sm overflow-hidden shadow-lg shadow-slate-900/20"
//           >
//             <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <span className="relative flex items-center gap-2">
//               {user ? 'Go to Dashboard' : 'Staff Portal Login'}
//               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//             </span>
//           </motion.button>
//         </div>
//       </motion.header>

//       {/* Hero Section with 3D Perspective Layout */}
//       <motion.section style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-24">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
          
//           {/* Left Content */}
//           <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-8">
//             <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
//               <Sparkles className="w-4 h-4" />
//               <span>Registered Pharmacist Portfolio</span>
//             </motion.div>

//             <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-serif text-slate-900 tracking-tight leading-[1.1]">
//               Healthcare <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-purple-600">You Can Trust.</span>
//             </motion.h1>

//             <motion.p variants={fadeInUp} className="text-lg text-slate-600 font-medium leading-relaxed max-w-lg">
//               Dedicated to serving the Lotan Bazar & Siddharthnagar community with authentic medicines, expert prescription consultation, and 24/7 emergency healthcare support.
//             </motion.p>

//             {/* 3D Stats Grid */}
//             <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4 pt-4">
//               {stats.map((stat, idx) => (
//                 <TiltCard key={idx} className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300">
//                   <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
//                     <stat.icon className="w-5 h-5" />
//                   </div>
//                   <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
//                   <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
//                 </TiltCard>
//               ))}
//             </motion.div>

//             <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
//               <motion.a href="#about" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 rounded-full bg-slate-900 text-white font-bold shadow-xl shadow-slate-900/20 flex items-center gap-2">
//                 Read Full Bio <ChevronRight className="w-4 h-4" />
//               </motion.a>
//               <motion.button onClick={handleLaunch} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 rounded-full bg-white text-slate-900 border border-slate-200 font-bold shadow-sm hover:border-emerald-300 transition-colors flex items-center gap-2">
//                 <ShieldCheck className="w-4 h-4 text-emerald-600" /> Portal Access
//               </motion.button>
//             </motion.div>
//           </motion.div>

//           {/* Right: 3D Floating Composition */}
//           <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="relative [perspective:1000px]">
//             <TiltCard className="relative mx-auto max-w-md">
//               {/* Main Portrait Card */}
//               <div className="relative bg-white p-4 rounded-[2.5rem] shadow-2xl border border-slate-100">
//                 <div className="relative rounded-[2rem] overflow-hidden">
//                   <img src={ownerPortrait} alt="Drx Parvej Khan" className="w-full h-[480px] object-cover" />
//                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  
//                   {/* Floating On-Duty Badge */}
//                   <motion.div 
//                     initial={{ scale: 0, y: 20 }}
//                     animate={{ scale: 1, y: 0 }}
//                     transition={{ delay: 1, type: "spring", bounce: 0.5 }}
//                     className="absolute bottom-6 left-6 right-6"
//                   >
//                     <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-sm shadow-lg border border-emerald-100">
//                       <span className="relative flex h-3 w-3">
//                         <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                         <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
//                       </span>
//                       <span className="font-bold text-slate-900 text-sm">Chief Pharmacist On-Duty</span>
//                     </div>
//                   </motion.div>
//                 </div>
//               </div>

//               {/* Floating 3D Elements around the card */}
//               <motion.div animate={float(0)} className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
//                     <Award className="w-5 h-5 text-purple-600" />
//                   </div>
//                   <div>
//                     <div className="text-xs text-slate-500 font-medium">Status</div>
//                     <div className="text-sm font-bold text-slate-900">Licensed</div>
//                   </div>
//                 </div>
//               </motion.div>

//               <motion.div animate={float(1.5)} className="absolute -bottom-4 -left-8 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
//                     <CheckCircle2 className="w-5 h-5 text-emerald-600" />
//                   </div>
//                   <div>
//                     <div className="text-xs text-slate-500 font-medium">Quality</div>
//                     <div className="text-sm font-bold text-slate-900">100% Genuine</div>
//                   </div>
//                 </div>
//               </motion.div>
//             </TiltCard>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* Services Section (Bento Grid with 3D Hover) */}
//       <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
//         <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
//           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-4 py-1.5 rounded-full">Professional Expertise</span>
//           <h2 className="text-4xl lg:text-5xl font-serif text-slate-900 tracking-tight mt-4">Pharmacist Skills & Specializations</h2>
//         </motion.div>

//         <div className="grid md:grid-cols-2 gap-6 [perspective:1000px]">
//           {services.map((service, idx) => (
//             <TiltCard key={idx} className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:border-purple-200 transition-all duration-500">
//               <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
//                 <service.icon className="w-7 h-7 text-white" />
//               </div>
//               <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-purple-700 transition-colors">{service.title}</h3>
//               <p className="text-slate-600 leading-relaxed">{service.desc}</p>
//             </TiltCard>
//           ))}
//         </div>
//       </section>

//       {/* About Section with Overlapping 3D Layout */}
//       <section id="about" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
//         <div className="relative rounded-[3rem] bg-slate-900 overflow-hidden shadow-2xl">
//           {/* Background Pattern */}
//           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-slate-900 to-slate-900" />
          
//           <div className="relative grid lg:grid-cols-2 gap-12 p-12 lg:p-20 items-center">
//             <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
//               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
//                 <UserCheck className="w-4 h-4" />
//                 <span>Biography & Healthcare Mission</span>
//               </div>
              
//               <h2 className="text-4xl lg:text-5xl font-serif text-white tracking-tight">About Drx Parvej Khan</h2>
              
//               <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
//                 <p>I am <strong className="text-white">Drx Parvej Khan</strong> (Parvej Alam), a licensed registered pharmacist and founder of <strong className="text-white">Life Care Medical Store</strong> located in Lotan Bazar, Siddharthnagar, Uttar Pradesh, INDIA.</p>
//                 <p>With extensive training in pharmaceutical sciences, my mission is to make authentic healthcare products and professional advice accessible to everyone in our region, maintaining 100% genuine pharma inventory and emergency round-the-clock availability.</p>
//               </div>

//               <div className="flex flex-wrap gap-3 pt-4">
//                 {['Life Care Certified', 'Licensed Pharmacist', 'Cold-Chain Storage'].map((badge, idx) => (
//                   <motion.span key={idx} whileHover={{ scale: 1.05, y: -2 }} className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-white backdrop-blur-sm cursor-default">
//                     {badge}
//                   </motion.span>
//                 ))}
//               </div>
//             </motion.div>

//             <motion.div initial={{ opacity: 0, scale: 0.9, rotateY: 10 }} whileInView={{ opacity: 1, scale: 1, rotateY: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative [perspective:1000px]">
//               <div className="relative rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl">
//                 <img src={ownerPortrait} alt="About Drx Parvej Khan" className="w-full h-[450px] object-cover" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
//                 <div className="absolute bottom-8 left-8 right-8">
//                   <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
//                     <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
//                       <CheckCircle2 className="w-6 h-6 text-white" />
//                     </div>
//                     <div>
//                       <div className="font-bold text-white text-lg">100% Genuine Medicines</div>
//                       <div className="text-sm text-slate-300">Quality & Safety Guaranteed</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
//         <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
//           <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-4 py-1.5 rounded-full">Connect With Us</span>
//           <h2 className="text-4xl lg:text-5xl font-serif text-slate-900 tracking-tight mt-4">Social Media & Direct Contact</h2>
//         </motion.div>

//         <div className="grid md:grid-cols-3 gap-6">
//           {[
//             { icon: MapPin, title: 'Pharmacy Address', info: settings.address || 'Lotan Bazar, Siddharthnagar, UP', sub: 'Life Care Medical Store', color: 'bg-purple-50 text-purple-700 border-purple-200' },
//             { icon: Phone, title: 'Phone & Hours', info: settings.phone || '+91 98765 43210', sub: 'Open 7 Days: 8:00 AM – 10:00 PM', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
//             { icon: Share2, title: 'Social Profiles', info: 'Instagram, Threads, Facebook', sub: 'Follow for health tips & updates', color: 'bg-blue-50 text-blue-700 border-blue-200' }
//           ].map((item, idx) => (
//             <TiltCard key={idx} className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
//               <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
//                 <item.icon className="w-6 h-6" />
//               </div>
//               <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
//               <p className="text-slate-900 font-medium">{item.info}</p>
//               <p className="text-slate-500 text-sm mt-1">{item.sub}</p>
              
//               {idx === 2 && (
//                 <div className="flex gap-3 mt-6">
//                   {[Instagram, Facebook, Share2].map((Icon, i) => (
//                     <motion.a key={i} href={Object.values(socialLinks)[i]} target="_blank" rel="noopener noreferrer" whileHover={{ y: -3 }} className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center`}>
//                       <Icon className="w-4 h-4" />
//                     </motion.a>
//                   ))}
//                 </div>
//               )}
//             </TiltCard>
//           ))}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="relative z-10 bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
//           <div className="flex flex-wrap items-center gap-2 text-sm">
//             <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
//               <Pill className="w-4 h-4 text-emerald-400" />
//             </motion.div>
//             <span className="font-bold text-white">Drx Parvej Khan</span>
//             <span>• Owner, Life Care Medical Store</span>
//             <span className="text-slate-600">|</span>
//             <span>Designed & Engineered by <Link to="https://portfolio-theta-gules-6gqhcqbpq3.vercel.app/" target="_blank" className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors">Javed Alam</Link></span>
//           </div>

//           <div className="flex items-center gap-4">
//             {[Instagram, Facebook, Share2].map((Icon, idx) => (
//               <motion.a key={idx} href={Object.values(socialLinks)[idx]} target="_blank" rel="noopener noreferrer" whileHover={{ y: -3, color: "#ffffff" }} className="hover:text-white transition-colors">
//                 <Icon className="w-5 h-5" />
//               </motion.a>
//             ))}
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };





















// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
// import { 
//   Pill, ArrowRight, ShieldCheck, MapPin, Phone, Mail, Clock, CheckCircle2, 
//   Sparkles, Award, HeartPulse, PackageCheck, Instagram, Facebook, Share2, 
//   ExternalLink, UserCheck, Stethoscope, BookOpen, MessageSquare, ChevronRight
// } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import { useSettings } from '../context/SettingsContext';

// import ownerPhoto1 from '../assets/owner_photo1.jpg';
// import ownerPhoto2 from '../assets/owner_photo2.jpg';
// import kpjLogo from '../assets/kpj_logo.jpg';
// import ownerPortrait from '../assets/owner_portrait.png';

// // --- Animation Variants ---
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.1, delayChildren: 0.1 }
//   }
// };

// const textReveal = {
//   hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
//   visible: { 
//     opacity: 1, 
//     y: 0, 
//     filter: "blur(0px)",
//     transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
//   }
// };

// const floatAnimation = {
//   y: [0, -15, 0],
//   transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
// };

// // --- 3D Tilt Card Component ---
// const TiltCard = ({ children, className = "" }) => {
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const rotateX = useTransform(y, [-200, 200], [6, -6]);
//   const rotateY = useTransform(x, [-200, 200], [-6, 6]);
//   const springConfig = { damping: 20, stiffness: 300 };
//   const smoothRotateX = useSpring(rotateX, springConfig);
//   const smoothRotateY = useSpring(rotateY, springConfig);

//   const handleMouseMove = (event) => {
//     const rect = event.currentTarget.getBoundingClientRect();
//     const centerX = rect.left + rect.width / 2;
//     const centerY = rect.top + rect.height / 2;
//     x.set(event.clientX - centerX);
//     y.set(event.clientY - centerY);
//   };

//   const handleMouseLeave = () => {
//     x.set(0);
//     y.set(0);
//   };

//   return (
//     <motion.div
//       style={{ 
//         rotateX: smoothRotateX, 
//         rotateY: smoothRotateY, 
//         transformStyle: "preserve-3d",
//       }}
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//       className={`relative transition-shadow duration-300 ${className}`}
//     >
//       {children}
//     </motion.div>
//   );
// };

// // --- Magnetic Button Component ---
// const MagneticButton = ({ children, onClick, className = "", variant = "primary" }) => {
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const springConfig = { damping: 15, stiffness: 150 };
//   const springX = useSpring(x, springConfig);
//   const springY = useSpring(y, springConfig);

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const centerX = rect.left + rect.width / 2;
//     const centerY = rect.top + rect.height / 2;
//     x.set((e.clientX - centerX) * 0.15);
//     y.set((e.clientY - centerY) * 0.15);
//   };

//   const handleMouseLeave = () => {
//     x.set(0);
//     y.set(0);
//   };

//   const baseStyles = "relative overflow-hidden font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 active:scale-95 group";
//   const variants = {
//     primary: "bg-[#1E1B26] text-white hover:bg-[#2A2636] hover:shadow-[0_10px_30px_-5px_rgba(30,27,38,0.4)]",
//     secondary: "bg-white/80 backdrop-blur-md text-slate-900 border border-purple-200 hover:bg-white hover:shadow-[0_10px_30px_-5px_rgba(168,85,247,0.2)]",
//   };

//   return (
//     <motion.button
//       onClick={onClick}
//       style={{ x: springX, y: springY }}
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//       whileTap={{ scale: 0.95 }}
//       className={`${baseStyles} ${variants[variant]} ${className}`}
//     >
//       <span className="relative z-10 flex items-center gap-2">{children}</span>
//       <motion.div
//         className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out"
//       />
//     </motion.button>
//   );
// };

// const Landing3 = () => {
//   const { user } = useAuth();
//   const { settings } = useSettings();
//   const navigate = useNavigate();
//   const { scrollYProgress } = useScroll();
  
//   const [scrolled, setScrolled] = useState(false);
//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleLaunch = () => {
//     if (user) {
//       navigate('/dashboard');
//     } else {
//       navigate('/login');
//     }
//   };

//   const DEV_URL = 'https://portfolio-theta-gules-6gqhcqbpq3.vercel.app/';    
//   const socialLinks = {
//     instagram: 'https://www.instagram.com/drx_parvej_khan/',
//     threads: 'https://www.threads.com/@drx_parvej_khan?xmt=AQG0V2PiM-EyMKcyAcFOP_tgSJfBrPrbETY259_AvqkBT0Q',
//     facebook: 'https://www.facebook.com/profile.php?id=100090263231716'
//   };

//   const skills = [
//     {
//       icon: Stethoscope,
//       title: 'Pharmaceutical Dispensing & Prescriptions',
//       desc: 'Expertise in validating doctor prescriptions, calculating accurate dosages, and ensuring patient medication safety.'
//     },
//     {
//       icon: PackageCheck,
//       title: 'Medicine Quality & Cold-Chain Control',
//       desc: 'Strict temperature management for insulin, vaccines, and daily batch expiry audits guaranteeing 100% genuine products.'
//     },
//     {
//       icon: HeartPulse,
//       title: 'Patient Counseling & Chronic Care',
//       desc: 'Personalized patient guidance for managing hypertension, diabetes, seasonal allergies, and wellness supplements.'
//     },
//     {
//       icon: Award,
//       title: 'Pharmacy Store Administration',
//       desc: 'Chief Administrator of Life Care Medical Store, leading digital counter billing, supplier logistics, and customer service.'
//     }
//   ];

//   const socialStyles = {
//     pink: "bg-pink-50/80 text-pink-600 border-pink-200/50 hover:bg-pink-100",
//     slate: "bg-slate-50/80 text-slate-900 border-slate-200/50 hover:bg-slate-100",
//     blue: "bg-blue-50/80 text-blue-600 border-blue-200/50 hover:bg-blue-100"
//   };

//   const badgeStyles = {
//     emerald: "bg-emerald-50/80 text-emerald-800 border-emerald-200/50",
//     purple: "bg-purple-50/80 text-purple-800 border-purple-200/50",
//     blue: "bg-blue-50/80 text-blue-800 border-blue-200/50"
//   };

//   const badgeIconStyles = {
//     emerald: "text-emerald-600",
//     purple: "text-purple-600",
//     blue: "text-blue-600"
//   };

//   return (
//     <div className="min-h-screen bg-[#FAF8FC] text-slate-900 font-sans selection:bg-emerald-600 selection:text-white antialiased overflow-x-hidden relative">
      
//       {/* Scroll Progress Indicator */}
//       <motion.div
//         className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-emerald-500 origin-left z-[60]"
//         style={{ scaleX: scrollYProgress }}
//       />

//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAF8FC]/50 to-[#FAF8FC]" />
        
//         <motion.div 
//           animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
//           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -top-20 -left-20 w-[30rem] h-[30rem] bg-purple-400/20 rounded-full blur-[100px]"
//         />
//         <motion.div 
//           animate={{ x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
//           className="absolute top-1/3 -right-20 w-[30rem] h-[30rem] bg-emerald-400/10 rounded-full blur-[100px]"
//         />
//         <motion.div 
//           animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
//           transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//           className="absolute -bottom-20 left-1/3 w-80 h-80 bg-blue-400/15 rounded-full blur-[80px]"
//         />
//       </div>

//       {/* Fixed Top Navbar */}
//       <motion.nav 
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//           scrolled 
//             ? "bg-white/70 backdrop-blur-2xl border-b border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)]" 
//             : "bg-transparent"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//           <motion.div 
//             className="flex items-center gap-3"
//             whileHover={{ scale: 1.02 }}
//             transition={{ type: "spring", stiffness: 400 }}
//           >
//             <img 
//               src={kpjLogo} 
//               alt="Drx Parvej Khan Logo" 
//               className="w-12 h-10 rounded-xl object-cover shadow-md border border-purple-200/50"
//             />
//             <div>
//               <span className="font-extrabold text-slate-900 text-lg tracking-tight block leading-none">
//                 Drx Parvej Khan
//               </span>
//               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
//                 Pharmacist Portfolio & Life Care Owner
//               </span>
//             </div>
//           </motion.div>

//           <MagneticButton onClick={handleLaunch} variant="primary">
//             <span>{user ? 'Go to Dashboard' : 'Staff Portal Login'}</span>
//             <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
//               <ArrowRight className="w-4 h-4" />
//             </motion.div>
//           </MagneticButton>
//         </div>
//       </motion.nav>

//       {/* Hero Section Container */}
//       <motion.section 
//         className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-16 relative z-10"
//       >
//         <motion.div 
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="relative bg-white/60 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-14 border border-white/50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10 group"
//         >
//           <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

//           {/* Left Text Column */}
//           <div className="lg:w-1/2 space-y-6 text-left z-10">
//             <motion.div variants={textReveal} className="inline-flex items-center gap-2 bg-purple-100/80 backdrop-blur-md text-purple-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-200/50">
//               <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
//                 <Sparkles className="w-4 h-4 text-purple-700" />
//               </motion.div>
//               <span>Registered Pharmacist Portfolio</span>
//             </motion.div>

//             <motion.h1 variants={textReveal} className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-900 tracking-tight leading-[1.1]">
//               Drx Parvej Khan
//             </motion.h1>

//             <motion.p variants={textReveal} className="text-base sm:text-lg text-purple-900 font-bold tracking-wide">
//               Registered Chief Pharmacist & Owner of Life Care Medical Store
//             </motion.p>

//             <motion.p variants={textReveal} className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
//               Dedicated to serving the Lotan Bazar & Siddharthnagar community with authentic medicines, expert prescription consultation, and 24/7 emergency healthcare support.
//             </motion.p>

//             {/* Social Accounts Pill Bar */}
//             <motion.div variants={textReveal} className="flex flex-wrap items-center gap-2.5 pt-2">
//               {[
//                 { name: 'Instagram', icon: Instagram, href: socialLinks.instagram, gradient: 'bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500' },
//                 { name: 'Threads', icon: Share2, href: socialLinks.threads, gradient: 'bg-slate-900' },
//                 { name: 'Facebook', icon: Facebook, href: socialLinks.facebook, gradient: 'bg-blue-600' }
//               ].map((social, idx) => (
//                 <motion.a
//                   key={idx}
//                   href={social.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ scale: 1.05, y: -2 }}
//                   whileTap={{ scale: 0.95 }}
//                   className={`${social.gradient} hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 transition-all active:scale-95 relative overflow-hidden group`}
//                 >
//                   <social.icon className="w-4 h-4" />
//                   <span>{social.name}</span>
//                   <ExternalLink className="w-3 h-3 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
//                 </motion.a>
//               ))}
//             </motion.div>

//             <motion.div variants={textReveal} className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
//               <MagneticButton onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} variant="primary" className="px-8 py-4">
//                 <span>Read Full Bio & Experience</span>
//                 <motion.div animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
//                   <ChevronRight className="w-4 h-4" />
//                 </motion.div>
//               </MagneticButton>

//               <MagneticButton onClick={handleLaunch} variant="secondary" className="px-6 py-4">
//                 <motion.div whileHover={{ rotate: 15 }} transition={{ type: "spring", stiffness: 300 }}>
//                   <ShieldCheck className="w-4 h-4 text-emerald-600" />
//                 </motion.div>
//                 <span>Store Management Portal</span>
//               </MagneticButton>
//             </motion.div>
//           </div>

//           {/* Right Featured Portrait Photo Card */}
//           <motion.div 
//             variants={textReveal}
//             className="lg:w-1/2 w-full z-10 flex justify-center perspective-1000"
//           >
//             <TiltCard className="relative max-w-sm w-full">
//               <motion.div 
//                 animate={floatAnimation}
//                 className="relative"
//               >
//                 <div className="relative p-[2px] rounded-[2.5rem] bg-gradient-to-br from-purple-500/50 via-transparent to-emerald-500/50">
//                   <div className="bg-white p-3.5 rounded-[2.4rem] shadow-2xl border border-purple-100/50 backdrop-blur-sm">
//                     <img 
//                       src={ownerPortrait} 
//                       alt="Drx Parvej Khan" 
//                       className="rounded-[2rem] w-full h-[420px] object-cover shadow-inner"
//                     />
//                   </div>
//                 </div>

//                 {/* Status Badge */}
//                 <motion.div 
//                   initial={{ scale: 0, opacity: 0 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                   transition={{ delay: 0.8, type: "spring", bounce: 0.5 }}
//                   className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-emerald-600/90 backdrop-blur-md text-white font-extrabold text-xs px-5 py-2.5 rounded-full shadow-xl border border-white/20 flex items-center gap-2 whitespace-nowrap"
//                 >
//                   <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
//                   <span>Chief Pharmacist On-Duty</span>
//                 </motion.div>
//               </motion.div>
//             </TiltCard>
//           </motion.div>
//         </motion.div>
//       </motion.section>

//       {/* About Me Section */}
//       <motion.section 
//         id="about" 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={containerVariants}
//         className="max-w-7xl mx-auto px-6 py-12 relative z-10"
//       >
//         <TiltCard className="w-full">
//           <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] space-y-6 overflow-hidden group">
//             <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/20 transition-colors duration-700" />
            
//             <motion.div variants={textReveal} className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 backdrop-blur-md px-3.5 py-1.5 rounded-full w-max relative z-10 border border-purple-200/50">
//               <UserCheck className="w-4 h-4 text-purple-700" />
//               <span>Biography & Healthcare Mission</span>
//             </motion.div>

//             <motion.h2 variants={textReveal} className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight relative z-10">
//               About Drx Parvej Khan <span className="text-slate-400 font-sans text-2xl block sm:inline sm:ml-2">(Parvej Alam)</span>
//             </motion.h2>

//             <motion.div variants={textReveal} className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium relative z-10">
//               <p>
//                 Welcome to my portfolio! I am <strong className="text-slate-900">Drx Parvej Khan</strong> (Parvej Alam), a licensed registered pharmacist and founder of <strong className="text-slate-900">Life Care Medical Store</strong> located in Lotan Bazar, Siddharthnagar, Uttar Pradesh, INDIA.
//               </p>
//               <p>
//                 With extensive training in pharmaceutical sciences, prescription dispensing, and patient health consultation, my mission is to make authentic healthcare products and professional advice accessible to everyone in our region.
//               </p>
//               <p>
//                 Under my stewardship, Life Care Medical Store maintains 100% genuine pharma inventory, cold-chain vaccine storage, digital invoice logging, and emergency round-the-clock availability.
//               </p>
//             </motion.div>

//             <motion.div variants={textReveal} className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3 relative z-10">
//               {[
//                 { icon: CheckCircle2, text: 'Life Care Certified', color: 'emerald' },
//                 { icon: Award, text: 'Licensed Pharmacist', color: 'purple' },
//                 { icon: MapPin, text: 'Lotan Bazar, Siddharthnagar, UP', color: 'blue' }
//               ].map((badge, idx) => (
//                 <motion.span 
//                   key={idx}
//                   whileHover={{ scale: 1.05, y: -2 }}
//                   className={`${badgeStyles[badge.color]} text-xs font-bold px-4 py-2 rounded-full border flex items-center gap-2 cursor-default shadow-sm backdrop-blur-sm`}
//                 >
//                   <badge.icon className={`w-4 h-4 ${badgeIconStyles[badge.color]}`} />
//                   {badge.text}
//                 </motion.span>
//               ))}
//             </motion.div>
//           </div>
//         </TiltCard>
//       </motion.section>

//       {/* Skills & Expertise Section */}
//       <motion.section 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.1 }}
//         variants={containerVariants}
//         className="max-w-7xl mx-auto px-6 py-12 relative z-10"
//       >
//         <motion.div variants={textReveal} className="text-center mb-10">
//           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-purple-200/50">
//             Professional Expertise
//           </span>
//           <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mt-4">
//             Pharmacist Skills & Specializations
//           </h2>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {skills.map((s, idx) => {
//             const Icon = s.icon;
//             return (
//               <TiltCard key={idx} className="h-full">
//                 <div className="relative h-full bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/50 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] flex gap-4 items-start group cursor-default hover:border-purple-200/50 transition-colors duration-300">
//                   <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-emerald-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//                   <motion.div 
//                     whileHover={{ rotate: 10, scale: 1.1 }}
//                     className="relative z-10 w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors border border-purple-100"
//                   >
//                     <Icon className="w-6 h-6" />
//                   </motion.div>
//                   <div className="relative z-10 space-y-1">
//                     <h3 className="font-bold text-slate-900 text-base group-hover:text-purple-700 transition-colors">{s.title}</h3>
//                     <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">{s.desc}</p>
//                   </div>
//                 </div>
//               </TiltCard>
//             );
//           })}
//         </div>
//       </motion.section>
      
//       {/* Social Media & Contact Section */}
//       <motion.section 
//         id="contact" 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.1 }}
//         variants={containerVariants}
//         className="max-w-6xl mx-auto px-6 py-16 text-center space-y-10 relative z-10"
//       >
//         <motion.div variants={textReveal}>
//           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-purple-200/50">
//             Connect With Us
//           </span>
//           <h2 className="text-3xl sm:text-5xl font-serif text-slate-900 tracking-tight mt-4">
//             Social Media & Direct Contact
//           </h2>
//           <p className="text-xs sm:text-sm text-slate-500 font-medium mt-3 max-w-lg mx-auto">
//             Follow Drx Parvej Khan on social media or visit Life Care Medical Store.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
//           {/* Card 1: Social Profiles */}
//           <TiltCard className="h-full">
//             <div className="relative h-full bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/50 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] space-y-4 group hover:border-purple-200/50 transition-colors duration-300">
//               <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//               <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="relative z-10 w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center border border-purple-100">
//                 <Share2 className="w-5 h-5" />
//               </motion.div>
//               <h3 className="relative z-10 font-bold text-slate-900 text-base">Social Profiles</h3>
//               <div className="relative z-10 flex flex-col gap-2.5 text-xs font-semibold">
//                 {[
//                   { name: 'Instagram', icon: Instagram, href: socialLinks.instagram, style: socialStyles.pink },
//                   { name: 'Threads', icon: Share2, href: socialLinks.threads, style: socialStyles.slate },
//                   { name: 'Facebook', icon: Facebook, href: socialLinks.facebook, style: socialStyles.blue }
//                 ].map((social, idx) => (
//                   <motion.a 
//                     key={idx}
//                     href={social.href} 
//                     target="_blank" 
//                     rel="noopener noreferrer" 
//                     whileHover={{ x: 4 }}
//                     className={`${social.style} flex items-center justify-between p-2.5 rounded-xl border transition-all duration-300 group/link`}
//                   >
//                     <span className="flex items-center gap-2"><social.icon className="w-4 h-4" /> {social.name}</span>
//                     <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
//                   </motion.a>
//                 ))}
//               </div>
//             </div>
//           </TiltCard>

//           {/* Card 2: Store Address */}
//           <TiltCard className="h-full">
//             <div className="relative h-full bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/50 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] space-y-3 group hover:border-emerald-200/50 transition-colors duration-300">
//               <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//               <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="relative z-10 w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
//                 <MapPin className="w-5 h-5" />
//               </motion.div>
//               <h3 className="relative z-10 font-bold text-slate-900 text-base">Pharmacy Address</h3>
//               <p className="relative z-10 text-xs text-slate-600 leading-relaxed font-medium">
//                 {settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA'}
//               </p>
//               <div className="relative z-10 text-xs font-mono text-emerald-700 font-bold pt-2">
//                 Life Care Medical Store
//               </div>
//             </div>
//           </TiltCard>

//           {/* Card 3: Contact Phone & Hours */}
//           <TiltCard className="h-full">
//             <div className="relative h-full bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/50 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] space-y-3 group hover:border-blue-200/50 transition-colors duration-300">
//               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//               <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="relative z-10 w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-100">
//                 <Phone className="w-5 h-5" />
//               </motion.div>
//               <h3 className="relative z-10 font-bold text-slate-900 text-base">Phone & Hours</h3>
//               <div className="relative z-10 text-xs text-slate-600 space-y-1 font-mono font-medium">
//                 <p>Ph: {settings.phone || '+91 98765 43210'}</p>
//                 <p>Alt: +91 98765 00001</p>
//               </div>
//               <p className="relative z-10 text-xs text-slate-500 font-medium pt-1">
//                 Open 7 Days a Week • <strong className="text-slate-700">8:00 AM – 10:00 PM</strong>
//               </p>
//             </div>
//           </TiltCard>
//         </div>
//       </motion.section>

//       {/* Footer */}
//       <motion.footer 
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         viewport={{ once: true }}
//         transition={{ duration: 1 }}
//         className="bg-[#1E1B26]/90 backdrop-blur-xl text-slate-400 py-8 px-6 text-xs border-t border-white/10 relative z-10 mt-12"
//       >
//         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
//           <motion.div 
//             className="flex flex-wrap items-center gap-2"
//             initial={{ x: -20, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//           >
//             <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
//               <Pill className="w-4 h-4 text-purple-400" />
//             </motion.div>
//             <span className="font-bold text-white">Drx Parvej Khan</span>
//             <span>• Owner, Life Care Medical Store</span>
//             <span className="text-slate-600">|</span>
//             <span>Designed & Engineered by <Link to={DEV_URL} target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:text-purple-200 transition-colors font-bold">Javed Alam (MERN Stack Developer)</Link></span>
//           </motion.div>

//           <motion.div 
//             className="flex items-center gap-4"
//             initial={{ x: 20, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.3 }}
//           >
//             {[
//               { name: 'Instagram', href: socialLinks.instagram },
//               { name: 'Threads', href: socialLinks.threads },
//               { name: 'Facebook', href: socialLinks.facebook }
//             ].map((link, idx) => (
//               <motion.a 
//                 key={idx}
//                 href={link.href} 
//                 target="_blank" 
//                 rel="noopener noreferrer" 
//                 whileHover={{ y: -2, color: "#ffffff" }}
//                 className="hover:text-white transition-colors"
//               >
//                 {link.name}
//               </motion.a>
//             ))}
//           </motion.div>
//         </div>
//       </motion.footer>
//     </div>
//   );
// };

// export default Landing3;


























// import React, { useEffect, useRef, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import {
//   motion,
//   useScroll,
//   useTransform,
//   useMotionValue,
//   useSpring,
//   useReducedMotion,
// } from 'framer-motion';
// import {
//   Pill, ArrowRight, ShieldCheck, MapPin, Phone, Clock, CheckCircle2,
//   Sparkles, Award, HeartPulse, PackageCheck, Instagram, Facebook, Share2,
//   ExternalLink, UserCheck, Stethoscope, ChevronRight
// } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import { useSettings } from '../context/SettingsContext';

// import ownerPortrait from '../assets/owner_portrait.png';
// import kpjLogo from '../assets/kpj_logo.jpg';

// /* ------------------------------------------------------------------ */
// /*  Animation variants                                                 */
// /* ------------------------------------------------------------------ */
// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.15, delayChildren: 0.2 }
//   }
// };

// const floatAnimation = {
//   y: [0, -15, 0],
//   transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
// };

// /* ------------------------------------------------------------------ */
// /*  Small reusable primitives                                          */
// /* ------------------------------------------------------------------ */

// // A wrapper that adds a subtle mouse-driven 3D tilt to its children.
// const TiltCard = ({ children, className = '', maxTilt = 10, glow = true, style = {} }) => {
//   const ref = useRef(null);
//   const reduceMotion = useReducedMotion();

//   const rx = useMotionValue(0);
//   const ry = useMotionValue(0);
//   const rotateX = useSpring(rx, { stiffness: 250, damping: 20 });
//   const rotateY = useSpring(ry, { stiffness: 250, damping: 20 });

//   const glowX = useMotionValue(50);
//   const glowY = useMotionValue(50);

//   const handleMove = (e) => {
//     if (reduceMotion || !ref.current) return;
//     const rect = ref.current.getBoundingClientRect();
//     const px = (e.clientX - rect.left) / rect.width;
//     const py = (e.clientY - rect.top) / rect.height;
//     ry.set((px - 0.5) * maxTilt * 2);
//     rx.set(-(py - 0.5) * maxTilt * 2);
//     glowX.set(px * 100);
//     glowY.set(py * 100);
//   };

//   const handleLeave = () => {
//     rx.set(0);
//     ry.set(0);
//   };

//   return (
//     <motion.div
//       ref={ref}
//       onMouseMove={handleMove}
//       onMouseLeave={handleLeave}
//       style={{
//         rotateX: reduceMotion ? 0 : rotateX,
//         rotateY: reduceMotion ? 0 : rotateY,
//         transformStyle: 'preserve-3d',
//         transformPerspective: 1200,
//         ...style
//       }}
//       className={`relative group ${className}`}
//     >
//       {glow && (
//         <motion.div
//           aria-hidden="true"
//           className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//           style={{
//             background: useTransform(
//               [glowX, glowY],
//               ([gx, gy]) => `radial-gradient(320px circle at ${gx}% ${gy}%, rgba(147,51,234,0.16), transparent 60%)`
//             )
//           }}
//         />
//       )}
//       {children}
//     </motion.div>
//   );
// };

// // A button with a magnetic hover pull, glow and shine sweep.
// const MagneticButton = ({ as = 'button', className = '', children, ...props }) => {
//   const ref = useRef(null);
//   const reduceMotion = useReducedMotion();
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
//   const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

//   const handleMove = (e) => {
//     if (reduceMotion || !ref.current) return;
//     const rect = ref.current.getBoundingClientRect();
//     const relX = e.clientX - (rect.left + rect.width / 2);
//     const relY = e.clientY - (rect.top + rect.height / 2);
//     x.set(relX * 0.25);
//     y.set(relY * 0.35);
//   };

//   const handleLeave = () => {
//     x.set(0);
//     y.set(0);
//   };

//   const Comp = motion[as] || motion.button;

//   return (
//     <Comp
//       ref={ref}
//       onMouseMove={handleMove}
//       onMouseLeave={handleLeave}
//       style={{ x: sx, y: sy }}
//       whileTap={{ scale: 0.96 }}
//       className={`relative overflow-hidden isolate ${className}`}
//       {...props}
//     >
//       <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
//       <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
//     </Comp>
//   );
// };

// /* ------------------------------------------------------------------ */
// /*  Main component                                                     */
// /* ------------------------------------------------------------------ */

// const Landing = () => {
//   const { user } = useAuth();
//   const { settings } = useSettings();
//   const navigate = useNavigate();
//   const { scrollYProgress } = useScroll();
//   const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
//   const reduceMotion = useReducedMotion();

//   const [scrolled, setScrolled] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 24);
//     window.addEventListener('scroll', onScroll, { passive: true });
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   // Track which section is in view to highlight the nav link.
//   useEffect(() => {
//     const ids = ['home', 'about', 'skills', 'contact'];
//     const sections = ids
//       .map((id) => document.getElementById(id))
//       .filter(Boolean);

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) setActiveSection(entry.target.id);
//         });
//       },
//       { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
//     );

//     sections.forEach((s) => observer.observe(s));
//     return () => observer.disconnect();
//   }, []);

//   const handleLaunch = () => {
//     if (user) {
//       navigate('/dashboard');
//     } else {
//       navigate('/login');
//     }
//   };

//   const DEV_URL = 'https://portfolio-theta-gules-6gqhcqbpq3.vercel.app/';

//   const socialLinks = {
//     instagram: 'https://www.instagram.com/drx_parvej_khan/',
//     threads: 'https://www.threads.com/@drx_parvej_khan?xmt=AQG0V2PiM-EyMKcyAcFOP_tgSJfBrPrbETY259_AvqkBT0Q',
//     facebook: 'https://www.facebook.com/profile.php?id=100090263231716'
//   };

//   const navLinks = [
//     { id: 'home', label: 'Home' },
//     { id: 'about', label: 'About' },
//     { id: 'skills', label: 'Expertise' },
//     { id: 'contact', label: 'Contact' }
//   ];

//   const skills = [
//     {
//       icon: Stethoscope,
//       title: 'Pharmaceutical Dispensing & Prescriptions',
//       desc: 'Expertise in validating doctor prescriptions, calculating accurate dosages, and ensuring patient medication safety.'
//     },
//     {
//       icon: PackageCheck,
//       title: 'Medicine Quality & Cold-Chain Control',
//       desc: 'Strict temperature management for insulin, vaccines, and daily batch expiry audits guaranteeing 100% genuine products.'
//     },
//     {
//       icon: HeartPulse,
//       title: 'Patient Counseling & Chronic Care',
//       desc: 'Personalized patient guidance for managing hypertension, diabetes, seasonal allergies, and wellness supplements.'
//     },
//     {
//       icon: Award,
//       title: 'Pharmacy Store Administration',
//       desc: 'Chief Administrator of Life Care Medical Store, leading digital counter billing, supplier logistics, and customer service.'
//     }
//   ];

//   return (
//     <div className="relative min-h-screen bg-[#FAF8FC] text-slate-900 font-sans selection:bg-emerald-600 selection:text-white antialiased overflow-x-hidden">

//       {/* Scroll progress indicator */}
//       <motion.div
//         aria-hidden="true"
//         className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-purple-500 via-fuchsia-400 to-emerald-500"
//         style={{ scaleX: scrollYProgress }}
//       />

//       {/* ---------------------------------------------------------- */}
//       {/*  Ambient background: grid, aurora blobs, noise              */}
//       {/* ---------------------------------------------------------- */}
//       <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
//         {/* faint grid */}
//         <div
//           className="absolute inset-0 opacity-[0.35]"
//           style={{
//             backgroundImage:
//               'linear-gradient(to right, rgba(148,110,199,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,110,199,0.08) 1px, transparent 1px)',
//             backgroundSize: '56px 56px',
//             maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)'
//           }}
//         />

//         {/* aurora + floating blobs */}
//         <motion.div
//           animate={reduceMotion ? {} : { x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
//           transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
//           className="absolute -top-20 -left-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"
//         />
//         <motion.div
//           animate={reduceMotion ? {} : { x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
//           transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
//           className="absolute top-1/3 -right-20 w-[30rem] h-[30rem] bg-emerald-300/10 rounded-full blur-3xl"
//         />
//         <motion.div
//           animate={reduceMotion ? {} : { x: [0, 30, 0], y: [0, -40, 0] }}
//           transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
//           className="absolute -bottom-20 left-1/3 w-80 h-80 bg-blue-300/15 rounded-full blur-3xl"
//         />
//         <motion.div
//           animate={reduceMotion ? {} : { opacity: [0.15, 0.3, 0.15] }}
//           transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
//           className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-[26rem] bg-gradient-to-b from-fuchsia-200/30 via-purple-200/10 to-transparent blur-3xl"
//         />

//         {/* subtle noise texture */}
//         <svg className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-multiply">
//           <filter id="noiseFilter">
//             <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
//           </filter>
//           <rect width="100%" height="100%" filter="url(#noiseFilter)" />
//         </svg>
//       </div>

//       {/* ---------------------------------------------------------- */}
//       {/*  Navbar — fixed, glass, always visible                      */}
//       {/* ---------------------------------------------------------- */}
//       <motion.header
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         // transition={{ duration: 0.8, ease: 'easeOut' }}
//         className={`fixed top-0 inset-x-0 z-50 transition-shadow duration-300 ${
//           scrolled ? 'shadow-[0_8px_30px_rgba(30,27,38,0.08)]' : 'shadow-none'
//         }`}
//       >
//         <div
//           className={`border-b transition-colors duration-300 ${
//             scrolled ? 'bg-white/70 border-purple-100' : 'bg-white/30 border-white/40'
//           } backdrop-blur-xl`}
//         >
//           <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//             <motion.a
//               href="#home"
//               className="flex items-center gap-3"
//               whileHover={{ scale: 1.02 }}
//               transition={{ type: 'spring', stiffness: 400 }}
//             >
//               <motion.img
//                 src={kpjLogo}
//                 alt="Drx Parvej Khan Logo"
//                 whileHover={{ rotate: 4 }}
//                 className="w-11 h-9 rounded-xl object-cover shadow-md border border-purple-200"
//               />
//               <div>
//                 <span className="font-extrabold text-slate-900 text-base tracking-tight block leading-none">
//                   Drx Parvej Khan
//                 </span>
//                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
//                   Pharmacist Portfolio & Life Care Owner
//                 </span>
//               </div>
//             </motion.a>

//             {/* Nav links with active highlight + hover underline */}
//             <nav className="hidden md:flex items-center gap-1">
//               {navLinks.map((link) => (
//                 <a
//                   key={link.id}
//                   href={`#${link.id}`}
//                   className="relative px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-purple-800 transition-colors group"
//                 >
//                   <span className={activeSection === link.id ? 'text-purple-900' : ''}>{link.label}</span>
//                   <span
//                     className={`absolute left-4 right-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-purple-600 to-emerald-500 origin-left transition-transform duration-300 ${
//                       activeSection === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
//                     }`}
//                   />
//                 </a>
//               ))}
//             </nav>

//             <MagneticButton
//               onClick={handleLaunch}
//               className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg group"
//               whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(30, 27, 38, 0.4)' }}
//             >
//               <span>{user ? 'Go to Dashboard' : 'Staff Portal Login'}</span>
//               <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
//                 <ArrowRight className="w-4 h-4" />
//               </motion.span>
//             </MagneticButton>
//           </div>
//         </div>
//       </motion.header>

//       {/* Spacer so fixed navbar doesn't overlap content */}
//       <div className="h-[76px]" />

//       {/* ---------------------------------------------------------- */}
//       {/*  Hero                                                        */}
//       {/* ---------------------------------------------------------- */}
//       <motion.section
//         id="home"
//         style={{ opacity: heroOpacity }}
//         className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16 relative z-10"
//       >
//         <TiltCard
//           maxTilt={3}
//           glow={false}
//           className="rounded-[2.5rem]"
//         >
//           <motion.div
//             variants={staggerContainer}
//             initial="hidden"
//             animate="visible"
//             className="bg-[#F3EEF8]/70 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-14 border border-white/60 shadow-[0_20px_60px_-15px_rgba(88,28,135,0.25)] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10"
//           >
//             {/* gradient border sheen */}
//             <div className="pointer-events-none absolute inset-0 rounded-[2.5rem] p-px bg-gradient-to-br from-purple-300/40 via-white/10 to-emerald-200/30 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />

//             {/* Left Text Column */}
//             <div className="lg:w-1/2 space-y-6 text-left z-10">
//               <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-purple-100/80 backdrop-blur-sm text-purple-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-200">
//                 <motion.div animate={reduceMotion ? {} : { rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
//                   <Sparkles className="w-4 h-4 text-purple-700" />
//                 </motion.div>
//                 <span>Registered Pharmacist Portfolio</span>
//               </motion.div>

//               <motion.h1
//                 variants={fadeInUp}
//                 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.1] bg-clip-text text-transparent bg-[length:200%_auto] bg-gradient-to-r from-slate-900 via-purple-800 to-slate-900 animate-[gradientShift_6s_ease_infinite]"
//               >
//                 Drx Parvej Khan
//               </motion.h1>

//               <motion.p variants={fadeInUp} className="text-base sm:text-lg text-purple-900 font-bold tracking-wide">
//                 Registered Chief Pharmacist & Owner of Life Care Medical Store
//               </motion.p>

//               <motion.p variants={fadeInUp} className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
//                 Dedicated to serving the Lotan Bazar & Siddharthnagar community with authentic medicines, expert prescription consultation, and 24/7 emergency healthcare support.
//               </motion.p>

//               {/* Social Accounts Pill Bar */}
//               <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-2.5 pt-2">
//                 {[
//                   { name: 'Instagram', icon: Instagram, href: socialLinks.instagram, bg: 'bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500', hoverColor: 'hover:opacity-90' },
//                   { name: 'Threads', icon: Share2, href: socialLinks.threads, bg: 'bg-slate-900', hoverColor: 'hover:bg-black' },
//                   { name: 'Facebook', icon: Facebook, href: socialLinks.facebook, bg: 'bg-blue-600', hoverColor: 'hover:bg-blue-700' }
//                 ].map((social, idx) => (
//                   <MagneticButton
//                     key={idx}
//                     as="a"
//                     href={social.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className={`${social.bg} ${social.hoverColor} text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md`}
//                   >
//                     <social.icon className="w-4 h-4" />
//                     <span>{social.name}</span>
//                     <ExternalLink className="w-3 h-3 opacity-80" />
//                   </MagneticButton>
//                 ))}
//               </motion.div>

//               <motion.div variants={fadeInUp} className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
//                 <MagneticButton
//                   as="a"
//                   href="#about"
//                   className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-sm px-8 py-4 rounded-full shadow-xl shadow-purple-900/10"
//                 >
//                   <span>Read Full Bio & Experience</span>
//                   <motion.span animate={reduceMotion ? {} : { x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
//                     <ChevronRight className="w-4 h-4" />
//                   </motion.span>
//                 </MagneticButton>

//                 <MagneticButton
//                   onClick={handleLaunch}
//                   className="bg-white/80 backdrop-blur-sm hover:bg-white text-slate-900 border border-purple-200 font-bold text-sm px-6 py-4 rounded-full shadow-sm"
//                 >
//                   <motion.span whileHover={{ rotate: 15 }} transition={{ type: 'spring', stiffness: 300 }} className="inline-flex">
//                     <ShieldCheck className="w-4 h-4 text-emerald-600" />
//                   </motion.span>
//                   <span>Store Management Portal</span>
//                 </MagneticButton>
//               </motion.div>
//             </div>

//             {/* Right Featured Portrait Photo Card */}
//             <motion.div variants={fadeInUp} className="lg:w-1/2 w-full z-10 flex justify-center">
//               <TiltCard maxTilt={8} className="max-w-sm w-full" style={{ transformStyle: 'preserve-3d' }}>
//                 <motion.div animate={reduceMotion ? {} : floatAnimation} className="relative">
//                   {/* glow behind image */}
//                   <div className="absolute -inset-6 bg-gradient-to-tr from-purple-400/30 via-fuchsia-300/20 to-emerald-300/20 blur-2xl rounded-[3rem]" />

//                   {/* animated gradient border ring */}
//                   <div className="relative rounded-[2.5rem] p-[2px] bg-gradient-to-br from-purple-400/70 via-white/40 to-emerald-300/60 shadow-2xl">
//                     <div className="bg-white p-3.5 rounded-[2.4rem]">
//                       <img
//                         src={ownerPortrait}
//                         alt="Drx Parvej Khan"
//                         style={{ transform: 'translateZ(40px)' }}
//                         className="rounded-[2rem] w-full h-[420px] object-cover shadow-inner"
//                       />
//                     </div>
//                   </div>

//                   {/* Status Badge */}
//                   <motion.div
//                     initial={{ scale: 0, opacity: 0 }}
//                     animate={{ scale: 1, opacity: 1 }}
//                     transition={{ delay: 0.8, type: 'spring', bounce: 0.5 }}
//                     style={{ transform: 'translateZ(60px)' }}
//                     className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-extrabold text-xs px-5 py-2 rounded-full shadow-xl border-2 border-white flex items-center gap-2 whitespace-nowrap"
//                   >
//                     <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
//                     <span>Chief Pharmacist On-Duty</span>
//                   </motion.div>
//                 </motion.div>
//               </TiltCard>
//             </motion.div>
//           </motion.div>
//         </TiltCard>
//       </motion.section>

//       {/* ---------------------------------------------------------- */}
//       {/*  About                                                       */}
//       {/* ---------------------------------------------------------- */}
//       <motion.section
//         id="about"
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={staggerContainer}
//         className="max-w-7xl mx-auto px-6 py-12 relative z-10"
//       >
//         <TiltCard maxTilt={2} className="rounded-3xl">
//           <motion.div variants={fadeInUp} className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/60 shadow-[0_20px_50px_-15px_rgba(88,28,135,0.15)] space-y-6 relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

//             <motion.div variants={fadeInUp} className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 px-3.5 py-1.5 rounded-full w-max relative z-10">
//               <UserCheck className="w-4 h-4 text-purple-700" />
//               <span>Biography & Healthcare Mission</span>
//             </motion.div>

//             <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight relative z-10">
//               About Drx Parvej Khan (Parvej Alam)
//             </motion.h2>

//             <motion.div variants={fadeInUp} className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium relative z-10">
//               <p>
//                 Welcome to my portfolio! I am <strong>Drx Parvej Khan</strong> (Parvej Alam), a licensed registered pharmacist and founder of <strong>Life Care Medical Store</strong> located in Lotan Bazar, Siddharthnagar, Uttar Pradesh, INDIA.
//               </p>
//               <p>
//                 With extensive training in pharmaceutical sciences, prescription dispensing, and patient health consultation, my mission is to make authentic healthcare products and professional advice accessible to everyone in our region.
//               </p>
//               <p>
//                 Under my stewardship, Life Care Medical Store maintains 100% genuine pharma inventory, cold-chain vaccine storage, digital invoice logging, and emergency round-the-clock availability.
//               </p>
//             </motion.div>

//             <motion.div variants={fadeInUp} className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3 relative z-10">
//               {[
//                 { icon: CheckCircle2, text: 'Life Care Certified', color: 'emerald' },
//                 { icon: Award, text: 'Licensed Pharmacist', color: 'purple' },
//                 { icon: MapPin, text: 'Lotan Bazar, Siddharthnagar, UP', color: 'blue' }
//               ].map((badge, idx) => (
//                 <motion.span
//                   key={idx}
//                   whileHover={{ scale: 1.05, y: -2 }}
//                   className={`bg-${badge.color}-50 text-${badge.color}-800 text-xs font-bold px-4 py-2 rounded-full border border-${badge.color}-200 flex items-center gap-2 cursor-default`}
//                 >
//                   <badge.icon className={`w-4 h-4 text-${badge.color}-600`} />
//                   {badge.text}
//                 </motion.span>
//               ))}
//             </motion.div>
//           </motion.div>
//         </TiltCard>
//       </motion.section>

//       {/* ---------------------------------------------------------- */}
//       {/*  Skills & Expertise                                          */}
//       {/* ---------------------------------------------------------- */}
//       <motion.section
//         id="skills"
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.1 }}
//         variants={staggerContainer}
//         className="max-w-7xl mx-auto px-6 py-12 relative z-10"
//       >
//         <motion.div variants={fadeInUp} className="text-center mb-10">
//           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 backdrop-blur-sm px-3.5 py-1 rounded-full">
//             Professional Expertise
//           </span>
//           <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mt-2">
//             Pharmacist Skills & Specializations
//           </h2>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {skills.map((s, idx) => {
//             const Icon = s.icon;
//             return (
//               <motion.div key={idx} variants={fadeInUp}>
//                 <TiltCard maxTilt={9} className="rounded-3xl h-full">
//                   <motion.div
//                     whileHover={{ y: -6 }}
//                     className="relative h-full bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/70 shadow-[0_10px_30px_-10px_rgba(30,27,38,0.12)] group-hover:shadow-[0_25px_45px_-15px_rgba(147,51,234,0.25)] transition-shadow duration-300 flex gap-4 items-start cursor-default"
//                   >
//                     <div className="pointer-events-none absolute inset-0 rounded-3xl p-px bg-gradient-to-br from-purple-200/60 via-transparent to-emerald-200/40 opacity-0 group-hover:opacity-100 transition-opacity [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
//                     <motion.div
//                       whileHover={{ rotate: 10, scale: 1.1 }}
//                       className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors relative z-10"
//                     >
//                       <Icon className="w-6 h-6" />
//                     </motion.div>
//                     <div className="space-y-1 relative z-10">
//                       <h3 className="font-bold text-slate-900 text-base group-hover:text-purple-700 transition-colors">{s.title}</h3>
//                       <p className="text-xs text-slate-500 leading-relaxed font-medium">{s.desc}</p>
//                     </div>
//                   </motion.div>
//                 </TiltCard>
//               </motion.div>
//             );
//           })}
//         </div>
//       </motion.section>

//       {/* ---------------------------------------------------------- */}
//       {/*  Social & Contact                                            */}
//       {/* ---------------------------------------------------------- */}
//       <motion.section
//         id="contact"
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.1 }}
//         variants={staggerContainer}
//         className="max-w-6xl mx-auto px-6 py-16 text-center space-y-10 relative z-10"
//       >
//         <motion.div variants={fadeInUp}>
//           <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 backdrop-blur-sm px-3.5 py-1 rounded-full">
//             Connect With Us
//           </span>
//           <h2 className="text-3xl sm:text-5xl font-serif text-slate-900 tracking-tight mt-3">
//             Social Media & Direct Contact
//           </h2>
//           <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
//             Follow Drx Parvej Khan on social media or visit Life Care Medical Store.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
//           {/* Card 1: Social Profiles */}
//           <motion.div variants={fadeInUp}>
//             <TiltCard maxTilt={7} className="rounded-3xl h-full">
//               <motion.div whileHover={{ y: -5 }} className="h-full bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/70 shadow-[0_10px_30px_-10px_rgba(30,27,38,0.1)] space-y-4 group-hover:border-purple-200 transition-colors">
//                 <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
//                   <Share2 className="w-5 h-5" />
//                 </motion.div>
//                 <h3 className="font-bold text-slate-900 text-base">Social Profiles</h3>
//                 <div className="flex flex-col gap-2.5 text-xs font-semibold">
//                   {[
//                     { name: 'Instagram', icon: Instagram, href: socialLinks.instagram, color: 'pink' },
//                     { name: 'Threads', icon: Share2, href: socialLinks.threads, color: 'slate' },
//                     { name: 'Facebook', icon: Facebook, href: socialLinks.facebook, color: 'blue' }
//                   ].map((social, idx) => (
//                     <motion.a
//                       key={idx}
//                       href={social.href}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       whileHover={{ x: 4 }}
//                       className={`text-${social.color}-600 hover:underline flex items-center justify-between bg-${social.color}-50 p-2.5 rounded-xl border border-${social.color}-200 group/link`}
//                     >
//                       <span className="flex items-center gap-2"><social.icon className="w-4 h-4" /> {social.name}</span>
//                       <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
//                     </motion.a>
//                   ))}
//                 </div>
//               </motion.div>
//             </TiltCard>
//           </motion.div>

//           {/* Card 2: Store Address */}
//           <motion.div variants={fadeInUp}>
//             <TiltCard maxTilt={7} className="rounded-3xl h-full">
//               <motion.div whileHover={{ y: -5 }} className="h-full bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/70 shadow-[0_10px_30px_-10px_rgba(30,27,38,0.1)] space-y-3 group-hover:border-emerald-200 transition-colors">
//                 <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
//                   <MapPin className="w-5 h-5" />
//                 </motion.div>
//                 <h3 className="font-bold text-slate-900 text-base">Pharmacy Address</h3>
//                 <p className="text-xs text-slate-600 leading-relaxed font-medium">
//                   {settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA'}
//                 </p>
//                 <div className="text-xs font-mono text-emerald-700 font-bold pt-2">
//                   Life Care Medical Store
//                 </div>
//               </motion.div>
//             </TiltCard>
//           </motion.div>

//           {/* Card 3: Contact Phone & Hours */}
//           <motion.div variants={fadeInUp}>
//             <TiltCard maxTilt={7} className="rounded-3xl h-full">
//               <motion.div whileHover={{ y: -5 }} className="h-full bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/70 shadow-[0_10px_30px_-10px_rgba(30,27,38,0.1)] space-y-3 group-hover:border-blue-200 transition-colors">
//                 <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
//                   <Phone className="w-5 h-5" />
//                 </motion.div>
//                 <h3 className="font-bold text-slate-900 text-base">Phone & Hours</h3>
//                 <div className="text-xs text-slate-600 space-y-1 font-mono font-medium">
//                   <p>Ph: {settings.phone || '+91 98765 43210'}</p>
//                   <p>Alt: +91 98765 00001</p>
//                 </div>
//                 <p className="text-xs text-slate-500 font-medium pt-1 flex items-center gap-1.5">
//                   <Clock className="w-3.5 h-3.5" />
//                   Open 7 Days a Week • <strong>8:00 AM – 10:00 PM</strong>
//                 </p>
//               </motion.div>
//             </TiltCard>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* ---------------------------------------------------------- */}
//       {/*  Footer                                                      */}
//       {/* ---------------------------------------------------------- */}
//       <motion.footer
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         viewport={{ once: true }}
//         transition={{ duration: 1 }}
//         className="bg-[#1E1B26]/95 backdrop-blur-xl text-slate-400 py-8 px-6 text-xs border-t border-purple-950 relative z-10"
//       >
//         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
//           <motion.div
//             className="flex flex-wrap items-center gap-2"
//             initial={{ x: -20, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//           >
//             <motion.div animate={reduceMotion ? {} : { rotate: [0, 10, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
//               <Pill className="w-4 h-4 text-purple-400" />
//             </motion.div>
//             <span className="font-bold text-white">Drx Parvej Khan</span>
//             <span>• Owner, Life Care Medical Store</span>
//             <span className="text-slate-600">|</span>
//             <span>
//               Designed & Engineered by{' '}
//               <Link to={DEV_URL}>
//                 <strong className="text-purple-300 hover:text-purple-200 transition-colors">Javed Alam (MERN Stack Developer)</strong>
//               </Link>
//             </span>
//           </motion.div>

//           <motion.div
//             className="flex items-center gap-4"
//             initial={{ x: 20, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.3 }}
//           >
//             {[
//               { name: 'Instagram', href: socialLinks.instagram },
//               { name: 'Threads', href: socialLinks.threads },
//               { name: 'Facebook', href: socialLinks.facebook }
//             ].map((link, idx) => (
//               <motion.a
//                 key={idx}
//                 href={link.href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 whileHover={{ y: -2, color: '#ffffff' }}
//                 className="hover:text-white transition-colors"
//               >
//                 {link.name}
//               </motion.a>
//             ))}
//           </motion.div>
//         </div>
//       </motion.footer>

//       {/* keyframes for the animated gradient headline */}
//       <style>{`
//         @keyframes gradientShift {
//           0% { background-position: 0% center; }
//           50% { background-position: 100% center; }
//           100% { background-position: 0% center; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Landing;
















import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  motion,
  useScroll,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  Pill, ArrowRight, ShieldCheck, MapPin, Phone, Clock, CheckCircle2,
  Sparkles, Award, HeartPulse, PackageCheck, Instagram, Facebook, Share2,
  ExternalLink, UserCheck, Stethoscope, ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

import ownerPortrait from '../assets/owner_portrait.png';
import kpjLogo from '../assets/kpj_logo.jpg';

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const floatAnimation = {
  y: [0, -15, 0],
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
};

/* ------------------------------------------------------------------ */
/*  Small reusable primitives                                          */
/* ------------------------------------------------------------------ */

// A wrapper that adds a subtle mouse-driven 3D tilt to its children.
const TiltCard = ({ children, className = '', maxTilt = 10, glow = true, style = {} }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 250, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 250, damping: 20 });

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const handleMove = (e) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * maxTilt * 2);
    rx.set(-(py - 0.5) * maxTilt * 2);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 1200,
        ...style
      }}
      className={`relative group ${className}`}
    >
      {glow && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useMotionValue(`radial-gradient(320px circle at 50% 50%, rgba(147,51,234,0.16), transparent 60%)`) // Simplified to avoid transform array issue
          }}
        />
      )}
      {children}
    </motion.div>
  );
};

// A button with a magnetic hover pull, glow and shine sweep.
const MagneticButton = ({ as = 'button', className = '', children, ...props }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const handleMove = (e) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.25);
    y.set(relY * 0.35);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Comp = motion[as] || motion.button;

  return (
    <Comp
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={`relative overflow-hidden isolate ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    </Comp>
  );
};

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

const Landing = () => {
  const { user } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  
  // REMOVED: heroOpacity transform that was causing the fade on scroll
  const reduceMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is in view to highlight the nav link.
  useEffect(() => {
    const ids = ['home', 'about', 'skills', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleLaunch = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const DEV_URL = 'https://portfolio-theta-gules-6gqhcqbpq3.vercel.app/';

  const socialLinks = {
    instagram: 'https://www.instagram.com/drx_parvej_khan/',
    threads: 'https://www.threads.com/@drx_parvej_khan?xmt=AQG0V2PiM-EyMKcyAcFOP_tgSJfBrPrbETY259_AvqkBT0Q',
    facebook: 'https://www.facebook.com/profile.php?id=100090263231716'
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Expertise' },
    { id: 'contact', label: 'Contact' }
  ];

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
    <div className="relative min-h-screen bg-[#FAF8FC] text-slate-900 font-sans selection:bg-emerald-600 selection:text-white antialiased overflow-x-hidden">

      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-purple-500 via-fuchsia-400 to-emerald-500"
        style={{ scaleX: scrollYProgress }}
      />

      {/* ---------------------------------------------------------- */}
      {/*  Ambient background: grid, aurora blobs, noise              */}
      {/* ---------------------------------------------------------- */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* faint grid */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,110,199,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,110,199,0.08) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)'
          }}
        />

        {/* aurora + floating blobs */}
        <motion.div
          animate={reduceMotion ? {} : { x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={reduceMotion ? {} : { x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/3 -right-20 w-[30rem] h-[30rem] bg-emerald-300/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={reduceMotion ? {} : { x: [0, 30, 0], y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-20 left-1/3 w-80 h-80 bg-blue-300/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={reduceMotion ? {} : { opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-[26rem] bg-gradient-to-b from-fuchsia-200/30 via-purple-200/10 to-transparent blur-3xl"
        />

        {/* subtle noise texture */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-multiply">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* ---------------------------------------------------------- */}
      {/*  Navbar — fixed, glass, always visible                      */}
      {/* ---------------------------------------------------------- */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_8px_30px_rgba(30,27,38,0.08)]' : 'shadow-none'
        }`}
      >
        <div
          className={`border-b transition-colors duration-300 ${
            scrolled ? 'bg-white/70 border-purple-100' : 'bg-white/30 border-white/40'
          } backdrop-blur-xl`}
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <motion.a
              href="#home"
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <motion.img
                src={kpjLogo}
                alt="Drx Parvej Khan Logo"
                whileHover={{ rotate: 4 }}
                className="w-11 h-9 rounded-xl object-cover shadow-md border border-purple-200"
              />
              <div>
                <span className="font-extrabold text-slate-900 text-base tracking-tight block leading-none">
                  Drx Parvej Khan
                </span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                  Pharmacist Portfolio & Life Care Owner
                </span>
              </div>
            </motion.a>

            {/* Nav links with active highlight + hover underline */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="relative px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-purple-800 transition-colors group"
                >
                  <span className={activeSection === link.id ? 'text-purple-900' : ''}>{link.label}</span>
                  <span
                    className={`absolute left-4 right-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-purple-600 to-emerald-500 origin-left transition-transform duration-300 ${
                      activeSection === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              ))}
            </nav>

            <MagneticButton
              onClick={handleLaunch}
              className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg group"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(30, 27, 38, 0.4)' }}
            >
              <span>{user ? 'Go to Dashboard' : 'Staff Portal Login'}</span>
              <motion.span animate={reduceMotion ? {} : { x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </MagneticButton>
          </div>
        </div>
      </motion.header>

      {/* Spacer so fixed navbar doesn't overlap content */}
      <div className="h-[76px]" />

      {/* ---------------------------------------------------------- */}
      {/*  Hero (FIXED: Removed opacity fade on scroll)              */}
      {/* ---------------------------------------------------------- */}
      <motion.section
        id="home"
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16 relative z-10"
      >
        <TiltCard
          maxTilt={3}
          glow={false}
          className="rounded-[2.5rem]"
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="bg-[#F3EEF8]/70 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-14 border border-white/60 shadow-[0_20px_60px_-15px_rgba(88,28,135,0.25)] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10"
          >
            {/* gradient border sheen */}
            <div className="pointer-events-none absolute inset-0 rounded-[2.5rem] p-px bg-gradient-to-br from-purple-300/40 via-white/10 to-emerald-200/30 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />

            {/* Left Text Column */}
            <div className="lg:w-1/2 space-y-6 text-left z-10">
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-purple-100/80 backdrop-blur-sm text-purple-900 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-200">
                <motion.div animate={reduceMotion ? {} : { rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
                  <Sparkles className="w-4 h-4 text-purple-700" />
                </motion.div>
                <span>Registered Pharmacist Portfolio</span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.1] bg-clip-text text-transparent bg-[length:200%_auto] bg-gradient-to-r from-slate-900 via-purple-800 to-slate-900 animate-[gradientShift_6s_ease_infinite]"
              >
                Drx Parvej Khan
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-base sm:text-lg text-purple-900 font-bold tracking-wide">
                Registered Chief Pharmacist & Owner of Life Care Medical Store
              </motion.p>

              <motion.p variants={fadeInUp} className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-lg">
                Dedicated to serving the Lotan Bazar & Siddharthnagar community with authentic medicines, expert prescription consultation, and 24/7 emergency healthcare support.
              </motion.p>

              {/* Social Accounts Pill Bar */}
              <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-2.5 pt-2">
                {[
                  { name: 'Instagram', icon: Instagram, href: socialLinks.instagram, bg: 'bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500', hoverColor: 'hover:opacity-90' },
                  { name: 'Threads', icon: Share2, href: socialLinks.threads, bg: 'bg-slate-900', hoverColor: 'hover:bg-black' },
                  { name: 'Facebook', icon: Facebook, href: socialLinks.facebook, bg: 'bg-blue-600', hoverColor: 'hover:bg-blue-700' }
                ].map((social, idx) => (
                  <MagneticButton
                    key={idx}
                    as="a"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${social.bg} ${social.hoverColor} text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md`}
                  >
                    <social.icon className="w-4 h-4" />
                    <span>{social.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </MagneticButton>
                ))}
              </motion.div>

              <motion.div variants={fadeInUp} className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <MagneticButton
                  as="a"
                  href="#about"
                  className="bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-sm px-8 py-4 rounded-full shadow-xl shadow-purple-900/10"
                >
                  <span>Read Full Bio & Experience</span>
                  <motion.span animate={reduceMotion ? {} : { x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    <ChevronRight className="w-4 h-4" />
                  </motion.span>
                </MagneticButton>

                <MagneticButton
                  onClick={handleLaunch}
                  className="bg-white/80 backdrop-blur-sm hover:bg-white text-slate-900 border border-purple-200 font-bold text-sm px-6 py-4 rounded-full shadow-sm"
                >
                  <motion.span whileHover={{ rotate: 15 }} transition={{ type: 'spring', stiffness: 300 }} className="inline-flex">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </motion.span>
                  <span>Store Management Portal</span>
                </MagneticButton>
              </motion.div>
            </div>

            {/* Right Featured Portrait Photo Card */}
            <motion.div variants={fadeInUp} className="lg:w-1/2 w-full z-10 flex justify-center">
              <TiltCard maxTilt={8} className="max-w-sm w-full" style={{ transformStyle: 'preserve-3d' }}>
                <motion.div animate={reduceMotion ? {} : floatAnimation} className="relative">
                  {/* glow behind image */}
                  <div className="absolute -inset-6 bg-gradient-to-tr from-purple-400/30 via-fuchsia-300/20 to-emerald-300/20 blur-2xl rounded-[3rem]" />

                  {/* animated gradient border ring */}
                  <div className="relative rounded-[2.5rem] p-[2px] bg-gradient-to-br from-purple-400/70 via-white/40 to-emerald-300/60 shadow-2xl">
                    <div className="bg-white p-3.5 rounded-[2.4rem]">
                      <img
                        src={ownerPortrait}
                        alt="Drx Parvej Khan"
                        style={{ transform: 'translateZ(40px)' }}
                        className="rounded-[2rem] w-full h-[420px] object-cover shadow-inner"
                      />
                    </div>
                  </div>

                  {/* Status Badge */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8, type: 'spring', bounce: 0.5 }}
                    style={{ transform: 'translateZ(60px)' }}
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-extrabold text-xs px-5 py-2 rounded-full shadow-xl border-2 border-white flex items-center gap-2 whitespace-nowrap"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
                    <span>Chief Pharmacist On-Duty</span>
                  </motion.div>
                </motion.div>
              </TiltCard>
            </motion.div>
          </motion.div>
        </TiltCard>
      </motion.section>

      {/* ---------------------------------------------------------- */}
      {/*  About                                                       */}
      {/* ---------------------------------------------------------- */}
      <motion.section
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto px-6 py-12 relative z-10"
      >
        <TiltCard maxTilt={2} className="rounded-3xl">
          <motion.div variants={fadeInUp} className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/60 shadow-[0_20px_50px_-15px_rgba(88,28,135,0.15)] space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <motion.div variants={fadeInUp} className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 px-3.5 py-1.5 rounded-full w-max relative z-10">
              <UserCheck className="w-4 h-4 text-purple-700" />
              <span>Biography & Healthcare Mission</span>
            </motion.div>

            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight relative z-10">
              About Drx Parvej Khan (Parvej Alam)
            </motion.h2>

            <motion.div variants={fadeInUp} className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium relative z-10">
              <p>
                Welcome to my portfolio! I am <strong>Drx Parvej Khan</strong> (Parvej Alam), a licensed registered pharmacist and founder of <strong>Life Care Medical Store</strong> located in Lotan Bazar, Siddharthnagar, Uttar Pradesh, INDIA.
              </p>
              <p>
                With extensive training in pharmaceutical sciences, prescription dispensing, and patient health consultation, my mission is to make authentic healthcare products and professional advice accessible to everyone in our region.
              </p>
              <p>
                Under my stewardship, Life Care Medical Store maintains 100% genuine pharma inventory, cold-chain vaccine storage, digital invoice logging, and emergency round-the-clock availability.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3 relative z-10">
              {[
                { icon: CheckCircle2, text: 'Life Care Certified', color: 'emerald' },
                { icon: Award, text: 'Licensed Pharmacist', color: 'purple' },
                { icon: MapPin, text: 'Lotan Bazar, Siddharthnagar, UP', color: 'blue' }
              ].map((badge, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`bg-${badge.color}-50 text-${badge.color}-800 text-xs font-bold px-4 py-2 rounded-full border border-${badge.color}-200 flex items-center gap-2 cursor-default`}
                >
                  <badge.icon className={`w-4 h-4 text-${badge.color}-600`} />
                  {badge.text}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </TiltCard>
      </motion.section>

      {/* ---------------------------------------------------------- */}
      {/*  Skills & Expertise                                          */}
      {/* ---------------------------------------------------------- */}
      <motion.section
        id="skills"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto px-6 py-12 relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 backdrop-blur-sm px-3.5 py-1 rounded-full">
            Professional Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mt-2">
            Pharmacist Skills & Specializations
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div key={idx} variants={fadeInUp}>
                <TiltCard maxTilt={9} className="rounded-3xl h-full">
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="relative h-full bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/70 shadow-[0_10px_30px_-10px_rgba(30,27,38,0.12)] group-hover:shadow-[0_25px_45px_-15px_rgba(147,51,234,0.25)] transition-shadow duration-300 flex gap-4 items-start cursor-default"
                  >
                    <div className="pointer-events-none absolute inset-0 rounded-3xl p-px bg-gradient-to-br from-purple-200/60 via-transparent to-emerald-200/40 opacity-0 group-hover:opacity-100 transition-opacity [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors relative z-10"
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <div className="space-y-1 relative z-10">
                      <h3 className="font-bold text-slate-900 text-base group-hover:text-purple-700 transition-colors">{s.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">{s.desc}</p>
                    </div>
                  </motion.div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* ---------------------------------------------------------- */}
      {/*  Social & Contact                                            */}
      {/* ---------------------------------------------------------- */}
      <motion.section
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto px-6 py-16 text-center space-y-10 relative z-10"
      >
        <motion.div variants={fadeInUp}>
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/80 backdrop-blur-sm px-3.5 py-1 rounded-full">
            Connect With Us
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-slate-900 tracking-tight mt-3">
            Social Media & Direct Contact
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
            Follow Drx Parvej Khan on social media or visit Life Care Medical Store.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1: Social Profiles */}
          <motion.div variants={fadeInUp}>
            <TiltCard maxTilt={7} className="rounded-3xl h-full">
              <motion.div whileHover={{ y: -5 }} className="h-full bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/70 shadow-[0_10px_30px_-10px_rgba(30,27,38,0.1)] space-y-4 group-hover:border-purple-200 transition-colors">
                <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
                  <Share2 className="w-5 h-5" />
                </motion.div>
                <h3 className="font-bold text-slate-900 text-base">Social Profiles</h3>
                <div className="flex flex-col gap-2.5 text-xs font-semibold">
                  {[
                    { name: 'Instagram', icon: Instagram, href: socialLinks.instagram, color: 'pink' },
                    { name: 'Threads', icon: Share2, href: socialLinks.threads, color: 'slate' },
                    { name: 'Facebook', icon: Facebook, href: socialLinks.facebook, color: 'blue' }
                  ].map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 4 }}
                      className={`text-${social.color}-600 hover:underline flex items-center justify-between bg-${social.color}-50 p-2.5 rounded-xl border border-${social.color}-200 group/link`}
                    >
                      <span className="flex items-center gap-2"><social.icon className="w-4 h-4" /> {social.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </TiltCard>
          </motion.div>

          {/* Card 2: Store Address */}
          <motion.div variants={fadeInUp}>
            <TiltCard maxTilt={7} className="rounded-3xl h-full">
              <motion.div whileHover={{ y: -5 }} className="h-full bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/70 shadow-[0_10px_30px_-10px_rgba(30,27,38,0.1)] space-y-3 group-hover:border-emerald-200 transition-colors">
                <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </motion.div>
                <h3 className="font-bold text-slate-900 text-base">Pharmacy Address</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {settings.address || 'Lotan Bazar, Siddharthnagar, UP, INDIA'}
                </p>
                <div className="text-xs font-mono text-emerald-700 font-bold pt-2">
                  Life Care Medical Store
                </div>
              </motion.div>
            </TiltCard>
          </motion.div>

          {/* Card 3: Contact Phone & Hours */}
          <motion.div variants={fadeInUp}>
            <TiltCard maxTilt={7} className="rounded-3xl h-full">
              <motion.div whileHover={{ y: -5 }} className="h-full bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/70 shadow-[0_10px_30px_-10px_rgba(30,27,38,0.1)] space-y-3 group-hover:border-blue-200 transition-colors">
                <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </motion.div>
                <h3 className="font-bold text-slate-900 text-base">Phone & Hours</h3>
                <div className="text-xs text-slate-600 space-y-1 font-mono font-medium">
                  <p>Ph: {settings.phone || '+91 98765 43210'}</p>
                  <p>Alt: +91 98765 00001</p>
                </div>
                <p className="text-xs text-slate-500 font-medium pt-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Open 7 Days a Week • <strong>8:00 AM – 10:00 PM</strong>
                </p>
              </motion.div>
            </TiltCard>
          </motion.div>
        </div>
      </motion.section>

      {/* ---------------------------------------------------------- */}
      {/*  Footer                                                      */}
      {/* ---------------------------------------------------------- */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="bg-[#1E1B26]/95 backdrop-blur-xl text-slate-400 py-8 px-6 text-xs border-t border-purple-950 relative z-10"
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.div
            className="flex flex-wrap items-center gap-2"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <motion.div animate={reduceMotion ? {} : { rotate: [0, 10, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
              <Pill className="w-4 h-4 text-purple-400" />
            </motion.div>
            <span className="font-bold text-white">Drx Parvej Khan</span>
            <span>• Owner, Life Care Medical Store</span>
            <span className="text-slate-600">|</span>
            <span>
              Designed & Engineered by{' '}
              <Link to={DEV_URL}>
                <strong className="text-purple-300 hover:text-purple-200 transition-colors">Javed Alam (MERN Stack Developer)</strong>
              </Link>
            </span>
          </motion.div>

          <motion.div
            className="flex items-center gap-4"
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {[
              { name: 'Instagram', href: socialLinks.instagram },
              { name: 'Threads', href: socialLinks.threads },
              { name: 'Facebook', href: socialLinks.facebook }
            ].map((link, idx) => (
              <motion.a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, color: '#ffffff' }}
                className="hover:text-white transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.footer>

      {/* keyframes for the animated gradient headline */}
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% center; }
          50% { background-position: 100% center; }
          100% { background-position: 0% center; }
        }
      `}</style>
    </div>
  );
};

export default Landing;