import { useState, useEffect, useRef, ReactNode } from "react";

// Scroll Animation Hook - triggers once when element enters viewport
const useScrollAnimation = (threshold = 0.1) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Only animate once
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
};

// Animated wrapper component for scroll reveal
interface AnimatedProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const Animated = ({ children, delay = 0, className = '' }: AnimatedProps) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        filter: isVisible ? 'blur(0px)' : 'blur(8px)',
      }}
    >
      {children}
    </div>
  );
};

// Stagger container for groups of items
interface StaggerContainerProps {
  children: ReactNode[];
  baseDelay?: number;
  staggerDelay?: number;
  className?: string;
}

const StaggerContainer = ({ children, baseDelay = 0, staggerDelay = 100, className = '' }: StaggerContainerProps) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className={className}>
      {children.map((child, index) => (
        <div
          key={index}
          className="transition-all duration-700 ease-out"
          style={{
            transitionDelay: `${baseDelay + index * staggerDelay}ms`,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            filter: isVisible ? 'blur(0px)' : 'blur(8px)',
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

// Icons
const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const MinusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

// RailPrep Mascot Logo - cute pink character with tuft hair
const RailPrepLogo = ({ size = 36 }: { size?: number }) => (
  <img 
    src="./f4c67dad4f42.png" 
    alt="RailPrep mascot" 
    width={size} 
    height={size}
    className="object-contain"
  />
);

const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    <path d="M8 7h8M8 11h6" />
  </svg>
);

const BrainIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.04" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.04" />
  </svg>
);

const TargetIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const VoiceIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </svg>
);

const ChartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
    <path d="M18 20V10M12 20V4M6 20v-6" />
  </svg>
);

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FACC15">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const TrainIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
    <rect x="4" y="3" width="16" height="16" rx="2" />
    <path d="M4 11h16" />
    <path d="M12 3v8" />
    <circle cx="8" cy="15" r="1" />
    <circle cx="16" cy="15" r="1" />
    <path d="M8 19l-2 3M16 19l2 3" />
  </svg>
);

// Social Icons
const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const YouTubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white" />
  </svg>
);

const TelegramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21a405.15 405.15 0 0 1-2.849 1.09c-.42.147-.99.332-1.473.901-.728.855.044 1.95.044 1.95l3.102 1.028a1.4 1.4 0 0 0 1.482-.223l6.948-5.477c.297-.26.603-.138.556.068-.197.87-5.115 4.898-5.115 4.898-.19.186-.37.48-.327.729l.48 3.13s-.168 1.325.907 0c.653-.809 1.28-1.476 1.603-1.823 1.154.758 2.4 1.581 2.925 1.978.596.449 1.35.52 1.828.006.372-.4.627-1.107.815-1.942a4430.6 4430.6 0 0 0 2.625-12.93c.201-.953-.25-1.716-1.196-1.938z" />
  </svg>
);

