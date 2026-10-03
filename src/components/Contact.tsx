"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  ArrowUp,
  Phone,
  MessageCircle,
  Copy,
  Check,
  Compass,
  FileText,
  Briefcase,
  Plus,
  ChevronLeft,
  Sparkles,
  Video,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
}

type Step = "name" | "email" | "message" | "confirm" | "success";
type PhoneViewState = "home" | "chat" | "incoming-call" | "call-active";

const QUICK_PROMPTS = [
  "Hi Yukesh! 👋",
  "Discuss a project 🚀",
  "Full-time opportunity 💼",
];

export default function Contact() {
  const [phoneView, setPhoneView] = useState<PhoneViewState>("home");
  const [currentStep, setCurrentStep] = useState<Step>("name");
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);

  // 3D tilt tracking
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: `Hello! I'm ${PORTFOLIO_CONFIG.name}'s digital assistant. What is your name?`,
    },
  ]);

  const [capturedData, setCapturedData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // 3D Tilt calculation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 6;
    const rotY = ((x - centerX) / centerX) * 6;

    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Active call duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phoneView === "call-active") {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [phoneView]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (phoneView === "chat") {
      scrollToBottom();
    }
  }, [messages, isTyping, phoneView]);

  const triggerBotResponse = (step: Step, prevData: typeof capturedData) => {
    setIsTyping(true);

    setTimeout(() => {
      let botText = "";
      if (step === "email") {
        botText = `Nice to meet you, ${prevData.name}! What is your email address so ${PORTFOLIO_CONFIG.name} can reach you?`;
      } else if (step === "message") {
        botText = `Great! What project or technical scope would you like to discuss with ${PORTFOLIO_CONFIG.name}?`;
      } else if (step === "confirm") {
        botText = `Got it! Here is what I collected:\n\n• Name: ${prevData.name}\n• Email: ${prevData.email}\n• Scope: "${prevData.message}"\n\nShould I send this over to ${PORTFOLIO_CONFIG.name}?`;
      } else if (step === "success") {
        botText = `Awesome! Your message has been sent successfully. Thank you, ${prevData.name}! ${PORTFOLIO_CONFIG.name} will be in touch shortly.`;
      }

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: botText,
        },
      ]);
    }, 1100);
  };

  const submitText = (inputVal: string) => {
    if (!inputVal.trim()) return;

    setUserInput("");

    const userMsgId = `user-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: userMsgId,
        sender: "user",
        text: inputVal,
      },
    ]);

    if (currentStep === "name") {
      const nextData = { ...capturedData, name: inputVal };
      setCapturedData(nextData);
      setCurrentStep("email");
      triggerBotResponse("email", nextData);
    } else if (currentStep === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(inputVal)) {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              id: `bot-err-${Date.now()}`,
              sender: "bot",
              text: "Please enter a valid email address so we can get in touch.",
            },
          ]);
        }, 800);
        return;
      }
      const nextData = { ...capturedData, email: inputVal };
      setCapturedData(nextData);
      setCurrentStep("message");
      triggerBotResponse("message", nextData);
    } else if (currentStep === "message") {
      const nextData = { ...capturedData, message: inputVal };
      setCapturedData(nextData);
      setCurrentStep("confirm");
      triggerBotResponse("confirm", nextData);
    }
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    submitText(userInput);
  };

  const handleConfirm = () => {
    setCurrentStep("success");
    triggerBotResponse("success", capturedData);
  };

  const handleReset = () => {
    setCurrentStep("name");
    setUserInput("");
    setIsTyping(false);
    setCapturedData({ name: "", email: "", message: "" });
    setMessages([
      {
        id: "welcome-reset",
        sender: "bot",
        text: "Let's start over! What is your name?",
      },
    ]);
  };

  // Apple-style scroll reveal variant
  const appleScrollReveal = {
    hidden: {
      opacity: 0,
      scale: 0.88,
      y: 60,
      rotateX: 16,
      rotateY: -14,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      transition: {
        type: "spring" as const,
        stiffness: 65,
        damping: 15,
        mass: 1.1,
        duration: 0.85,
      },
    },
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-28 px-4 sm:px-6 md:px-12 bg-brand-bg relative w-full flex items-center justify-center overflow-hidden scroll-mt-20"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] bg-brand-accent/5 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column (5 cols): Clean Editorial Contact Details */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#4FD1C5] font-semibold mb-2 sm:mb-3">
              05 // CONTACT
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[1.08] mb-3 sm:mb-4">
              Let&apos;s build something solid.
            </h2>

            <p className="font-sans text-sm sm:text-base text-zinc-400 font-light leading-relaxed max-w-md mb-6 sm:mb-8">
              Available for full-time engineering roles, scalable full-stack system architectures, and production web applications.
            </p>

            {/* Direct Email Address with 1-Click Copy */}
            <div className="flex flex-col gap-2 mb-8 w-full max-w-sm">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Direct Email
              </span>
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#0c0c11] border border-white/[0.08] hover:border-white/[0.18] transition-colors">
                <span className="font-mono text-xs sm:text-sm text-white select-all">
                  {PORTFOLIO_CONFIG.email}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
                    setCopiedEmail(true);
                    setTimeout(() => setCopiedEmail(false), 2000);
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 font-mono text-[11px] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social profiles */}
            <div className="flex flex-col gap-2 w-full mb-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-1">
                Social Profiles
              </span>
              <div className="flex items-center gap-3">
                {[
                  { name: "GitHub", href: PORTFOLIO_CONFIG.github, icon: <Github size={18} /> },
                  { name: "LinkedIn", href: PORTFOLIO_CONFIG.linkedin, icon: <Linkedin size={18} /> },
                  { name: "Email", href: `mailto:${PORTFOLIO_CONFIG.email}`, icon: <Mail size={18} /> },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-[#0c0c11] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex items-center justify-center shadow-lg"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Hint to use the iPhone 17 console */}
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
              <Sparkles size={14} className="text-[#4FD1C5] shrink-0" />
              <span>Tap apps on the iPhone 17 to explore & interact</span>
            </div>
          </div>

          {/* Right Column (7 cols): Apple-style iPhone 17 Pro Reveal Stage */}
          <div className="lg:col-span-7 w-full flex flex-col items-center justify-center [perspective:1400px]">
            
            {/* Phone Stage Wrapper with Scroll Animation & 3D Tilt */}
            <motion.div
              variants={appleScrollReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                transformStyle: "preserve-3d",
                transition: "transform 0.18s cubic-bezier(0.2, 0, 0, 1)",
              }}
              data-no-cursor="true"
              className="iphone-no-cursor relative w-[270px] sm:w-[290px] h-[535px] sm:h-[555px] select-none cursor-default mx-auto"
            >
              {/* Subtle Side Hardware Keys (Seamless Metallic) */}
              <div
                className="absolute -left-[2px] top-[90px] w-[2px] h-[18px] rounded-l-sm bg-[#525258]"
                title="Action Button"
              />
              <div
                className="absolute -left-[2px] top-[122px] w-[2px] h-[34px] rounded-l-sm bg-[#525258]"
                title="Volume Up"
              />
              <div
                className="absolute -left-[2px] top-[168px] w-[2px] h-[34px] rounded-l-sm bg-[#525258]"
                title="Volume Down"
              />

              <div
                className="absolute -right-[2px] top-[125px] w-[2px] h-[46px] rounded-r-sm bg-[#525258]"
                title="Side Power Button"
              />
              <div
                className="absolute -right-[1.5px] top-[220px] w-[1.5px] h-[36px] rounded-r-sm bg-white/20 border border-white/20"
                title="Camera Control"
              />

              {/* iPhone 17 Grade 5 Titanium Chassis (Exact Authentic Apple Border) */}
              <div
                className="relative w-full h-full rounded-[46px] p-[6px] bg-gradient-to-b from-[#3a3a3e] via-[#1a1a1d] to-[#2a2a2e] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08),inset_0_1px_1px_rgba(255,255,255,0.3)] border border-[#48484e]/70 transition-colors"
              >
                {/* Seamless Edge-to-Edge OLED Glass Screen */}
                <div className="relative w-full h-full rounded-[40px] bg-black overflow-hidden flex flex-col ring-1 ring-black">

                  {/* Dynamic Island */}
                  <motion.div
                    animate={{
                      width: islandExpanded ? 190 : 100,
                      height: islandExpanded ? 36 : 24,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    onClick={() => setIslandExpanded(!islandExpanded)}
                    className="absolute top-2.5 left-1/2 -translate-x-1/2 bg-black rounded-full z-50 flex items-center justify-between px-3 cursor-pointer shadow-lg border border-white/[0.08]"
                  >
                    {islandExpanded ? (
                      <div className="flex items-center justify-between w-full text-white text-[10px] font-sans px-1">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="font-semibold text-white/90">Yukesh • Active</span>
                        </div>
                        <span className="text-[#4FD1C5] font-mono text-[9px]">Tap to close</span>
                      </div>
                    ) : (
                      <>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#080811] border border-[#1a1a2e] flex items-center justify-center">
                          <div className="w-1 h-1 rounded-full bg-[#1e2040]" />
                        </div>
                        {phoneView === "call-active" ? (
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-[#0a0a0f]" />
                        )}
                      </>
                    )}
                  </motion.div>

                  {/* iOS Status Bar */}
                  <div className="h-9 px-6 pt-3 flex items-center justify-between text-white text-[10px] font-sans font-semibold select-none z-30 shrink-0">
                    <span>9:41</span>
                    <div className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-2.5 fill-current opacity-85" viewBox="0 0 100 100">
                        <rect x="5" y="60" width="15" height="40" rx="3" />
                        <rect x="25" y="45" width="15" height="55" rx="3" />
                        <rect x="45" y="30" width="15" height="70" rx="3" />
                        <rect x="65" y="10" width="15" height="90" rx="3" />
                      </svg>
                      <svg className="w-3 h-3 fill-current opacity-85" viewBox="0 0 24 24">
                        <path d="M12 21l-12-12c4.5-4.5 12-4.5 16.5 0l-4.5 4.5c-2-2-5.5-2-7.5 0l7.5 7.5z" />
                      </svg>
                      <div className="w-5 h-2.5 border border-white/40 rounded-sm p-[1px] flex items-center shrink-0">
                        <div className="h-full w-[90%] bg-white rounded-[1px]" />
                      </div>
                    </div>
                  </div>

                  {/* SCREEN VIEWS */}
                  {phoneView === "home" ? (
                    /* iOS 18/19 Authentic Home Screen with Mobile Apps Grid */
                    <div className="flex-grow flex flex-col justify-between p-4 relative overflow-hidden transition-all duration-500 bg-black">
                      
                      {/* Authentic Crystal Clear Apple iPhone Wallpaper */}
                      <div
                        className="absolute inset-0 pointer-events-none bg-cover bg-center select-none"
                        style={{ backgroundImage: "url('/iphone-wallpaper.jpg')" }}
                      />
                      {/* Gentle top/bottom vignette for icon contrast */}
                      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35 pointer-events-none" />

                      {/* Clean Bold Profile Header (Requested by user) */}
                      <div className="relative z-10 w-full py-2 px-3 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 text-center shadow-lg">
                        <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight leading-none drop-shadow-md">
                          {PORTFOLIO_CONFIG.name}
                        </h3>
                        <p className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-white/95 mt-1.5 drop-shadow-sm">
                          MERN • Cloud • System Design
                        </p>
                      </div>

                      {/* Main Mobile App Grid (2 rows x 4 cols) */}
                      <div className="grid grid-cols-4 gap-y-3.5 gap-x-1.5 my-auto px-0.5 relative z-10">
                        {/* App 1: Messages (Interactive Chat) */}
                        <button
                          type="button"
                          onClick={() => setPhoneView("chat")}
                          className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div className="relative w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#34C759] to-[#248A3D] flex items-center justify-center text-white shadow-md">
                            <MessageCircle size={19} className="stroke-[2.2]" />
                            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500 text-white font-sans text-[8px] font-bold flex items-center justify-center shadow">
                              1
                            </span>
                          </div>
                          <span className="text-[9.5px] font-sans text-white/90 font-medium">
                            Messages
                          </span>
                        </button>

                        {/* App 2: Phone (Simulate Call) */}
                        <button
                          type="button"
                          onClick={() => setPhoneView("incoming-call")}
                          className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#30D158] to-[#1E8236] flex items-center justify-center text-white shadow-md">
                            <Phone size={19} className="stroke-[2.2]" />
                          </div>
                          <span className="text-[9.5px] font-sans text-white/90 font-medium">
                            Phone
                          </span>
                        </button>

                        {/* App 3: Mail */}
                        <a
                          href={`mailto:${PORTFOLIO_CONFIG.email}`}
                          className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#007AFF] to-[#0051A8] flex items-center justify-center text-white shadow-md">
                            <Mail size={19} className="stroke-[2.2]" />
                          </div>
                          <span className="text-[9.5px] font-sans text-white/90 font-medium">
                            Mail
                          </span>
                        </a>

                        {/* App 4: Projects (Safari style) */}
                        <a
                          href="/#projects"
                          className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#5AC8FA] to-[#007AFF] flex items-center justify-center text-white shadow-md">
                            <Compass size={19} className="stroke-[2.2]" />
                          </div>
                          <span className="text-[9.5px] font-sans text-white/90 font-medium">
                            Projects
                          </span>
                        </a>

                        {/* App 5: Experience */}
                        <a
                          href="/#experience"
                          className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#AF52DE] to-[#5856D6] flex items-center justify-center text-white shadow-md">
                            <Briefcase size={19} className="stroke-[2.2]" />
                          </div>
                          <span className="text-[9.5px] font-sans text-white/90 font-medium">
                            Career
                          </span>
                        </a>

                        {/* App 6: Resume / Notes */}
                        <a
                          href="/resume.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#FFD60A] to-[#FF9F0A] flex items-center justify-center text-black shadow-md">
                            <FileText size={19} className="stroke-[2.2]" />
                          </div>
                          <span className="text-[9.5px] font-sans text-white/90 font-medium">
                            Resume
                          </span>
                        </a>

                        {/* App 7: GitHub */}
                        <a
                          href={PORTFOLIO_CONFIG.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#24292e] to-[#121518] border border-white/10 flex items-center justify-center text-white shadow-md">
                            <Github size={19} />
                          </div>
                          <span className="text-[9.5px] font-sans text-white/90 font-medium">
                            GitHub
                          </span>
                        </a>

                        {/* App 8: LinkedIn */}
                        <a
                          href={PORTFOLIO_CONFIG.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#0A66C2] to-[#004182] flex items-center justify-center text-white shadow-md">
                            <Linkedin size={19} />
                          </div>
                          <span className="text-[9.5px] font-sans text-white/90 font-medium">
                            LinkedIn
                          </span>
                        </a>
                      </div>

                      {/* iOS Bottom Dock (Frosted Glass Container with 4 primary apps) */}
                      <div className="w-full p-2 rounded-[20px] bg-white/[0.12] backdrop-blur-2xl border border-white/[0.12] flex items-center justify-around mb-1 shadow-2xl relative z-10">
                        <button
                          type="button"
                          onClick={() => setPhoneView("incoming-call")}
                          className="w-10 h-10 rounded-[11px] bg-gradient-to-br from-[#30D158] to-[#1E8236] flex items-center justify-center text-white shadow cursor-pointer active:scale-90 transition-transform"
                          title="Phone"
                        >
                          <Phone size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => setPhoneView("chat")}
                          className="relative w-10 h-10 rounded-[11px] bg-gradient-to-br from-[#34C759] to-[#248A3D] flex items-center justify-center text-white shadow cursor-pointer active:scale-90 transition-transform"
                          title="Messages"
                        >
                          <MessageCircle size={17} />
                          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500 text-white font-sans text-[7.5px] font-bold flex items-center justify-center">
                            1
                          </span>
                        </button>

                        <a
                          href={`mailto:${PORTFOLIO_CONFIG.email}`}
                          className="w-10 h-10 rounded-[11px] bg-gradient-to-br from-[#007AFF] to-[#0051A8] flex items-center justify-center text-white shadow cursor-pointer active:scale-90 transition-transform"
                          title="Mail"
                        >
                          <Mail size={17} />
                        </a>

                        <a
                          href={PORTFOLIO_CONFIG.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-[11px] bg-gradient-to-br from-[#24292e] to-[#121518] border border-white/10 flex items-center justify-center text-white shadow cursor-pointer active:scale-90 transition-transform"
                          title="GitHub"
                        >
                          <Github size={17} />
                        </a>
                      </div>
                    </div>
                  ) : phoneView === "incoming-call" ? (
                    /* iOS Incoming Call Screen */
                    <div className="flex-grow flex flex-col justify-between p-6 bg-black text-center relative overflow-hidden">
                      <div className="relative z-10 mt-10">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-accent to-[#4FD1C5] mx-auto flex items-center justify-center text-white font-display font-bold text-xl mb-3 shadow-lg">
                          {PORTFOLIO_CONFIG.name[0]}
                        </div>
                        <h3 className="font-display font-bold text-xl text-white">
                          {PORTFOLIO_CONFIG.name}
                        </h3>
                        <span className="font-sans text-xs text-white/60 tracking-wider uppercase mt-1 block">
                          Incoming Call
                        </span>
                      </div>

                      <div className="relative z-10 flex items-center justify-around mb-6">
                        {/* Decline */}
                        <div className="flex flex-col items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPhoneView("home")}
                            className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center text-white shadow-lg active:scale-95 transition-all cursor-pointer"
                          >
                            <Phone size={18} className="rotate-[135deg]" />
                          </button>
                          <span className="text-[10px] text-white/70">Decline</span>
                        </div>

                        {/* Accept */}
                        <div className="flex flex-col items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setCallDuration(0);
                              setPhoneView("call-active");
                            }}
                            className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white shadow-lg active:scale-95 transition-all cursor-pointer animate-pulse"
                          >
                            <Phone size={18} />
                          </button>
                          <span className="text-[10px] text-white/70">Accept</span>
                        </div>
                      </div>
                    </div>
                  ) : phoneView === "call-active" ? (
                    /* iOS Active Call Screen */
                    <div className="flex-grow flex flex-col justify-between p-6 bg-black text-center relative overflow-hidden">
                      <div className="relative z-10 mt-10">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-accent to-[#4FD1C5] mx-auto flex items-center justify-center text-white font-display font-bold text-xl mb-3 shadow-lg">
                          {PORTFOLIO_CONFIG.name[0]}
                        </div>
                        <h3 className="font-display font-bold text-xl text-white">
                          {PORTFOLIO_CONFIG.name}
                        </h3>
                        <span className="font-mono text-xs text-emerald-400 mt-1 block">
                          {formatTimer(callDuration)}
                        </span>
                      </div>

                      <div className="relative z-10 p-3 rounded-2xl bg-white/[0.06] border border-white/[0.1] text-xs text-zinc-300">
                        <p>Call connected. Let&apos;s build together!</p>
                        <button
                          type="button"
                          onClick={() => setPhoneView("chat")}
                          className="mt-2.5 px-3 py-1 rounded-lg bg-brand-accent text-white font-mono text-[10px] cursor-pointer"
                        >
                          Switch to iMessage
                        </button>
                      </div>

                      <div className="relative z-10 mb-6">
                        <button
                          type="button"
                          onClick={() => setPhoneView("home")}
                          className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 mx-auto flex items-center justify-center text-white shadow-lg active:scale-95 transition-all cursor-pointer"
                        >
                          <Phone size={18} className="rotate-[135deg]" />
                        </button>
                        <span className="text-[10px] text-white/70 mt-1.5 block">End Call</span>
                      </div>
                    </div>
                  ) : (
                    /* Apple iMessage View */
                    <div className="flex-grow flex flex-col bg-[#000000] relative overflow-hidden">
                      {/* iOS Messages Navigation Bar */}
                      <div className="px-3.5 py-2 border-b border-white/[0.08] bg-[#121217]/90 backdrop-blur-md flex items-center justify-between z-30 shrink-0">
                        <button
                          type="button"
                          onClick={() => setPhoneView("home")}
                          className="text-[#007AFF] hover:text-[#007AFF]/80 flex items-center text-xs font-medium cursor-pointer"
                        >
                          <ChevronLeft size={16} />
                          <span>Home</span>
                        </button>

                        <div className="flex flex-col items-center">
                          <span className="font-display font-semibold text-xs text-white">
                            {PORTFOLIO_CONFIG.name}
                          </span>
                          <span className="font-mono text-[9px] text-emerald-400 leading-none">
                            Online
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setPhoneView("incoming-call")}
                            className="text-[#007AFF] hover:text-[#007AFF]/80 cursor-pointer"
                            title="Call"
                          >
                            <Phone size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPhoneView("incoming-call")}
                            className="text-[#007AFF] hover:text-[#007AFF]/80 cursor-pointer"
                            title="FaceTime"
                          >
                            <Video size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Chat Messages Body */}
                      <div
                        ref={scrollContainerRef}
                        className="flex-grow overflow-y-auto p-3.5 flex flex-col gap-2.5 scrollbar-none"
                      >
                        <AnimatePresence initial={false}>
                          {messages.map((msg) => (
                            <motion.div
                              key={msg.id}
                              initial={{ opacity: 0, y: 8, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ duration: 0.2 }}
                              className={`flex flex-col max-w-[82%] ${
                                msg.sender === "user"
                                  ? "self-end items-end"
                                  : "self-start items-start"
                              }`}
                            >
                              <div
                                className={`px-3 py-2 rounded-[18px] text-xs font-sans leading-relaxed text-left whitespace-pre-line shadow-sm ${
                                  msg.sender === "user"
                                    ? "bg-[#007AFF] text-white rounded-tr-sm"
                                    : "bg-[#1c1c1e] text-[#f2f2f7] border border-white/[0.05] rounded-tl-sm"
                                }`}
                              >
                                {msg.text}
                              </div>
                            </motion.div>
                          ))}

                          {/* Typing indicator */}
                          {isTyping && (
                            <motion.div
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="self-start max-w-[80%]"
                            >
                              <div className="px-3.5 py-2.5 bg-[#1c1c1e] border border-white/[0.06] rounded-[18px] rounded-tl-sm flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Quick Prompt Pills */}
                      {currentStep === "name" && (
                        <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto scrollbar-none z-20">
                          {QUICK_PROMPTS.map((prompt) => (
                            <button
                              key={prompt}
                              type="button"
                              onClick={() => submitText(prompt)}
                              className="px-2.5 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] text-zinc-300 font-sans text-[10px] whitespace-nowrap transition-colors cursor-pointer"
                            >
                              {prompt}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Bottom Compose Bar */}
                      <div className="p-2.5 border-t border-white/[0.08] bg-[#0c0c11]/95 backdrop-blur-md pb-5 shrink-0 z-30">
                        {currentStep === "confirm" ? (
                          <div className="flex gap-2 w-full">
                            <button
                              type="button"
                              onClick={handleConfirm}
                              className="flex-grow py-2 rounded-full bg-[#007AFF] hover:bg-[#007AFF]/90 text-white font-sans text-xs font-semibold shadow-md transition-colors cursor-pointer"
                            >
                              Send Message
                            </button>
                            <button
                              type="button"
                              onClick={handleReset}
                              className="px-4 py-2 rounded-full border border-white/20 text-zinc-300 font-sans text-xs transition-colors cursor-pointer hover:bg-white/5"
                            >
                              Reset
                            </button>
                          </div>
                        ) : currentStep === "success" ? (
                          <button
                            type="button"
                            onClick={handleReset}
                            className="w-full py-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-sans text-xs font-semibold cursor-pointer hover:bg-emerald-500/30 transition-colors"
                          >
                            New Conversation
                          </button>
                        ) : (
                          <form onSubmit={handleSend} className="flex items-center gap-1.5 w-full">
                            <button
                              type="button"
                              className="w-7 h-7 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-white/70 flex items-center justify-center shrink-0 cursor-pointer"
                              title="Apps"
                            >
                              <Plus size={14} />
                            </button>

                            <div className="flex-grow flex items-center h-8 px-3 rounded-full border border-white/[0.12] bg-[#1c1c1e] focus-within:border-[#007AFF]">
                              <input
                                type={currentStep === "email" ? "email" : "text"}
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                disabled={isTyping}
                                placeholder="iMessage"
                                className="bg-transparent text-white border-none outline-none text-xs w-full placeholder-white/30"
                                required
                              />
                            </div>

                            <button
                              type="submit"
                              disabled={isTyping || !userInput.trim()}
                              className="w-7 h-7 rounded-full bg-[#007AFF] disabled:bg-white/10 disabled:text-white/30 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                            >
                              <ArrowUp size={13} className="stroke-[3]" />
                            </button>
                          </form>
                        )}
                      </div>
                    </div>
                  )}

                  {/* iOS Home Indicator Bar (Click to return Home) */}
                  <div
                    onClick={() => setPhoneView("home")}
                    className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[90px] h-[3.5px] bg-white/35 hover:bg-white/70 rounded-full z-50 cursor-pointer transition-colors"
                    title="Return to Home Screen"
                  />
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
