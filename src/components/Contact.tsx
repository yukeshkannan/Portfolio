"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Github, Linkedin, Send, RotateCcw, CheckCircle, Terminal, ArrowUp, Phone, Compass, MessageCircle } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
}

type Step = "name" | "email" | "message" | "confirm" | "success";
type PhoneViewState = "chat" | "home" | "incoming-call" | "call-active";

export default function Contact() {
  const [phoneView, setPhoneView] = useState<PhoneViewState>("home");
  const [currentStep, setCurrentStep] = useState<Step>("name");
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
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

  // Active call duration timer handler
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phoneView === "call-active") {
      setCallDuration(0);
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

  // Auto scroll to bottom using container scrollTop to avoid browser window jumping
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
    
    // Simulate natural response typing delay
    setTimeout(() => {
      let botText = "";
      if (step === "email") {
        botText = `Nice to meet you, ${prevData.name}! What is your email address so ${PORTFOLIO_CONFIG.name} can get back to you?`;
      } else if (step === "message") {
        botText = `Perfect! What project or idea would you like to discuss with ${PORTFOLIO_CONFIG.name}?`;
      } else if (step === "confirm") {
        botText = `Got it! Let me double check what I've collected:\n\n• Name: ${prevData.name}\n• Email: ${prevData.email}\n• Message: "${prevData.message}"\n\nWould you like me to send this to ${PORTFOLIO_CONFIG.name}?`;
      } else if (step === "success") {
        botText = `Awesome! Your message has been sent successfully. Thank you, ${prevData.name}! ${PORTFOLIO_CONFIG.name} will reach out to you soon.`;
      }
      
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: botText,
        }
      ]);
    }, 1200);
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userInput.trim()) return;

    const inputVal = userInput.trim();
    setUserInput("");

    // Add user message
    const userMsgId = `user-${Date.now()}`;
    setMessages(prev => [
      ...prev,
      {
        id: userMsgId,
        sender: "user",
        text: inputVal,
      }
    ]);

    // Handle flow steps
    if (currentStep === "name") {
      const nextData = { ...capturedData, name: inputVal };
      setCapturedData(nextData);
      setCurrentStep("email");
      triggerBotResponse("email", nextData);
    } 
    else if (currentStep === "email") {
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(inputVal)) {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [
            ...prev,
            {
              id: `bot-err-${Date.now()}`,
              sender: "bot",
              text: "Hmm, that email address doesn't look quite right. Could you please double check it and type it again?",
            }
          ]);
        }, 800);
        return;
      }
      const nextData = { ...capturedData, email: inputVal };
      setCapturedData(nextData);
      setCurrentStep("message");
      triggerBotResponse("message", nextData);
    } 
    else if (currentStep === "message") {
      const nextData = { ...capturedData, message: inputVal };
      setCapturedData(nextData);
      setCurrentStep("confirm");
      triggerBotResponse("confirm", nextData);
    }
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

  // Entrance animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  // 3D perspective spring projection unfold
  const phoneVariants = {
    hidden: { 
      scale: 0.05, 
      opacity: 0,
      y: 100,
      rotateX: 45,
      rotateY: -20,
      borderRadius: "100px",
    },
    visible: { 
      scale: 1, 
      opacity: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      borderRadius: "44px",
      transition: { 
        type: "spring" as const,
        stiffness: 80,
        damping: 14,
        mass: 1.2,
        delay: 0.2,
      } 
    }
  };

  return (
    <section
      id="contact"
      className="py-32 px-6 md:px-12 bg-brand-bg relative w-full flex items-center justify-center overflow-hidden scroll-mt-20"
    >
      {/* Background lights */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column (5 cols): Heading & Social details */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <motion.div
              variants={itemVariants}
              className="font-mono text-xs text-brand-accent uppercase tracking-[0.25em] mb-4 border-b border-brand-accent/20 pb-1"
            >
              05 // CONTACT
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-display font-black text-5xl sm:text-6xl md:text-7xl text-white tracking-tight uppercase leading-[1.0] mb-8"
            >
              Keep in touch.
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="font-sans text-base sm:text-lg text-brand-text-muted leading-relaxed max-w-md mb-6"
            >
              I am currently available for select freelance opportunities and full-time software engineering roles.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="font-sans text-base sm:text-lg text-brand-text-muted leading-relaxed max-w-md mb-10"
            >
              If you want to discuss system architectures, modern hybrid React/PHP web scaling, or AWS cloud hosting, feel free to start a conversation here.
            </motion.p>

            {/* Social profiles */}
            <motion.div variants={itemVariants} className="flex flex-col gap-2 w-full">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-text-muted mb-2">
                Social links
              </span>
              <div className="flex items-center gap-4">
                {[
                  { name: "GitHub", href: PORTFOLIO_CONFIG.github, icon: <Github size={18} /> },
                  { name: "LinkedIn", href: PORTFOLIO_CONFIG.linkedin, icon: <Linkedin size={18} /> },
                  { name: "Email", href: `mailto:${PORTFOLIO_CONFIG.email}`, icon: <Mail size={18} /> }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-brand-card border border-brand-border text-brand-text-muted hover:text-brand-accent hover:border-brand-accent/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center shadow-lg"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column (7 cols): Conversational chatbot iOS console */}
          <div className="lg:col-span-7 w-full flex justify-center [perspective:1200px]">
            <motion.div 
              variants={phoneVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              className="relative w-full max-w-[270px] aspect-[9/16.2] bg-[#000000] rounded-[44px] border-[8px] border-[#1d1d1f] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col ring-1 ring-white/10 z-10 [transform-style:preserve-3d] animate-fade-in"
            >
              {/* iPhone Dynamic Island */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[84px] h-[20px] bg-[#000000] rounded-full z-45 flex items-center justify-between px-2.5 pointer-events-none">
                <div className="w-1.5 h-1.5 rounded-full bg-[#111115]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#111115] opacity-50" />
              </div>

              {/* iPhone Status Bar */}
              <div className="h-9 px-5 pt-3.5 flex items-center justify-between text-white text-[9px] font-sans font-semibold select-none z-30 shrink-0 bg-[#000000]/30 backdrop-blur-sm">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  {/* Network Icon */}
                  <svg className="w-3.5 h-2 fill-current opacity-80" viewBox="0 0 100 100">
                    <rect x="5" y="60" width="15" height="40" rx="3" />
                    <rect x="25" y="45" width="15" height="55" rx="3" />
                    <rect x="45" y="30" width="15" height="70" rx="3" />
                    <rect x="65" y="10" width="15" height="90" rx="3" />
                  </svg>
                  {/* WiFi Icon */}
                  <svg className="w-2.5 h-2.5 fill-current opacity-80" viewBox="0 0 24 24">
                    <path d="M12 21l-12-12c4.5-4.5 12-4.5 16.5 0l-4.5 4.5c-2-2-5.5-2-7.5 0l7.5 7.5z" />
                  </svg>
                  {/* Battery Icon */}
                  <div className="w-4.5 h-2.5 border border-white/30 rounded-sm p-[1px] flex items-center shrink-0">
                    <div className="h-full w-[85%] bg-white rounded-[1px]" />
                  </div>
                </div>
              </div>

              {phoneView === "home" ? (
                /* iOS Home / Lock Screen view */
                <div 
                  style={{
                    background: "radial-gradient(circle at 50% 30%, rgba(139, 92, 246, 0.25), transparent 70%), radial-gradient(circle at 20% 80%, rgba(94, 234, 212, 0.15), transparent 60%), #050508",
                  }}
                  className="flex-grow flex flex-col relative w-full h-full p-4 overflow-hidden"
                >
                  {/* Light readability mask to keep background bright but icons readable */}
                  <div className="absolute inset-0 bg-black/25 z-0" />

                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-between">
                    {/* Time & Date */}
                    <div className="text-center mt-5 flex flex-col items-center">
                      <span className="text-[36px] font-sans font-light tracking-tight text-white leading-none">
                        9:41
                      </span>
                      <span className="text-[9.5px] font-sans text-white/90 font-medium tracking-wide mt-1">
                        Thursday, July 16
                      </span>
                    </div>

                    {/* Premium Notification Widget */}
                    <motion.div 
                      onClick={() => setPhoneView("chat")}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.15, duration: 0.3 }}
                      className="w-full max-w-[220px] bg-[#1c1c1e]/75 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-[0_12px_32px_rgba(0,0,0,0.5)] flex flex-col gap-0.5 cursor-pointer hover:bg-[#1c1c1e]/90 hover:scale-[1.02] transition-all duration-300 text-left select-none"
                    >
                      <div className="flex items-center justify-between w-full text-[7.5px] font-sans font-bold text-white/50 tracking-wider">
                        <div className="flex items-center gap-1">
                          <div className="w-3.5 h-3.5 rounded-md bg-[#22c55e] flex items-center justify-center text-white shrink-0">
                            <MessageCircle size={8} />
                          </div>
                          <span>MESSAGES</span>
                        </div>
                        <span>now</span>
                      </div>
                      <span className="text-[10px] font-sans font-bold text-white mt-1">
                        {PORTFOLIO_CONFIG.name}
                      </span>
                      <p className="text-[9px] font-sans text-white/80 leading-normal mt-0.5">
                        Tap here to start messaging and discuss your project details.
                      </p>
                    </motion.div>

                    {/* Apps Dock at the bottom */}
                    <div className="w-full max-w-[220px] h-10.5 bg-white/15 border border-white/10 rounded-2xl backdrop-blur-md flex items-center justify-around px-2 mb-4 mt-auto">
                      {[
                        { icon: <Phone size={11} className="text-white" />, grad: "from-emerald-400 to-emerald-600", action: () => setPhoneView("incoming-call") },
                        { icon: <Linkedin size={11} className="text-white" />, grad: "from-[#0A66C2] to-[#0077B5]", action: () => window.open(PORTFOLIO_CONFIG.linkedin, "_blank") },
                        { 
                          icon: (
                            <div className="relative">
                              <MessageCircle size={11} className="text-white" />
                              {/* Notification Red Badge */}
                              <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-red-500 text-white font-sans text-[6.5px] flex items-center justify-center font-bold">
                                1
                              </span>
                            </div>
                          ), 
                          grad: "from-green-400 to-green-600", 
                          action: () => setPhoneView("chat") 
                        },
                        { icon: <Mail size={11} className="text-white" />, grad: "from-slate-700 to-slate-900", action: () => window.open(`mailto:${PORTFOLIO_CONFIG.email}`, "_self") }
                      ].map((app, idx) => (
                        <div
                          key={idx}
                          onClick={app.action}
                          className={`w-6.5 h-6.5 rounded-lg bg-gradient-to-br ${app.grad} flex items-center justify-center cursor-pointer shadow-md hover:scale-110 active:scale-90 transition-all duration-200`}
                        >
                          {app.icon}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : phoneView === "incoming-call" ? (
                /* iOS Incoming Call Screen view */
                <div 
                  className="flex-grow flex flex-col relative w-full h-full p-4 overflow-hidden bg-black"
                >
                  {/* Blurred wallpaper background */}
                  <div 
                    style={{
                      background: "radial-gradient(circle at 50% 30%, rgba(139, 92, 246, 0.35), transparent 70%), radial-gradient(circle at 20% 80%, rgba(94, 234, 212, 0.25), transparent 60%), #050508",
                    }}
                    className="absolute inset-0 filter blur-[15px] opacity-60 scale-110 z-0"
                  />
                  <div className="absolute inset-0 bg-black/45 z-0" />

                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-6">
                    {/* Top Call Info */}
                    <div className="text-center mt-6 flex flex-col items-center select-none">
                      <span className="text-xl font-sans font-semibold text-white tracking-wide">
                        {PORTFOLIO_CONFIG.name}
                      </span>
                      <span className="text-[10px] font-sans text-white/60 tracking-wider mt-1.5 uppercase">
                        Incoming Call
                      </span>
                    </div>

                    {/* Bottom Decline/Accept Call Row */}
                    <div className="w-full flex justify-around items-center px-4 mb-4 select-none">
                      {/* Decline Call */}
                      <div className="flex flex-col items-center gap-1.5">
                        <button
                          onClick={() => setPhoneView("home")}
                          className="w-11 h-11 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center text-white cursor-pointer shadow-lg active:scale-90 transition-all duration-200"
                        >
                          <Phone size={16} className="text-white rotate-[135deg]" />
                        </button>
                        <span className="text-[8px] font-sans font-medium text-white/70">Decline</span>
                      </div>

                      {/* Accept Call */}
                      <div className="flex flex-col items-center gap-1.5">
                        <button
                          onClick={() => setPhoneView("call-active")}
                          className="w-11 h-11 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center text-white cursor-pointer shadow-lg active:scale-90 transition-all duration-200 animate-pulse"
                        >
                          <Phone size={16} className="text-white" />
                        </button>
                        <span className="text-[8px] font-sans font-medium text-white/70">Accept</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : phoneView === "call-active" ? (
                /* iOS Active Call view */
                <div 
                  className="flex-grow flex flex-col relative w-full h-full p-4 overflow-hidden bg-black"
                >
                  {/* Blurred wallpaper background */}
                  <div 
                    style={{
                      background: "radial-gradient(circle at 50% 30%, rgba(139, 92, 246, 0.35), transparent 70%), radial-gradient(circle at 20% 80%, rgba(94, 234, 212, 0.25), transparent 60%), #050508",
                    }}
                    className="absolute inset-0 filter blur-[15px] opacity-60 scale-110 z-0"
                  />
                  <div className="absolute inset-0 bg-black/45 z-0" />

                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-6">
                    {/* Top Active Call Info */}
                    <div className="text-center mt-6 flex flex-col items-center select-none">
                      <span className="text-xl font-sans font-semibold text-white tracking-wide">
                        {PORTFOLIO_CONFIG.name}
                      </span>
                      <span className="text-[10px] font-sans text-emerald-400 font-mono tracking-widest mt-1.5">
                        {formatTimer(callDuration)}
                      </span>
                    </div>

                    {/* Interactive Call Alert Popup */}
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0, y: 15 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      className="w-full max-w-[200px] bg-black/75 border border-white/10 rounded-2xl p-3 shadow-xl flex flex-col items-center text-center gap-2 select-none"
                    >
                      <span className="text-[9.5px] font-sans font-bold text-white">Call Connected</span>
                      <p className="text-[8px] font-sans text-white/80 leading-normal">
                        Hey! Let's connect via email at <span className="text-brand-accent font-medium">{PORTFOLIO_CONFIG.email}</span> or chat directly!
                      </p>
                      <div className="flex gap-2 w-full mt-1">
                        <button
                          onClick={() => setPhoneView("chat")}
                          className="flex-grow py-1 bg-brand-accent hover:bg-brand-accent/90 rounded-lg text-[8px] font-sans font-semibold text-white transition-colors cursor-pointer"
                        >
                          Chat Instead
                        </button>
                      </div>
                    </motion.div>

                    {/* Bottom Hang Up Button */}
                    <div className="flex flex-col items-center gap-1.5 mb-4 select-none">
                      <button
                        onClick={() => setPhoneView("home")}
                        className="w-11 h-11 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center text-white cursor-pointer shadow-lg active:scale-90 transition-all duration-200"
                      >
                        <Phone size={16} className="text-white rotate-[135deg]" />
                      </button>
                      <span className="text-[8px] font-sans font-medium text-white/70">End Call</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* iMessage Chat Screen view */
                <>
                  {/* iOS Navigation Header */}
                  <div className="px-4 pb-2.5 pt-2.5 border-b border-white/10 bg-[#0c0c10]/80 backdrop-blur-md flex items-center justify-between select-none z-30 shrink-0">
                    {/* Back button to Home */}
                    <button 
                      onClick={() => setPhoneView("home")}
                      className="text-[#007aff] flex items-center gap-0.5 text-[10px] font-sans cursor-pointer select-none"
                    >
                      <svg className="w-3 h-3 fill-none stroke-current stroke-[2.5]" viewBox="0 0 24 24">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                      <span>Back</span>
                    </button>
                    
                    {/* Center Contact Name */}
                    <span className="text-[11px] font-sans font-bold text-white tracking-wide">
                      {PORTFOLIO_CONFIG.name}
                    </span>
                    
                    {/* Right Spacer */}
                    <div className="w-8" />
                  </div>

                  {/* Chat Messages Log with Gradient Wallpaper */}
                  <div 
                    ref={scrollContainerRef}
                    style={{
                      background: "radial-gradient(circle at 50% 30%, rgba(139, 92, 246, 0.15), transparent 75%), radial-gradient(circle at 20% 80%, rgba(94, 234, 212, 0.1), transparent 60%), #050508",
                    }}
                    className="flex-grow overflow-y-auto p-3 flex flex-col gap-2.5 bg-[#000000] scrollbar-none pb-6 relative"
                  >
                    {/* Readability Tint Overlay - slightly brighter opacity for vibrancy */}
                    <div className="absolute inset-0 bg-[#000000]/45 z-0 pointer-events-none" />

                    <div className="relative z-10 flex flex-col gap-2 flex-grow">
                      <AnimatePresence initial={false}>
                        {messages.map((msg) => (
                          <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className={`flex flex-col max-w-[78%] ${msg.sender === "user" ? "self-end items-end" : "self-start items-start"}`}
                          >
                            <div className={`px-3 py-1.5 rounded-[16px] text-[11px] font-medium leading-snug text-left whitespace-pre-line shadow-sm ${
                              msg.sender === "user" 
                                ? "bg-[#8B5CF6] text-white rounded-tr-none" 
                                : "bg-[#1c1c1e]/95 border border-white/5 text-[#f2f2f7] rounded-tl-none"
                            }`}>
                              {msg.text}
                            </div>
                          </motion.div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="self-start items-start max-w-[78%]"
                          >
                            <div className="px-3 py-2.5 bg-[#1c1c1e]/95 border border-white/5 rounded-[16px] rounded-tl-none flex items-center gap-1">
                              <span className="w-1 h-1 rounded-full bg-white/40 animate-bounce [animation-delay:-0.3s]" />
                              <span className="w-1 h-1 rounded-full bg-white/40 animate-bounce [animation-delay:-0.15s]" />
                              <span className="w-1 h-1 rounded-full bg-white/40 animate-bounce" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <div ref={messagesEndRef} />
                    </div>
                  </div>

                  {/* Chat Input Area (Compact iOS Sizing) */}
                  <div className="p-2.5 border-t border-white/10 bg-[#000000]/95 backdrop-blur-md pb-6 shrink-0 z-30 relative">
                    {currentStep === "confirm" ? (
                      /* Action buttons for summary recap */
                      <div className="flex gap-2 w-full py-0.5">
                        <button
                          onClick={handleConfirm}
                          className="flex-grow py-1.5 rounded-full bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white font-sans font-semibold text-[10px] tracking-wide shadow-md transition-all duration-200 cursor-pointer"
                        >
                          Send Message
                        </button>
                        <button
                          onClick={handleReset}
                          className="px-4 py-1.5 rounded-full border border-white/20 hover:bg-white/5 text-white/80 font-sans text-[10px] transition-colors duration-200 cursor-pointer"
                        >
                          Reset
                        </button>
                      </div>
                    ) : currentStep === "success" ? (
                      /* Start new conversation button */
                      <div className="w-full py-0.5">
                        <button
                          onClick={handleReset}
                          className="w-full py-1.5 rounded-full border border-[#34c759]/40 bg-[#34c759]/10 hover:bg-[#34c759]/20 text-[#34c759] font-sans font-semibold text-[10px] tracking-wide transition-all duration-200 cursor-pointer"
                        >
                          New Conversation
                        </button>
                      </div>
                    ) : (
                      /* Text Input Form (iOS Style Compact) */
                      <form onSubmit={handleSend} className="flex items-center gap-2 w-full relative">
                        <div className="flex-grow flex items-center h-8 px-3.5 py-1 rounded-full border border-white/10 bg-[#1c1c1e] focus-within:outline-none focus-within:ring-0">
                          <input
                            type={currentStep === "email" ? "email" : "text"}
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            disabled={isTyping}
                            placeholder="iMessage"
                            className="bg-transparent text-white border-none outline-none focus:outline-none focus:ring-0 focus-visible:outline-none text-[11px] w-full py-0.5 placeholder-white/20"
                            style={{ outline: "none", boxShadow: "none" }}
                            required
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={isTyping || !userInput.trim()}
                          className="w-[26px] h-[26px] rounded-full bg-[#8B5CF6] disabled:bg-[#8B5CF6]/20 disabled:text-[#8B5CF6]/40 hover:opacity-95 text-white transition-all duration-200 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <ArrowUp size={11} className="stroke-[3.5px]" />
                        </button>
                      </form>
                    )}
                  </div>
                </>
              )}

              {/* iPhone Home Indicator Bar */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[100px] h-[3.5px] bg-white/25 rounded-full z-45 pointer-events-none" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