// Header Component
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <RailPrepLogo />
            <span className="text-xl font-bold text-[#121212]">RailPrep</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-[#121212] hover:text-[#E54B7A] transition-colors">Home</a>
            <a href="#courses" className="text-sm font-medium text-gray-600 hover:text-[#E54B7A] transition-colors">Courses</a>
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-[#E54B7A] transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-[#E54B7A] transition-colors">Pricing</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-[#E54B7A] transition-colors">Contact Us</a>
          </nav>

          {/* CTA Button */}
          <button className="hidden md:flex items-center gap-2 bg-[#E54B7A] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#D63D6A] transition-colors">
            Start Free Trial
            <ArrowRightIcon />
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-sm font-medium text-[#121212]">Home</a>
              <a href="#courses" className="text-sm font-medium text-gray-600">Courses</a>
              <a href="#features" className="text-sm font-medium text-gray-600">Features</a>
              <a href="#pricing" className="text-sm font-medium text-gray-600">Pricing</a>
              <a href="#contact" className="text-sm font-medium text-gray-600">Contact Us</a>
              <button className="flex items-center gap-2 bg-[#E54B7A] text-white px-5 py-2.5 rounded-full text-sm font-semibold w-fit">
                Start Free Trial
                <ArrowRightIcon />
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// Interactive Quiz Component for Hero
const InteractiveQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "भारतीय रेलवे की स्थापना किस वर्ष हुई थी?",
      options: ["1847", "1853", "1857", "1860"],
      correctAnswer: 1,
      questionNum: 15,
    },
    {
      question: "भारत की पहली रेल कहाँ से कहाँ तक चली?",
      options: ["दिल्ली से आगरा", "मुंबई से ठाणे", "कोलकाता से हावड़ा", "चेन्नई से बैंगलोर"],
      correctAnswer: 1,
      questionNum: 16,
    },
    {
      question: "भारतीय रेलवे का मुख्यालय कहाँ है?",
      options: ["मुंबई", "कोलकाता", "नई दिल्ली", "चेन्नई"],
      correctAnswer: 2,
      questionNum: 17,
    },
  ];

  const current = questions[currentQuestion];
  const isCorrect = selectedAnswer === current.correctAnswer;

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    setCurrentQuestion((prev) => (prev + 1) % questions.length);
  };

  return (
    <div className="bg-white p-4 min-h-[400px]">
      {/* Status Bar */}
      <div className="flex justify-between items-center mb-4 text-xs text-gray-500">
        <span>9:41</span>
        <div className="flex gap-1">
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Quiz Header */}
      <div className="bg-[#FDE8EF] rounded-xl p-3 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-[#E54B7A]">RRB NTPC Mock Test</span>
          <span className="text-xs text-gray-500">Q {current.questionNum}/100</span>
        </div>
        <div className="h-2 bg-white rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#E54B7A] rounded-full transition-all duration-500"
            style={{ width: `${current.questionNum}%` }}
          ></div>
        </div>
      </div>

      {/* Quiz Question */}
      <div className="mb-4">
        <p className="text-sm font-medium text-[#121212] mb-3">
          {current.question}
        </p>
        <div className="space-y-2">
          {current.options.map((option, index) => {
            let bgClass = "bg-gray-50 border-2 border-transparent hover:border-[#E54B7A] cursor-pointer";
            let textClass = "text-gray-700";
            
            if (showResult) {
              if (index === current.correctAnswer) {
                bgClass = "bg-green-500 border-2 border-green-500";
                textClass = "text-white";
              } else if (index === selectedAnswer && !isCorrect) {
                bgClass = "bg-red-500 border-2 border-red-500";
                textClass = "text-white";
              } else {
                bgClass = "bg-gray-50 border-2 border-transparent opacity-50";
              }
            } else if (selectedAnswer === index) {
              bgClass = "bg-[#E54B7A] border-2 border-[#E54B7A]";
              textClass = "text-white";
            }

            return (
              <div
                key={index}
                onClick={() => handleAnswer(index)}
                className={`${bgClass} rounded-lg p-3 text-sm ${textClass} transition-all duration-200 ${!showResult ? 'active:scale-[0.98]' : ''}`}
              >
                {String.fromCharCode(65 + index)}) {option} {showResult && index === current.correctAnswer && "✓"}
              </div>
            );
          })}
        </div>
      </div>

      {/* Result Feedback */}
      {showResult && (
        <div className={`${isCorrect ? 'bg-green-50' : 'bg-red-50'} rounded-lg p-2 flex items-center justify-between mb-3 animate-fade-in`}>
          <div className="flex items-center gap-2">
            <span className={`${isCorrect ? 'text-green-600' : 'text-red-600'} text-xs font-medium`}>
              {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </span>
            <span className="text-xs text-gray-500">{isCorrect ? '+4 marks' : '-1 mark'}</span>
          </div>
        </div>
      )}

      {/* Next Button */}
      {showResult && (
        <button
          onClick={handleNext}
          className="w-full bg-[#E54B7A] text-white rounded-lg py-2.5 text-sm font-semibold hover:bg-[#D63D6A] transition-colors flex items-center justify-center gap-2 animate-fade-in"
        >
          Next Question
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
};

// Hero Section
const HeroSection = () => (
  <section className="pt-24 pb-16 relative overflow-hidden">
    {/* Train background image */}
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('./train-hero-background-yAYstdyxicVFVw8N5Uhhe.png')" }}
    />
    {/* Lighter pink overlay with subtle tint */}
    <div className="absolute inset-0 bg-gradient-to-b from-[#E54B7A]/25 via-[#F58FB0]/20 to-transparent" />
    {/* Grainy texture overlay for premium film-like quality */}
    <div 
      className="absolute inset-0 opacity-[0.35] mix-blend-overlay pointer-events-none"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }}
    />
    {/* Smooth gradient transition to white - extended for seamless blend */}
    <div 
      className="absolute inset-x-0 bottom-0 h-80"
      style={{
        background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.3) 25%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0.85) 75%, white 100%)'
      }}
    />
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-medium text-[#E54B7A] mb-6 shadow-sm animate-fade-in-up">
          <SparkleIcon />
          INDIA'S #1 RAILWAY EXAM PREP PLATFORM
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#121212] mb-6 animate-fade-in-up stagger-1" style={{ opacity: 0 }}>
          Ace Your Railway<br />Exams with AI.
        </h1>

        {/* Subtext */}
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
          AI-powered preparation for RRB NTPC, Group D, ALP, JE & more.
          Personalized study plans, unlimited mock tests, and 24/7 doubt solving.
        </p>

        {/* CTA Button */}
        <button className="inline-flex items-center gap-2 bg-[#E54B7A] text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-[#D63D6A] transition-all hover:scale-105 shadow-lg shadow-[#E54B7A]/25 animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
          Start Free Demo Class
          <PlayIcon />
        </button>
      </div>

      {/* Phone Mockup with Interactive Quiz */}
      <div className="relative max-w-sm mx-auto mt-12 animate-fade-in-up stagger-4" style={{ opacity: 0 }}>
        <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full" />
          <div className="bg-gray-100 rounded-[2.5rem] overflow-hidden">
            {/* Interactive Quiz Component */}
            <InteractiveQuiz />
          </div>
        </div>
        {/* Phone shadow/reflection */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/10 blur-xl rounded-full" />
      </div>

      {/* Trusted By */}
      <div className="mt-16 text-center animate-fade-in-up stagger-5" style={{ opacity: 0 }}>
        <p className="text-sm text-gray-500 mb-6">Trusted by 50,000+ Railway Exam Aspirants</p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#E54B7A]">50K+</div>
            <div className="text-xs text-gray-500">Students</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#E54B7A]">2500+</div>
            <div className="text-xs text-gray-500">Selections</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#E54B7A]">100+</div>
            <div className="text-xs text-gray-500">AIR in Top 100</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#E54B7A]">10L+</div>
            <div className="text-xs text-gray-500">Tests Taken</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#E54B7A]">4.9★</div>
            <div className="text-xs text-gray-500">Rating</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// AI Doubt Solving Section (formerly Smart Chatbot)
const AIDoubtSection = () => (
  <section id="courses" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Animated>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#121212] mb-16">
          AI-Powered Doubt Solving<br />for Railway Exams
        </h2>
      </Animated>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Features List */}
        <StaggerContainer className="space-y-8" staggerDelay={150}>
          {[
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center flex-shrink-0">
                <BrainIcon />
              </div>
              <div>
                <h3 className="font-semibold text-[#121212] mb-2">24/7 AI Tutor</h3>
                <p className="text-gray-600 text-sm">Get instant answers to your doubts anytime. Our AI tutor understands railway exam patterns and explains concepts in Hindi & English.</p>
              </div>
            </div>,
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center flex-shrink-0">
                <TargetIcon />
              </div>
              <div>
                <h3 className="font-semibold text-[#121212] mb-2">Instant Doubt Resolution</h3>
                <p className="text-gray-600 text-sm">Ask questions via text, voice, or image. Get step-by-step solutions with detailed explanations for GK, Math, Reasoning & more.</p>
              </div>
            </div>,
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center flex-shrink-0">
                <ChartIcon />
              </div>
              <div>
                <h3 className="font-semibold text-[#121212] mb-2">Exam Pattern Analysis</h3>
                <p className="text-gray-600 text-sm">AI analyzes previous year papers and identifies high-weightage topics. Focus on what matters most for RRB NTPC, Group D, ALP, JE exams.</p>
              </div>
            </div>
          ]}
        </StaggerContainer>

        {/* Chat Interface Mockup */}
        <Animated delay={200}>
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <img 
              src="./mascot-studying-dFYkwN0H4WZWddSXWPBmI.png" 
              alt="RailPrep AI" 
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm font-medium text-gray-500">RailPrep AI Tutor</span>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-sm text-gray-700">भारत में पहली रेल कहाँ से कहाँ तक चली थी? Please explain in detail.</p>
            </div>

            <div className="bg-[#FDE8EF] rounded-2xl p-4">
              <p className="text-sm text-gray-700 mb-2"><strong>Answer:</strong> भारत में पहली रेल 16 अप्रैल 1853 को मुंबई से ठाणे के बीच चली थी।</p>
              <p className="text-sm text-gray-700 mb-2">📌 <strong>Key Points:</strong></p>
              <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
                <li>Distance: 34 km</li>
                <li>Engine Name: Sahib, Sultan & Sindh</li>
                <li>Governor General: Lord Dalhousie</li>
              </ul>
              <p className="text-xs text-[#E54B7A] mt-2">🎯 This topic appears in 80% of RRB exams!</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-sm text-gray-700">What are the different railway zones?</p>
            </div>
          </div>

          <button className="mt-6 inline-flex items-center gap-2 bg-[#E54B7A] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#D63D6A] transition-colors">
            Try AI Tutor Free
          </button>
        </div>
        </Animated>
      </div>
    </div>
  </section>
);

// Personalized Study Section
const PersonalizedSection = () => (
  <section id="features" className="py-20 bg-[#F9FAFB]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Animated>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#121212] mb-4">
          Personalized Study Plans<br />& Practice Tests
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
          AI creates a customized learning path based on your strengths, weaknesses, and target exam date.
        </p>
      </Animated>

      <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={150}>
        {[
          /* Custom Study Plans Card */
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow h-full">
            <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center mb-4">
              <BookIcon />
            </div>
            <h3 className="font-semibold text-[#121212] mb-2">Custom Study Plans</h3>
            <p className="text-gray-600 text-sm mb-4">Personalized daily schedules based on your available time and target exam. Cover all subjects systematically.</p>

            {/* Study Progress UI */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">General Knowledge</span>
                    <span className="text-[#E54B7A]">75%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full w-[75%] bg-[#E54B7A] rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">Mathematics</span>
                    <span className="text-[#F58FB0]">60%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full w-[60%] bg-[#F58FB0] rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">Reasoning</span>
                    <span className="text-[#FBDCE6]">45%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full w-[45%] bg-[#E8729A] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>,

          /* Mock Tests Card */
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow h-full">
            <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center mb-4">
              <TargetIcon />
            </div>
            <h3 className="font-semibold text-[#121212] mb-2">Unlimited Mock Tests</h3>
            <p className="text-gray-600 text-sm mb-4">Practice with exam-pattern tests for RRB NTPC, Group D, ALP, JE. Get detailed performance analysis.</p>

            {/* Mock Test Preview */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white rounded-lg p-2 border border-gray-100">
                  <span className="text-xs font-medium text-gray-700">RRB NTPC Mock #45</span>
                  <span className="text-xs text-green-600">92/100</span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg p-2 border border-gray-100">
                  <span className="text-xs font-medium text-gray-700">Group D Practice Set</span>
                  <span className="text-xs text-[#E54B7A]">85/100</span>
                </div>
                <div className="flex items-center justify-between bg-white rounded-lg p-2 border border-[#E54B7A]">
                  <span className="text-xs font-medium text-[#E54B7A]">+ 500 More Tests</span>
                  <span className="text-xs text-[#E54B7A]">→</span>
                </div>
              </div>
            </div>
          </div>,

          /* Previous Year Questions Card */
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow h-full">
            <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center mb-4 overflow-hidden">
              <img 
                src="./mascot-studying-dFYkwN0H4WZWddSXWPBmI.png" 
                alt="RailPrep mascot" 
                className="w-10 h-10 object-cover"
              />
            </div>
            <h3 className="font-semibold text-[#121212] mb-2">Previous Year Questions</h3>
            <p className="text-gray-600 text-sm mb-4">10+ years of curated PYQs with detailed solutions. Understand exam patterns and repeated topics.</p>

            {/* PYQ Stats */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white rounded-lg p-2">
                  <div className="text-lg font-bold text-[#E54B7A]">15K+</div>
                  <div className="text-xs text-gray-500">Questions</div>
                </div>
                <div className="bg-white rounded-lg p-2">
                  <div className="text-lg font-bold text-[#E54B7A]">10+</div>
                  <div className="text-xs text-gray-500">Years</div>
                </div>
                <div className="bg-white rounded-lg p-2">
                  <div className="text-lg font-bold text-[#E54B7A]">All</div>
                  <div className="text-xs text-gray-500">Exams</div>
                </div>
              </div>
            </div>
          </div>
        ]}
      </StaggerContainer>
    </div>
  </section>
);

// Performance Analytics Section (formerly Advanced Analytics)
const AnalyticsSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Performance Visualization */}
        <Animated>
          <div className="relative">
            <div className="bg-gradient-to-br from-[#FDE8EF] to-white rounded-3xl p-8 relative overflow-hidden">
              {/* India Map with Performance */}
              <div className="relative">
                {/* All India Rank Card */}
                <div className="bg-white rounded-xl p-4 shadow-md mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">Your All India Rank</span>
                    <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">↑ 234 positions</span>
                  </div>
                  <div className="text-3xl font-bold text-[#E54B7A]">AIR 1,247</div>
                  <div className="text-xs text-gray-500">out of 50,000 students</div>
                </div>

                {/* Topic-wise Performance */}
                <div className="bg-white rounded-xl p-4 shadow-md">
                  <span className="text-sm font-medium text-gray-700 mb-3 block">Topic-wise Analysis</span>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-xs text-gray-600 flex-1">General Awareness</span>
                      <span className="text-xs font-semibold text-green-600">Strong</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span className="text-xs text-gray-600 flex-1">Arithmetic</span>
                      <span className="text-xs font-semibold text-yellow-600">Average</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span className="text-xs text-gray-600 flex-1">Reasoning</span>
                      <span className="text-xs font-semibold text-red-600">Needs Work</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Animated>

        {/* Content */}
        <Animated delay={150}>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-6">
              Track Your Progress<br />with AI Analytics
            </h2>
            <p className="text-gray-600 mb-6">
              Get detailed insights into your preparation with AI-powered analytics. Compare your performance with toppers, identify weak areas, and get personalized improvement suggestions.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>All India Rank comparison</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Topic-wise strength analysis</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Time management insights</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Accuracy & speed metrics</span>
              </li>
            </ul>
            <a href="#" className="inline-flex items-center gap-2 text-[#E54B7A] font-semibold hover:gap-3 transition-all">
              View Sample Report
              <ArrowRightIcon />
            </a>
          </div>
        </Animated>
      </div>
    </div>
  </section>
);

// Audio Learning Section (formerly Voice to Text)
const AudioLearningSection = () => (
  <section className="py-20 bg-[#F9FAFB]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <Animated>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-6">
              Learn On-The-Go<br />with Audio Lessons
            </h2>
            <p className="text-gray-600 mb-6">
              Turn your commute into study time! Listen to audio lessons, ask doubts via voice, and revise while traveling. Perfect for aspirants with busy schedules.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>500+ audio lessons in Hindi & English</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Voice-based doubt asking</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Download for offline listening</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Current affairs daily audio updates</span>
              </li>
            </ul>
            <a href="#" className="inline-flex items-center gap-2 text-[#E54B7A] font-semibold hover:gap-3 transition-all">
              Browse Audio Library
              <ArrowRightIcon />
            </a>
          </div>
        </Animated>

        {/* Audio Player Card */}
        <Animated delay={150}>
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 w-full md:max-w-md mx-auto lg:ml-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-700">Railway GK Audio</span>
              <span className="text-xs text-gray-400">Chapter 5 of 20</span>
            </div>

            <div className="bg-[#FDE8EF] rounded-2xl p-4 mb-4">
              <p className="text-sm font-medium text-[#121212] mb-2">भारतीय रेलवे का इतिहास</p>
              <p className="text-xs text-gray-500">History of Indian Railways • 15 min</p>
            </div>

            {/* Waveform */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-center gap-1 h-12">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-[#E54B7A] rounded-full"
                    style={{
                      height: `${20 + Math.sin(i * 0.5) * 30 + Math.random() * 20}%`,
                      opacity: i < 15 ? 1 : 0.3
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Play Button */}
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 rounded-full bg-[#E54B7A] flex items-center justify-center text-white hover:bg-[#D63D6A] transition-colors">
                <PlayIcon />
              </button>
              <div className="flex-1">
                <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-[35%] bg-[#E54B7A] rounded-full"></div>
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-400">
                  <span>5:12</span>
                  <span>15:00</span>
                </div>
              </div>
            </div>
          </div>
        </Animated>
      </div>
    </div>
  </section>
);

// Smart Learning Section (formerly Sentiment Analysis)
const SmartLearningSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Smart Quiz Card */}
        <Animated className="order-2 lg:order-1">
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 max-w-md mx-auto lg:mr-auto">
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-700">Adaptive Quiz</span>
            </div>

            <div className="bg-[#FDE8EF] rounded-2xl p-4 mb-4">
              <div className="flex items-center gap-3">
                <img 
                  src="./mascot-studying-dFYkwN0H4WZWddSXWPBmI.png" 
                  alt="RailPrep AI" 
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-[#121212]">RailPrep AI</p>
                  <p className="text-xs text-gray-500">Adapting to your level...</p>
                </div>
              </div>
            </div>

            {/* Difficulty Adjustment */}
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Question Difficulty</span>
                <span className="text-[#E54B7A] font-medium">Medium → Hard</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-[70%] bg-gradient-to-r from-green-400 via-yellow-400 to-[#E54B7A] rounded-full"></div>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-3 text-xs text-green-700 flex items-start gap-2">
              <img 
                src="./mascot-studying-dFYkwN0H4WZWddSXWPBmI.png" 
                alt="RailPrep mascot" 
                className="w-5 h-5 object-cover rounded-full flex-shrink-0"
              />
              <span><span className="font-medium">Great progress!</span> You've mastered basic questions. Moving to advanced level for better preparation.</span>
            </div>
          </div>
        </Animated>

        {/* Content */}
        <Animated delay={150} className="order-1 lg:order-2">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-6">
              Smart Learning &<br />Adaptive Tests
            </h2>
            <p className="text-gray-600 mb-6">
              Our AI continuously analyzes your performance and adapts question difficulty in real-time. If you're scoring well, it challenges you more. Struggling? It provides more practice on weak topics.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Auto-adjusts difficulty based on accuracy</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Identifies and focuses on weak topics</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <CheckIcon />
                <span>Personalized revision recommendations</span>
              </li>
            </ul>
            <a href="#" className="inline-flex items-center gap-2 text-[#E54B7A] font-semibold hover:gap-3 transition-all">
              Take Adaptive Test
              <ArrowRightIcon />
            </a>
          </div>
        </Animated>
      </div>
    </div>
  </section>
);

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Rahul Sharma",
      title: "RRB NTPC Selected - AIR 156",
      avatarImage: "./rahul-sharma-student-SKXkAGdxzGW0YxMGJYsCO.png",
      text: "RailPrep's AI tutor helped me clear doubts at 2 AM before my exam! The mock tests were exactly like the real exam. Got selected in my first attempt. Highly recommend!",
    },
    {
      name: "Priya Patel",
      title: "RRB Group D Selected",
      avatarImage: "./priya-patel-student-IyCJ3FdeQ7dHiuvCjd3SA.png",
      text: "As a working professional, I could only study at night. RailPrep's audio lessons and offline mode helped me prepare during commute. Cracked Group D in 6 months!",
    },
    {
      name: "Amit Kumar",
      title: "RRB ALP Selected - AIR 89",
      avatarImage: "./amit-kumar-student-UdOxnSuq1e6JLZqitt6OW.png",
      text: "The previous year questions analysis showed me exactly which topics to focus on. The AI predicted 70% of my actual exam questions! Worth every rupee spent.",
    },
  ];

  return (
    <section className="py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Animated>
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#121212] mb-4">
            Success Stories from<br />RailPrep Students
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
            Join thousands of successful candidates who cracked railway exams with RailPrep's AI-powered preparation.
          </p>
        </Animated>

        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={150}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow h-full">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={testimonial.avatarImage} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-[#121212]">{testimonial.name}</p>
                  <p className="text-sm text-[#E54B7A] font-medium">{testimonial.title}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="text-gray-600 text-sm">{testimonial.text}</p>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = () => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly' | 'lifetime'>('yearly');

  const plans = [
    {
      name: "Basic",
      price: billingPeriod === 'monthly' ? 299 : billingPeriod === 'yearly' ? 199 : 999,
      description: "Perfect for beginners starting their railway exam preparation journey.",
      features: ["All video lectures", "5 mock tests/month", "Basic analytics", "Email support", "Mobile app access"],
      highlighted: false,
    },
    {
      name: "Pro",
      price: billingPeriod === 'monthly' ? 599 : billingPeriod === 'yearly' ? 399 : 1999,
      description: "Most popular! Complete preparation with AI tutor and unlimited practice.",
      features: ["Everything in Basic", "Unlimited mock tests", "24/7 AI doubt solving", "Detailed analytics", "Previous year papers", "Audio lessons", "Priority support"],
      highlighted: true,
    },
    {
      name: "Coaching",
      price: billingPeriod === 'monthly' ? 1999 : billingPeriod === 'yearly' ? 1499 : 4999,
      description: "For coaching centers and institutes. Bulk access with admin dashboard.",
      features: ["Everything in Pro", "Admin dashboard", "Student progress tracking", "Custom branding", "Bulk seat discount", "Dedicated account manager", "API access"],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#121212] mb-4">
          Affordable Plans for Every Aspirant
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-8">
          Invest in your future. Our plans are designed to be accessible to every railway exam aspirant.
        </p>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 rounded-full p-1 inline-flex">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${billingPeriod === 'monthly' ? 'bg-white text-[#121212] shadow-sm' : 'text-gray-600'
                }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${billingPeriod === 'yearly' ? 'bg-[#E54B7A] text-white shadow-sm' : 'text-gray-600'
                }`}
            >
              Yearly (Save 33%)
            </button>
            <button
              onClick={() => setBillingPeriod('lifetime')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${billingPeriod === 'lifetime' ? 'bg-white text-[#121212] shadow-sm' : 'text-gray-600'
                }`}
            >
              Lifetime
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col h-full ${plan.highlighted
                  ? 'bg-[#E54B7A] text-white shadow-xl lg:scale-105 order-first sm:order-none'
                  : 'bg-white border border-gray-200 shadow-sm'
                }`}
            >
              <h3 className={`text-xl font-semibold mb-2 ${plan.highlighted ? 'text-white' : 'text-[#121212]'}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`text-3xl sm:text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-[#121212]'}`}>
                  ₹{plan.price}
                </span>
                <span className={plan.highlighted ? 'text-white/70' : 'text-gray-500'}>/month</span>
              </div>
              <p className={`text-sm mb-6 ${plan.highlighted ? 'text-white/80' : 'text-gray-600'}`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlighted ? 'bg-white/20' : 'bg-[#FDE8EF]'
                      }`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={plan.highlighted ? 'white' : '#22C55E'} strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span className={`text-sm ${plan.highlighted ? 'text-white' : 'text-gray-600'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-colors mt-auto ${plan.highlighted
                    ? 'bg-white text-[#E54B7A] hover:bg-gray-100'
                    : 'bg-[#FDE8EF] text-[#E54B7A] hover:bg-[#FBDCE6]'
                  }`}
              >
                {plan.highlighted ? 'Start Pro Plan' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Which railway exams does RailPrep cover?",
      answer: "RailPrep covers all major railway exams including RRB NTPC, RRB Group D, RRB ALP (Assistant Loco Pilot), RRB JE (Junior Engineer), RRB Technician, RPF, and more. Our content is regularly updated as per the latest syllabus and exam patterns.",
    },
    {
      question: "Is the content available in Hindi?",
      answer: "Yes! All our content including video lectures, mock tests, and AI tutor responses are available in both Hindi and English. You can switch languages anytime based on your preference.",
    },
    {
      question: "How accurate are the mock tests?",
      answer: "Our mock tests are designed by ex-railway exam toppers and follow the exact exam pattern with same time limits, marking scheme, and difficulty level. 70% of our students report that actual exam questions were similar to our mocks.",
    },
    {
      question: "Can I access content offline?",
      answer: "Yes! With our mobile app, you can download video lectures, audio lessons, and practice sets for offline access. Perfect for studying during travel or in areas with poor internet connectivity.",
    },
    {
      question: "What is your refund policy?",
      answer: "We offer a 7-day money-back guarantee if you're not satisfied with our platform. Simply contact our support team within 7 days of purchase for a full refund, no questions asked.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#121212] mb-4 sm:mb-6">
              Frequently Asked<br className="hidden sm:block" />Questions
            </h2>
            <p className="text-gray-600 mb-4 sm:mb-6 max-w-md mx-auto lg:mx-0">
              Have questions about RailPrep? Find answers to common queries about our railway exam preparation platform. Still have questions? We're here to help!
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 text-[#E54B7A] font-semibold hover:gap-3 transition-all">
              Contact Support
              <ArrowRightIcon />
            </a>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left gap-4"
                >
                  <span className="font-medium text-[#121212] text-sm sm:text-base">{faq.question}</span>
                  <span className="flex-shrink-0">{openIndex === index ? <MinusIcon /> : <PlusIcon />}</span>
                </button>
                {openIndex === index && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                    <p className="text-gray-600 text-sm">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => (
  <section className="py-16 sm:py-24 bg-gradient-to-br from-[#E54B7A] via-[#E85F8A] to-[#F58FB0] relative overflow-hidden">
    {/* Enhanced Background Pattern */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F58FB0]/20 rounded-full blur-3xl"></div>
    </div>
    
    {/* Subtle grid pattern overlay */}
    <div 
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}
    />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Content */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-white mb-6 border border-white/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            Limited Time: 50% Off on Pro Plan
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Start Your Railway<br />Journey Today!
          </h2>
          <p className="text-white/85 mb-8 max-w-lg mx-auto lg:mx-0 text-lg leading-relaxed">
            Join 50,000+ successful aspirants who cleared railway exams with RailPrep. Your dream government job is just one click away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="group inline-flex items-center justify-center gap-2 bg-white text-[#E54B7A] px-8 py-4 rounded-full text-base font-bold hover:bg-gray-50 transition-all shadow-xl shadow-black/10 hover:shadow-2xl hover:scale-105">
              Start Free Trial
              <ArrowRightIcon />
            </button>
            <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-semibold border border-white/30 hover:bg-white/20 transition-all">
              Watch Demo
              <PlayIcon />
            </button>
          </div>
          
          {/* Trust indicators */}
          <div className="mt-10 flex flex-wrap items-center gap-6 justify-center lg:justify-start text-white/70 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>7-day money back</span>
            </div>
          </div>
        </div>

        {/* Phone Mockup - Enhanced */}
        <div className="relative max-w-xs mx-auto lg:ml-auto">
          {/* Glow effect behind phone */}
          <div className="absolute inset-0 bg-white/20 rounded-[3rem] blur-2xl scale-95"></div>
          
          <div className="relative bg-white rounded-[2.5rem] p-3 shadow-2xl shadow-black/20">
            <div className="bg-gray-100 rounded-[2rem] overflow-hidden">
              <div className="bg-white p-4 min-h-[320px]">
                {/* Success Message */}
                <div className="text-center py-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-100 to-green-50 rounded-full flex items-center justify-center shadow-inner">
                    <span className="text-3xl">🎉</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#121212] mb-2">Congratulations!</h3>
                  <p className="text-sm text-gray-600 mb-4">You scored 92/100 in<br />RRB NTPC Mock Test #45</p>
                  <div className="bg-gradient-to-r from-[#FDE8EF] to-[#FCE7F3] rounded-xl p-3 border border-[#F9D5E5]">
                    <p className="text-xs text-[#E54B7A] font-bold">Your All India Rank: 234</p>
                    <p className="text-xs text-gray-500">out of 12,453 students</p>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div className="text-center bg-gradient-to-b from-gray-50 to-white rounded-xl p-2.5 border border-gray-100">
                    <div className="text-base font-bold text-[#E54B7A]">92%</div>
                    <div className="text-xs text-gray-500">Accuracy</div>
                  </div>
                  <div className="text-center bg-gradient-to-b from-gray-50 to-white rounded-xl p-2.5 border border-gray-100">
                    <div className="text-base font-bold text-[#E54B7A]">45m</div>
                    <div className="text-xs text-gray-500">Time</div>
                  </div>
                  <div className="text-center bg-gradient-to-b from-green-50 to-white rounded-xl p-2.5 border border-green-100">
                    <div className="text-base font-bold text-green-600">↑15</div>
                    <div className="text-xs text-gray-500">Rank</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating badge */}
          <div className="absolute -bottom-3 -right-3 bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2 border border-gray-100">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-[#FDE8EF] border-2 border-white"></div>
              <div className="w-6 h-6 rounded-full bg-[#E54B7A] border-2 border-white flex items-center justify-center text-[8px] text-white font-bold">+</div>
            </div>
            <span className="text-xs font-semibold text-gray-700">Join 50K+</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Footer Component
const Footer = () => (
  <footer id="contact" className="bg-white py-16 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
        {/* Logo & Description */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <RailPrepLogo />
            <span className="text-xl font-bold text-[#121212]">RailPrep</span>
          </div>
          <p className="text-gray-600 text-sm mb-6 max-w-xs">
            India's #1 AI-powered railway exam preparation platform. Helping aspirants achieve their dream of a government railway job.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#E54B7A] hover:text-white transition-colors">
              <YouTubeIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#E54B7A] hover:text-white transition-colors">
              <TelegramIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#E54B7A] hover:text-white transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#E54B7A] hover:text-white transition-colors">
              <TwitterIcon />
            </a>
          </div>
        </div>

        {/* Courses */}
        <div>
          <h4 className="font-semibold text-[#121212] mb-4">Courses</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">RRB NTPC</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">RRB Group D</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">RRB ALP</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">RRB JE</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-semibold text-[#121212] mb-4">Resources</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Mock Tests</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Previous Papers</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Study Material</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Current Affairs</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold text-[#121212] mb-4">Company</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">About Us</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Success Stories</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="pt-8 border-t border-gray-100">
        <p className="text-center text-gray-500 text-sm">
          © 2024 RailPrep. All rights reserved. Made with ❤️ for Railway Aspirants.
        </p>
      </div>
    </div>
  </footer>
);

// Main Page Component
function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <AIDoubtSection />
        <PersonalizedSection />
        <AnalyticsSection />
        <AudioLearningSection />
        <SmartLearningSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default Index;
