"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import {
  BookOpen,
  GraduationCap,
  MapPin,
  Phone,
  Award,
  Clock,
  Briefcase,
  FileText,
  Mail,
  Send,
  Menu,
  MessageSquare,
  X,
  Bot,
  Loader2,
} from "lucide-react";

const courses = [
  ["TOPIK 1", "Beginner", "Start your Korean language journey"],
  ["TOPIK 2", "Elementary", "Build your basic conversation skills"],
  ["TOPIK 3", "Intermediate", "Improve your grammar and speaking"],
  ["TOPIK 4", "Upper Intermediate", "Enhance fluency and comprehension"],
  ["TOPIK 5", "Advanced", "Advance your skills for professional level"],
  ["TOPIK 6", "Mastery", "Master the language like a native"],
];

const features = [
  [GraduationCap, "Expert Teachers", "Learn from certified Korean language instructors."],
  [Award, "Proven Results", "High success rate in TOPIK exams and student satisfaction."],
  [BookOpen, "Modern Classrooms", "Smart classrooms with modern learning tools and technology."],
  [Briefcase, "Career Support", "We guide you for jobs, scholarships and visa process."],
  [Clock, "Flexible Timings", "Morning, Evening and Weekend batches available."],
  [FileText, "Study Materials", "Updated books, notes and practice tests provided."],
];

const branchesList = [
 {
    name: "Malir Branch",
    address: "Malir, Near Malir Halt / Main National Highway, Karachi",
    tag:"Main Branch",
  },

  {
    name: "Numaish Chowrangi Branch",
    address: "Numaish Chowrangi, Imam Bargah Ali Raza backside, Marvellous Academy, Karachi",
    tag: "Campus 1",
  },
  {
    name: "Gulshan-e-Iqbal Branch",
    address: "Gulshan-e-Iqbal, Near Main University Road / Coaching Center Area, Karachi",
    tag: "Campus 2",
  },
  {
    name: "North Nazimabad Branch",
    address: "North Nazimabad, Near Five Star Chowrangi / Metric Board Office, Karachi",
    tag: "Campus 3",
  },
 
];

const navLinks = [
  ["#home", "Home"],
  ["#why-choose-us", "About"],
  ["#courses", "Courses"],
  ["#branches", "Branches"],
  ["#contact", "Contact"],
];

