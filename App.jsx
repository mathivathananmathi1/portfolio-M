import React from 'react';
import { motion } from 'framer-motion';
import { 
  Github, Linkedin, Mail, Smartphone, 
  Code2, Database, Layout, Briefcase, GraduationCap, MapPin 
} from 'lucide-react';

const App = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  return (
    <div className="bg-[#111111] text-white min-h-screen font-sans selection:bg-[#FFB400] selection:text-black">
      
      {/* --- SIDEBAR NAVIGATION --- */}
      <nav className="fixed left-0 top-0 h-screen w-20 md:w-64 bg-[#1a1a1a] border-r-2 border-[#FFB400] z-50 flex flex-col items-center py-10">
        <div className="mb-10 text-center hidden md:block px-4">
            <h1 className="text-2xl font-black tracking-tighter text-[#FFB400]">MATHI<span className="text-white">VATHANAN</span></h1>
        </div>
        
        <div className="flex flex-col gap-6 w-full px-6 text-[10px] font-bold tracking-[0.3em] uppercase">
          <a href="#home" className="hover:text-[#FFB400] transition-all py-2 border-b-2 border-transparent hover:border-[#FFB400]">Home</a>
          <a href="#skills" className="hover:text-[#FFB400] transition-all py-2 border-b-2 border-transparent hover:border-[#FFB400]">Skills</a>
          <a href="#experience" className="hover:text-[#FFB400] transition-all py-2 border-b-2 border-transparent hover:border-[#FFB400]">Experiences</a>
          <a href="#projects" className="hover:text-[#FFB400] transition-all py-2 border-b-2 border-transparent hover:border-[#FFB400]">Projects</a>
          <a href="#contact" className="hover:text-[#FFB400] transition-all py-2 border-b-2 border-transparent hover:border-[#FFB400]">Contact</a>
        </div>
      </nav>

      <main className="pl-20 md:pl-64">
        
        {/* 1. HOME SECTION - With Profile Image */}
        <section id="home" className="h-screen flex items-center px-10 relative bg-[#111111]">
          <div className="grid lg:grid-cols-2 gap-10 items-center w-full">
            <motion.div {...fadeIn}>
              <h4 className="text-[#FFB400] font-mono tracking-[0.4em] mb-4 text-sm uppercase">Hi There!</h4>
              <h2 className="text-6xl md:text-8xl font-black leading-none mb-6 uppercase">
                I'M <span className="text-[#FFB400]">MATHI</span><br />VATHANAN
              </h2>
              <p className="text-slate-400 max-w-lg mb-10 uppercase tracking-[0.2em] text-xs font-bold border-l-4 border-[#FFB400] pl-4">
                MERN Stack Developer
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 border-4 border-[#FFB400] rounded-[2rem] translate-x-4 translate-y-4 -z-10"></div>
                <img 
                  src="/profile.png" 
                  alt="Mathivathanan" 
                  className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-[2rem] bg-[#1a1a1a] border-2 border-slate-800"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/400?text=Place+profile.png+in+public+folder"; }}
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. SKILLS SECTION */}
        <section id="skills" className="py-32 px-10 bg-[#161616]">
          <h2 className="text-5xl font-black mb-16 uppercase italic underline decoration-[#FFB400]">My Skills</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-8 bg-[#1a1a1a] rounded-2xl border-b-4 border-[#FFB400]">
              <Layout className="text-[#FFB400] mb-4"/>
              <h4 className="font-bold mb-2">Frontend</h4>
              <p className="text-sm text-slate-500">React.js, JavaScript, HTML, CSS, Figma</p>
            </div>
            <div className="p-8 bg-[#1a1a1a] rounded-2xl border-b-4 border-[#FFB400]">
              <Database className="text-[#FFB400] mb-4"/>
              <h4 className="font-bold mb-2">Backend & DB</h4>
              <p className="text-sm text-slate-500">Node.js, Express.js, MongoDB, MySQL</p>
            </div>
            <div className="p-8 bg-[#1a1a1a] rounded-2xl border-b-4 border-[#FFB400]">
              <Code2 className="text-[#FFB400] mb-4"/>
              <h4 className="font-bold mb-2">Programming</h4>
              <p className="text-sm text-slate-500">Python, C, DSA</p>
            </div>
          </div>
        </section>

        {/* 3. EXPERIENCES SECTION */}
        <section id="experience" className="py-32 px-10">
          <h2 className="text-5xl font-black mb-16 uppercase italic text-right">Experience</h2>
          <div className="max-w-4xl ml-auto">
            <div className="p-10 bg-[#1a1a1a] rounded-3xl border-r-8 border-[#FFB400] text-right">
              <h4 className="text-[#FFB400] font-black text-xl mb-1">Full Stack Intern</h4>
              <p className="font-bold text-sm mb-4 uppercase">Nxtlogic Software Solution (Aug '24)</p>
              <ul className="text-slate-500 text-sm space-y-2">
                <li>• Designed responsive web pages using HTML, CSS, JS</li>
                <li>• Gained experience in UI layout design and typography</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. PROJECTS SECTION */}
        <section id="projects" className="py-32 px-10 bg-[#161616]">
          <h2 className="text-5xl font-black mb-16 uppercase italic">Projects</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="p-10 bg-[#111] rounded-[2rem] border border-slate-800 hover:border-[#FFB400] transition-all">
              <h4 className="text-[#FFB400] font-bold text-xl mb-4">VR Health Care Training</h4>
              <p className="text-sm text-slate-400">Built a VR-based healthcare training platform using MERN Stack.</p>
            </div>
            <div className="p-10 bg-[#111] rounded-[2rem] border border-slate-800 hover:border-[#FFB400] transition-all">
              <h4 className="text-[#FFB400] font-bold text-xl mb-4">AI Traffic Control</h4>
              <p className="text-sm text-slate-400">Developed an AI-powered system to monitor real-time vehicle movement.</p>
            </div>
          </div>
        </section>

        {/* 5. CONTACT SECTION */}
        <section id="contact" className="py-32 px-10">
          <h2 className="text-5xl font-black mb-20 uppercase italic text-center underline decoration-[#FFB400] underline-offset-8">Contact</h2>
          <div className="flex justify-center gap-10">
            <a href="mailto:mathivathananmathi17@gmail.com" className="p-10 bg-[#1a1a1a] rounded-full hover:bg-[#FFB400] hover:text-black transition-all"><Mail /></a>
            <a href="https://www.linkedin.com/in/m-mathivathanan-984bb0300" className="p-10 bg-[#1a1a1a] rounded-full hover:bg-[#FFB400] hover:text-black transition-all"><Linkedin /></a>
            <div className="p-10 bg-[#1a1a1a] rounded-full border border-slate-800"><MapPin className="text-[#FFB400]"/></div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default App;