export default function Home() {
  // --- STATE FOR ADMISSION FORM ---
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    course: "Select Course",
    message: "",
  });

  // --- STATE FOR MOBILE NAV ---
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // --- STATES FOR AI CHATBOT ---
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Assalam-o-Alaikum! Welcome to Karachi Korean Language Academy (KKLA). Main aapki admission, courses, ya campuses ke mutaliq kya madad kar sakta hoon?",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Close mobile menu on link click / resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // WhatsApp Form Submit
  const handleWhatsAppSubmit = (e: any) => {
    e.preventDefault();
    const whatsappNumber = "923320313014";
    const textMessage = `*New Admission Inquiry - KKLA*\n\n` +
      `*Full Name:* ${formData.fullName}\n` +
      `*Phone Number:* ${formData.phone}\n` +
      `*Email Address:* ${formData.email}\n` +
      `*Selected Course:* ${formData.course}\n` +
      `*Message:* ${formData.message}`;

    const encodedMessage = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
  };

  // Chatbot Message Handler
  const handleSendMessage = async (e: any) => {
    e.preventDefault();
    if (!chatInput.trim() || isTyping) return;

    const userMessage = chatInput.trim();
    setChatInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsTyping(true);

    const systemPrompt = `You are "KKLA Bot", an expert student support AI chatbot for the Karachi Korean Language Academy (KKLA). 
    Your goal is to guide students about our academy in a highly professional, polite, and helpful manner.
    Respond preferentially in friendly Roman Urdu (Urdu written in English script) or Urdu, matching the user's preferred style. 
    Keep responses precise, direct, concise, and professional. Do not hallucinate data. Do not mention that you use Llama or Groq.

    Here is the accurate Academy Context data to use for answers:
    - Campuses: KKLA has 4 branches in Karachi: Numaish Chowrangi (Main Branch at Marvellous Academy), Gulshan-e-Iqbal, North Nazimabad, and Malir.
    - Courses Offered: TOPIK Levels 1 to 6 (Beginner to Mastery). All course durations are exactly 3 Months.
    - Batches available: Morning, Evening, and Weekend batches.
    - Contact & Admissions: Contact Number is 03320313014. Email is info@kkacademy.com. Admissions are currently open.
    - Features: Expert certified teachers, high success rate in TOPIK exams, modern smart classrooms, career support for jobs/scholarships in South Korea, and updated study materials.
    - Custom Guidance: If a student wants to apply or enroll, guide them to fill out the Admission Form on our website or call 03320313014.`;

    try {
      const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
      if (!apiKey) {
        throw new Error("Groq API key missing in environment variables.");
      }

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: "user", content: userMessage }
          ],
          temperature: 0.5,
          max_tokens: 300,
        }),
      });

      const data = await response.json();
      const botReply = data?.choices?.[0]?.message?.content || "Sorry, main is waqt respond nahi kar pa raha. Aap hamare helpline numbers par call kar sakte hain.";
      
      setMessages((prev) => [...prev, { role: "assistant", content: botReply }]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages((prev) => [...prev, { role: "assistant", content: "Error connecting to server. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <main id="home" className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navbar */}
      <header className="fixed left-0 top-0 z-50 w-full bg-[#004D5A] text-white shadow-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
          <a href="#home" className="flex items-center gap-2 sm:gap-3" onClick={() => setIsMenuOpen(false)}>
            <Image src="/logo.jpg" alt="KK Academy" width={44} height={44} className="rounded-full sm:h-[50px] sm:w-[50px]" />
            <div>
              <h1 className="text-xs font-black tracking-wider leading-none sm:text-lg">KARACHI KOREAN</h1>
              <p className="text-[9px] font-bold tracking-widest text-white/80 sm:text-xs">LANGUAGE ACADEMY</p>
            </div>
          </a>

          <nav className="hidden gap-8 text-sm font-semibold lg:flex">
            {navLinks.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-[#d4af37] transition">{label}</a>
            ))}
          </nav>

          <a className="hidden rounded-xl bg-[#d4af37] px-6 py-3 text-sm font-bold text-white shadow hover:bg-[#bfa032] transition lg:block" href="#contact">
            Apply Now
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center text-white lg:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`overflow-hidden bg-[#003f48] transition-all duration-300 lg:hidden ${
            isMenuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-4 py-3">
            {navLinks.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 rounded-xl bg-[#d4af37] px-4 py-3 text-center text-sm font-bold text-white shadow"
            >
              Apply Now
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f4fbfc] to-white pt-20 sm:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black leading-tight sm:text-5xl md:text-6xl text-[#002D36]">
              Learn <span className="text-[#006b78]">Korean.</span>
              <br />
              Build Your <span className="text-[#006b78]">Future.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Join Karachi Korean Language Academy and start your journey towards Korean fluency, TOPIK success, and global career opportunities.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#courses" className="rounded-xl bg-[#006b78] px-7 py-4 text-center text-sm font-bold text-white shadow-lg hover:bg-[#005766] transition">
                Explore Courses
              </a>
              <a href="#contact" className="rounded-xl border border-slate-300 bg-white px-7 py-4 text-center text-sm font-bold text-[#006b78] hover:bg-slate-50 transition">
                Apply Now
              </a>
            </div>

            {/* Stats Indicators */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-100 pt-8 sm:grid-cols-4">
              {[
                ["1000+", "Students"],
                ["15+", "Expert Teachers"],
                ["4", "Karachi Branches"],
                ["98%", "Success Rate"],
              ].map(([num, label]) => (
                <div key={label} className="flex items-center gap-3">
                  <div>
                    <p className="text-xl font-black text-[#002D36] sm:text-2xl">{num}</p>
                    <p className="text-xs font-medium text-slate-500 whitespace-nowrap">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Banner Image */}
          <div className="relative h-[240px] overflow-hidden rounded-[24px] shadow-2xl sm:h-[420px] sm:rounded-[32px] lg:h-[480px]">
            <Image src="/hero-student-korea.jpg" alt="KK Academy Korean student" fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="text-center">
          <h2 className="text-2xl font-black text-[#002D36] sm:text-4xl">Our Korean Language Courses</h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">From Beginner to Advanced — TOPIK Level 1 to 6</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 lg:grid-cols-3 xl:grid-cols-6">
          {courses.map(([title, level, desc]) => (
            <div key={title} className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#eef9fb] text-[#006b78]">
                  <BookOpen size={22} />
                </div>
                <h3 className="text-xl font-black text-slate-900">{title}</h3>
                <p className="mt-1 text-sm font-bold text-[#006b78]">{level}</p>
                <p className="mt-3 text-xs leading-5 text-slate-500">{desc}</p>
              </div>
              <p className="mt-5 border-t border-slate-50 pt-3 text-[11px] font-semibold text-slate-400">Duration: 3 Months</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="scroll-mt-24 mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-16">
        <div className="rounded-[28px] bg-[#f4fbfc] px-5 py-10 sm:rounded-[36px] sm:px-6 sm:p-12">
          <div className="text-center">
            <h2 className="text-2xl font-black text-[#002D36] sm:text-4xl">Why Choose KKLA?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
              We provide the best environment and education to help you achieve your dreams.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([Icon, title, desc]: any) => (
              <div key={title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md">
                <div className="mb-4 text-[#006b78]">
                  <Icon size={28} />
                </div>
                <h3 className="text-lg font-bold text-[#002D36]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section id="branches" className="scroll-mt-24 bg-[#005766] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl font-black sm:text-4xl">Our Branches</h2>
            <p className="mt-2 text-sm text-white/70 sm:text-base">We are conveniently located across 4 major areas in Karachi.</p>
          </div>

          <div className="mx-auto mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {branchesList.map((branch) => (
              <div key={branch.name} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition hover:bg-white/10 flex flex-col justify-between">
                <div className="h-24 w-full bg-gradient-to-tr from-[#003f48] to-[#006b78] flex items-center px-6">
                  <span className="text-[10px] font-bold tracking-widest text-[#d4af37] bg-[#002d36]/60 px-2.5 py-1 rounded-full uppercase">
                    {branch.tag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-black tracking-tight">{branch.name}</h3>
                    <p className="mt-3 flex gap-2.5 text-xs text-white/80 leading-relaxed min-h-[48px]">
                      <MapPin className="shrink-0 text-[#d4af37]" size={16} /> 
                      {branch.address}
                    </p>
                    <p className="mt-2 flex gap-2.5 text-xs text-white/80">
                      <Phone className="shrink-0 text-[#d4af37]" size={16} /> 
                      03320313014
                    </p>
                  </div>
                  <button className="mt-5 w-full rounded-xl bg-white/10 py-2.5 text-center text-xs font-bold text-white border border-white/20 hover:bg-white hover:text-[#005766] transition">
                    View on Map
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-[28px] bg-gradient-to-br from-[#006b78] to-[#003f48] p-6 text-white sm:rounded-[32px] sm:p-8 lg:p-10">
            <div>
              <h2 className="text-3xl font-black sm:text-4xl">Contact Us</h2>
              <p className="mt-3 text-sm text-white/80 sm:text-base">Admissions are open for TOPIK Levels 1 to 6 across all Karachi branches.</p>
            </div>
            <div className="mt-8 space-y-5 text-sm sm:text-base">
              <p className="flex items-center gap-3"><Phone className="text-[#d4af37]" /> 03320313014</p>
              <p className="flex items-center gap-3 break-all"><Mail className="text-[#d4af37]" /> info@kkacademy.com</p>
              <p className="flex items-center gap-3"><MapPin className="text-[#d4af37]" /> Karachi Branches</p>
            </div>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-xl sm:rounded-[32px] sm:p-8">
            <h3 className="text-xl font-black text-[#002D36] sm:text-2xl">Send Message</h3>
            
            <input 
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              required
              className="mt-6 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-[#006b78] focus:ring-1 focus:ring-[#006b78]" 
              placeholder="Full Name" 
            />
            
            <input 
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="mt-4 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-[#006b78] focus:ring-1 focus:ring-[#006b78]" 
              placeholder="Phone Number" 
            />
            
            <input 
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="mt-4 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-[#006b78] focus:ring-1 focus:ring-[#006b78]" 
              placeholder="Email Address" 
            />
            
            <select 
              name="course"
              value={formData.course}
              onChange={handleInputChange}
              className="mt-4 w-full rounded-xl border border-slate-200 p-4 bg-white outline-none focus:border-[#006b78]"
            >
              <option disabled value="Select Course">Select Course</option>
              {courses.map(([title]) => <option key={title} value={title}>{title}</option>)}
            </select>
            
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              className="mt-4 h-32 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-[#006b78] focus:ring-1 focus:ring-[#006b78]" 
              placeholder="Your Message" 
            />
            
            <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#006b78] px-6 py-4 font-black text-white hover:bg-[#005766] transition shadow-lg">
              <Send size={16} /> Submit & Send to WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* --- FLOATING CHATBOT INTERFACE --- */}
      <div className="fixed bottom-4 right-4 z-50 font-sans sm:bottom-6 sm:right-6">
        {/* Toggle Button */}
        {!isChatOpen && (
          <button
            onClick={() => setIsChatOpen(true)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#006b78] text-white shadow-2xl hover:bg-[#005766] transition-all transform hover:scale-105 sm:h-14 sm:w-14"
          >
            <MessageSquare size={24} />
          </button>
        )}

        {/* Chat Box */}
        {isChatOpen && (
          <div className="flex h-[70vh] max-h-[450px] w-[88vw] max-w-[340px] flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl sm:h-[450px] sm:w-[380px] sm:max-w-none">
            {/* Header */}
            <div className="flex items-center justify-between bg-[#004D5A] p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 shrink-0">
                  <Bot size={20} className="text-[#d4af37]" />
                </div>
                <div>
                  <h4 className="text-sm font-black tracking-wide leading-none">KKLA Support Bot</h4>
                  <p className="mt-1 text-[11px] text-emerald-400 font-medium">Online</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white/80 hover:text-white shrink-0">
                <X size={20} />
              </button>
            </div>

            {/* Window Messages */}
            <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-3">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex max-w-[80%] items-start gap-2 rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.role === "user" 
                      ? "bg-[#006b78] text-white rounded-br-none" 
                      : "bg-white text-slate-800 shadow-sm border border-slate-100 rounded-bl-none"
                  }`}>
                    {msg.role !== "user" && <Bot size={14} className="mt-0.5 text-[#006b78] shrink-0" />}
                    <p>{msg.content}</p>
                  </div>
                </div>
              ))}
              
              {/* Typing Loader */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl bg-white border border-slate-100 p-3 text-xs text-slate-400 rounded-bl-none shadow-sm">
                    <Loader2 size={14} className="animate-spin text-[#006b78]" />
                    <span>Bot typing...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="flex border-t border-slate-100 bg-white p-3 gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask anything about courses or branches..."
                className="flex-1 min-w-0 rounded-xl bg-slate-50 px-4 py-2.5 text-xs text-slate-800 outline-none border border-transparent focus:border-slate-200 focus:bg-white transition"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isTyping}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#006b78] text-white hover:bg-[#005766] transition disabled:opacity-50"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-[#02252B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <Image src="/logo.jpg" alt="KK Academy" width={55} height={55} className="rounded-full" />
                <div>
                  <h3 className="text-md font-black tracking-wider">KARACHI KOREAN</h3>
                  <p className="text-xs text-white/70 tracking-widest">LANGUAGE ACADEMY</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-white/70">
                Learn Korean Language from professional instructors. Complete TOPIK preparation and career alignment support.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-base font-bold text-[#d4af37]">Quick Links</h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                <li><a href="#home" className="hover:text-white transition">Home</a></li>
                <li><a href="#why-choose-us" className="hover:text-white transition">About</a></li>
                <li><a href="#courses" className="hover:text-white transition">Courses</a></li>
                <li><a href="#branches" className="hover:text-white transition">Branches</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-base font-bold text-[#d4af37]">Courses</h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                {courses.map(([title]) => <li key={title}>{title} Training</li>)}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-base font-bold text-[#d4af37]">Contact Info</h3>
              <div className="space-y-3.5 text-sm text-white/70">
                <div className="flex gap-3"><Phone size={16} className="text-white/50 shrink-0" /><span>03320313014</span></div>
                <div className="flex gap-3"><Mail size={16} className="text-white/50 shrink-0" /><span className="break-all">info@kkacademy.com</span></div>
                <div className="flex gap-3"><MapPin size={16} className="text-white/50 shrink-0" /><span>4 Campuses in Karachi</span></div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 md:flex-row">
            <p className="text-center text-xs text-white/50">
              © 2026 Karachi Korean Language Academy. All Rights Reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-xs text-white/50">
              <a href="https://www.facebook.com/KarachiKoreanLanguageAcademy/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Facebook</a>
              <a href="#" className="hover:text-white transition">Instagram</a>
              <a href="#" className="hover:text-white transition">YouTube</a>
              <a href="https://wa.me/923320313014" className="hover:text-white transition">WhatsApp</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}