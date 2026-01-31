import { useState } from "react";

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

// RailPrep Mascot Logo - cute pink character
const RailPrepLogo = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
    {/* Main body - rounded pink blob */}
    <ellipse cx="20" cy="22" rx="14" ry="13" fill="#E54B7A" />
    {/* Lighter belly */}
    <ellipse cx="20" cy="24" rx="9" ry="8" fill="#F58FB0" />
    {/* Left eye */}
    <ellipse cx="15" cy="20" rx="3" ry="3.5" fill="white" />
    <circle cx="15.5" cy="20.5" r="1.5" fill="#121212" />
    <circle cx="16" cy="19.5" r="0.5" fill="white" />
    {/* Right eye */}
    <ellipse cx="25" cy="20" rx="3" ry="3.5" fill="white" />
    <circle cx="25.5" cy="20.5" r="1.5" fill="#121212" />
    <circle cx="26" cy="19.5" r="0.5" fill="white" />
    {/* Little tuft/hair on top */}
    <path d="M20 9 C18 6, 22 6, 20 9" fill="#E54B7A" />
    <ellipse cx="20" cy="7" rx="3" ry="2.5" fill="#E54B7A" />
    <ellipse cx="18" cy="5" rx="2" ry="2" fill="#E54B7A" />
    <ellipse cx="22" cy="5" rx="2" ry="2" fill="#E54B7A" />
    {/* Cute blush marks */}
    <ellipse cx="11" cy="24" rx="2" ry="1" fill="#F58FB0" opacity="0.6" />
    <ellipse cx="29" cy="24" rx="2" ry="1" fill="#F58FB0" opacity="0.6" />
    {/* Small smile */}
    <path d="M17 26 Q20 28, 23 26" stroke="#121212" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </svg>
);

const BotPersonalityIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
    <circle cx="12" cy="8" r="4" />
    <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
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

const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FACC15">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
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
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-[#E54B7A] transition-colors">About</a>
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-[#E54B7A] transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-[#E54B7A] transition-colors">Pricing</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-[#E54B7A] transition-colors">Contact Us</a>
          </nav>

          {/* CTA Button */}
          <button className="hidden md:flex items-center gap-2 bg-[#E54B7A] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#D63D6A] transition-colors">
            Get 14 Days Free Trial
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
              <a href="#about" className="text-sm font-medium text-gray-600">About</a>
              <a href="#features" className="text-sm font-medium text-gray-600">Features</a>
              <a href="#pricing" className="text-sm font-medium text-gray-600">Pricing</a>
              <a href="#contact" className="text-sm font-medium text-gray-600">Contact Us</a>
              <button className="flex items-center gap-2 bg-[#E54B7A] text-white px-5 py-2.5 rounded-full text-sm font-semibold w-fit">
                Get 14 Days Free Trial
                <ArrowRightIcon />
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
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
    {/* Pink overlay to maintain branding */}
    <div className="absolute inset-0 bg-gradient-to-b from-[#E54B7A]/60 via-[#F58FB0]/50 to-white/95" />
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-medium text-[#E54B7A] mb-6 shadow-sm animate-fade-in-up">
          <SparkleIcon />
          BEST AI TOOL IN 2024
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#121212] mb-6 animate-fade-in-up stagger-1" style={{ opacity: 0 }}>
          Transform business<br />with AI.
        </h1>

        {/* Subtext */}
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
          AI empowers businesses to make smarter decisions and stay ahead in
          a competitive market. Make AI your strategic partner.
        </p>

        {/* CTA Button */}
        <button className="inline-flex items-center gap-2 bg-[#E54B7A] text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-[#D63D6A] transition-all hover:scale-105 shadow-lg shadow-[#E54B7A]/25 animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
          Get 14 Days Free Trial
          <PlayIcon />
        </button>
      </div>

      {/* Phone Mockup */}
      <div className="relative max-w-sm mx-auto mt-12 animate-fade-in-up stagger-4" style={{ opacity: 0 }}>
        <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full" />
          <div className="bg-gray-100 rounded-[2.5rem] overflow-hidden">
            {/* Phone Screen Content */}
            <div className="bg-white p-4 min-h-[400px]">
              {/* Status Bar */}
              <div className="flex justify-between items-center mb-4 text-xs text-gray-500">
                <span>9:41</span>
                <div className="flex gap-1">
                  <span>📶</span>
                  <span>🔋</span>
                </div>
              </div>

              {/* Camera Icons */}
              <div className="flex justify-center gap-6 mb-6">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-400">+</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-400">📷</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-400">⚙️</span>
                </div>
              </div>

              {/* Voice Waveforms */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2">
                  <span className="text-xs text-gray-500">▶ 0:00</span>
                  <div className="flex-1 flex items-center gap-0.5 h-6">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-[#E54B7A] rounded-full"
                        style={{ height: `${Math.random() * 100}%`, minHeight: '4px' }}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2">
                  <span className="text-xs text-gray-500">▶ 0:21</span>
                  <div className="flex-1 flex items-center gap-0.5 h-6">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-[#E54B7A] rounded-full"
                        style={{ height: `${Math.random() * 100}%`, minHeight: '4px' }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="space-y-3">
                <div className="bg-gray-100 rounded-2xl rounded-bl-md p-3 max-w-[80%]">
                  <p className="text-sm text-gray-700">We should catch up soon!</p>
                </div>
                <div className="bg-[#E54B7A] rounded-2xl rounded-br-md p-3 max-w-[80%] ml-auto">
                  <p className="text-sm text-white">Absolutely! Let me know when you're free, and we'll make it happen. Looking forward to it!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Phone shadow/reflection */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/10 blur-xl rounded-full" />
      </div>

      {/* Trusted By */}
      <div className="mt-16 text-center animate-fade-in-up stagger-5" style={{ opacity: 0 }}>
        <p className="text-sm text-gray-500 mb-6">Trusted by 10,000+ founders & business owners.</p>
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
          <span className="text-lg font-semibold text-gray-800">🔷 Nietzsche</span>
          <span className="text-lg font-semibold text-gray-800">🍴 Epicurious</span>
          <span className="text-lg font-semibold text-gray-800">☁️ CloudWatch</span>
          <span className="text-lg font-semibold text-gray-800">⚡ Acme Corp</span>
          <span className="text-lg font-semibold text-gray-800">📐 Polymath</span>
          <span className="text-lg font-semibold text-gray-800">📸 Craftgram</span>
        </div>
      </div>
    </div>
  </section>
);

// Smart Chatbot Section
const SmartChatbotSection = () => (
  <section id="about" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#121212] mb-16">
        Smart chatbot solution for<br />seamless interactions.
      </h2>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Features List */}
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center flex-shrink-0">
              <BotPersonalityIcon />
            </div>
            <div>
              <h3 className="font-semibold text-[#121212] mb-2">Customizable Bot Personality</h3>
              <p className="text-gray-600 text-sm">One of the standout features of an AI chatbot SaaS is the ability to tailor the bot's tone and personality to align with your brand.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center flex-shrink-0">
              <VoiceIcon />
            </div>
            <div>
              <h3 className="font-semibold text-[#121212] mb-2">Voice Interaction Capability</h3>
              <p className="text-gray-600 text-sm">Voice Interaction Capability goes beyond text-based chatting to offer a truly immersive user experience with voice interactions, giving users more options.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center flex-shrink-0">
              <ShieldIcon />
            </div>
            <div>
              <h3 className="font-semibold text-[#121212] mb-2">Secure Data Handling</h3>
              <p className="text-gray-600 text-sm">With increasing emphasis on privacy and data compliance, the AI chatbot ensures that all user data is securely stored.</p>
            </div>
          </div>
        </div>

        {/* Chat Interface Mockup */}
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#E54B7A] flex items-center justify-center">
              <span className="text-white text-xs">AI</span>
            </div>
            <span className="text-sm font-medium text-gray-500">AI assistant</span>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-sm text-gray-700">Hi, I'm looking for a new laptop for work. Can you help me?</p>
            </div>

            <div className="bg-[#FDE8EF] rounded-2xl p-4">
              <p className="text-sm text-gray-700">Of course! I'd be happy to help. Could you tell me more about what you need? Do you have any specific requirements?</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-sm text-gray-700">I need something powerful...</p>
            </div>
          </div>

          <button className="mt-6 inline-flex items-center gap-2 bg-[#E54B7A] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#D63D6A] transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </div>
  </section>
);

// Personalized Experience Section
const PersonalizedSection = () => (
  <section id="features" className="py-20 bg-[#F9FAFB]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#121212] mb-4">
        Personalized user experience<br />and recommendations.
      </h2>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
        Deliver tailored experiences that adapt to each user's preferences and behavior.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Custom Workflows Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M9 9h6M9 12h4M9 15h2" />
            </svg>
          </div>
          <h3 className="font-semibold text-[#121212] mb-2">Custom Workflows</h3>
          <p className="text-gray-600 text-sm mb-4">Multi-step processes like scheduling, tracking, or product recommendations.</p>

          {/* Mini Chart UI */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-end gap-2 h-20">
              <div className="flex-1 bg-[#FBDCE6] rounded-t h-8"></div>
              <div className="flex-1 bg-[#F58FB0] rounded-t h-12"></div>
              <div className="flex-1 bg-[#E8729A] rounded-t h-16"></div>
              <div className="flex-1 bg-[#E54B7A] rounded-t h-20"></div>
            </div>
            <div className="mt-2 text-xs text-gray-500">Progress tracking</div>
          </div>
        </div>

        {/* Rich Media Support Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E54B7A" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
          <h3 className="font-semibold text-[#121212] mb-2">Rich Media Support</h3>
          <p className="text-gray-600 text-sm mb-4">Handles text, images, videos, and document sharing to enrich user interactions.</p>

          {/* Image Generation Grid */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-2">Image generation</p>
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-square bg-gradient-to-br from-[#FDE8EF] to-[#FBDCE6] rounded-lg"></div>
              <div className="aspect-square bg-gradient-to-br from-[#FBDCE6] to-[#F58FB0] rounded-lg"></div>
              <div className="aspect-square bg-gradient-to-br from-[#F58FB0] to-[#E8729A] rounded-lg"></div>
              <div className="aspect-square bg-gradient-to-br from-[#E8729A] to-[#E54B7A] rounded-lg"></div>
              <div className="aspect-square bg-gradient-to-br from-[#E54B7A] to-[#D63D6A] rounded-lg"></div>
              <div className="aspect-square bg-gradient-to-br from-[#D63D6A] to-[#C72F5A] rounded-lg"></div>
            </div>
          </div>
        </div>

        {/* Secure Data Handling Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-[#FDE8EF] flex items-center justify-center mb-4">
            <ShieldIcon />
          </div>
          <h3 className="font-semibold text-[#121212] mb-2">Secure Data Handling</h3>
          <p className="text-gray-600 text-sm mb-4">Ensure compliance with data protection standards like GDPR, HIPAA.</p>

          {/* Percentage Charts */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex justify-between">
              <div className="text-center">
                <div className="relative w-16 h-16">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#E5E7EB" strokeWidth="4" />
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#E54B7A" strokeWidth="4" strokeDasharray="176" strokeDashoffset="44" strokeLinecap="round" />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-700">20+</span>
                </div>
              </div>
              <div className="text-center">
                <div className="relative w-16 h-16">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#E5E7EB" strokeWidth="4" />
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#F58FB0" strokeWidth="4" strokeDasharray="176" strokeDashoffset="88" strokeLinecap="round" />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-700">20+</span>
                </div>
              </div>
              <div className="text-center">
                <div className="relative w-16 h-16">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#E5E7EB" strokeWidth="4" />
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#FBDCE6" strokeWidth="4" strokeDasharray="176" strokeDashoffset="132" strokeLinecap="round" />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-700">20+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Advanced Analytics Section
const AnalyticsSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* World Map Visualization */}
        <div className="relative">
          <div className="bg-gradient-to-br from-[#FDE8EF] to-white rounded-3xl p-8 relative overflow-hidden">
            {/* Circular World Map */}
            <div className="relative w-64 h-64 mx-auto">
              <div className="absolute inset-0 rounded-full border-2 border-[#E5E7EB] border-dashed"></div>
              <div className="absolute inset-4 rounded-full border-2 border-[#E5E7EB] border-dashed"></div>
              <div className="absolute inset-8 rounded-full border-2 border-[#E5E7EB] border-dashed"></div>

              {/* Continents/Dots */}
              <div className="absolute top-8 left-12 w-16 h-8 bg-[#FBDCE6] rounded-full opacity-50"></div>
              <div className="absolute top-16 right-8 w-12 h-6 bg-[#F58FB0] rounded-full opacity-50"></div>
              <div className="absolute bottom-16 left-8 w-14 h-8 bg-[#E8729A] rounded-full opacity-50"></div>
              <div className="absolute bottom-8 right-12 w-10 h-5 bg-[#E54B7A] rounded-full opacity-50"></div>

              {/* Location Dots */}
              <div className="absolute top-10 left-20 w-3 h-3 bg-[#E54B7A] rounded-full animate-pulse"></div>
              <div className="absolute top-20 right-16 w-3 h-3 bg-[#E54B7A] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-20 left-16 w-3 h-3 bg-[#E54B7A] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-12 right-20 w-3 h-3 bg-[#E54B7A] rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
            </div>

            {/* AI Detected Badge */}
            <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-2 shadow-md flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#E54B7A] flex items-center justify-center">
                <span className="text-white text-xs">🤖</span>
              </div>
              <span className="text-xs font-medium text-gray-700">AI Detected</span>
            </div>

            {/* Accent Localizations Label */}
            <div className="mt-4 text-center">
              <span className="text-sm font-medium text-gray-700">Accent Localizations</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-6">
            Advanced analytics<br />& customer insights.
          </h2>
          <p className="text-gray-600 mb-6">
            The Advanced Analytics & Customer Insights feature empowers businesses to make data-driven decisions by providing a more comprehensive understanding of chatbot performance.
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-[#E54B7A] font-semibold hover:gap-3 transition-all">
            Get Started Now
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </div>
  </section>
);

// Voice to Text Section
const VoiceToTextSection = () => (
  <section className="py-20 bg-[#F9FAFB]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-6">
            Voice to text and text<br />to voice support.
          </h2>
          <p className="text-gray-600 mb-6">
            A chatbot excels not only in text-based interactions but also in voice capabilities, offering users more ways to communicate.
          </p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-center gap-2 text-gray-600">
              <CheckIcon />
              <span>Real-time voice recognition</span>
            </li>
            <li className="flex items-center gap-2 text-gray-600">
              <CheckIcon />
              <span>Natural language processing</span>
            </li>
            <li className="flex items-center gap-2 text-gray-600">
              <CheckIcon />
              <span>Multi-language support</span>
            </li>
          </ul>
          <a href="#" className="inline-flex items-center gap-2 text-[#E54B7A] font-semibold hover:gap-3 transition-all">
            See detailed tour
            <ArrowRightIcon />
          </a>
        </div>

        {/* AI Voice Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 max-w-md mx-auto lg:ml-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-700">AI Voice</span>
            <span className="text-xs text-gray-400">Assistant preview</span>
          </div>

          {/* Waveform */}
          <div className="bg-[#FDE8EF] rounded-2xl p-6 mb-4">
            <div className="flex items-center justify-center gap-1 h-16">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-[#E54B7A] rounded-full animate-pulse"
                  style={{
                    height: `${20 + Math.sin(i * 0.5) * 30 + Math.random() * 20}%`,
                    animationDelay: `${i * 0.05}s`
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
                <div className="h-full w-1/3 bg-[#E54B7A] rounded-full"></div>
              </div>
              <div className="flex justify-between mt-1 text-xs text-gray-400">
                <span>0:12</span>
                <span>0:45</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Sentiment Analysis Section
const SentimentSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Voice Search Card */}
        <div className="order-2 lg:order-1">
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 max-w-md mx-auto lg:mr-auto">
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-700">Voice Search</span>
            </div>

            <div className="bg-[#FDE8EF] rounded-2xl p-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E54B7A] flex items-center justify-center">
                  <span className="text-white text-sm">🤖</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#121212]">RailPrep Sasi</p>
                  <p className="text-xs text-gray-500">AI Assistant</p>
                </div>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search or ask anything..."
                className="w-full bg-gray-50 rounded-full px-5 py-3 text-sm border-0 focus:ring-2 focus:ring-[#E54B7A] pr-12"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#E54B7A] flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-6">
            Sentiment Analysis &<br />Adaptive Responses
          </h2>
          <p className="text-gray-600 mb-6">
            Sentiment analysis enables the AI chatbot to interpret the emotional tone behind user input—be that frustration, satisfaction, or curiosity—and adjust responses accordingly.
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-[#E54B7A] font-semibold hover:gap-3 transition-all">
            See detailed tour
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </div>
  </section>
);

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Julie Collins",
      title: "Marketing Manager",
      avatar: "👩‍💼",
      text: "RailPrep has completely transformed how we engage with our customers. Our response time dropped by 80%, and customer satisfaction is at an all-time high.",
    },
    {
      name: "Mason Phillips",
      title: "Software Developer",
      avatar: "👨‍💻",
      text: "RailPrep has completely transformed how we communicate with customers. Our teams are more efficient now, and we've cut response time drastically.",
    },
    {
      name: "Sarah Chen",
      title: "Business Chatbot",
      avatar: "👩‍🔬",
      text: "RailPrep helped us engage in a more personalized way with our B2B customers. It's a game-changer in building long-term client relationships.",
    },
  ];

  return (
    <section className="py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#121212] mb-4">
          What users are saying<br />about RailPrep.
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
          Join thousands of satisfied customers who have transformed their business with our AI chatbot.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#FDE8EF] flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-[#121212]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.title}</p>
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
        </div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = () => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly' | 'lifetime'>('yearly');

  const plans = [
    {
      name: "Standard",
      price: billingPeriod === 'monthly' ? 199 : billingPeriod === 'yearly' ? 149 : 999,
      description: "Best for startups, SMBs, and entrepreneurs looking for an AI chatbot for sales.",
      features: ["Unlimited chats", "Basic analytics", "Email support", "5 team members", "API access"],
      highlighted: false,
    },
    {
      name: "Premium",
      price: billingPeriod === 'monthly' ? 250 : billingPeriod === 'yearly' ? 199 : 1499,
      description: "Perfect for growing businesses needing all the features to scale their operations.",
      features: ["Everything in Standard", "Advanced analytics", "Priority support", "Unlimited team members", "Custom integrations", "White labeling"],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: billingPeriod === 'monthly' ? 399 : billingPeriod === 'yearly' ? 299 : 2499,
      description: "Large-scale business, enterprises, and agencies. A full customizable experience.",
      features: ["Everything in Premium", "Dedicated account manager", "SLA guarantee", "Custom development", "On-premise deployment", "Advanced security"],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#121212] mb-4">
          Plans to power your growth.
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-8">
          All of the flexible plans tailored to fuel your business's growth at every stage.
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
              Yearly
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

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 ${plan.highlighted
                  ? 'bg-[#E54B7A] text-white shadow-xl scale-105'
                  : 'bg-white border border-gray-200 shadow-sm'
                }`}
            >
              <h3 className={`text-xl font-semibold mb-2 ${plan.highlighted ? 'text-white' : 'text-[#121212]'}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-[#121212]'}`}>
                  ${plan.price}
                </span>
                <span className={plan.highlighted ? 'text-white/70' : 'text-gray-500'}>/month</span>
              </div>
              <p className={`text-sm mb-6 ${plan.highlighted ? 'text-white/80' : 'text-gray-600'}`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.highlighted ? 'bg-white/20' : 'bg-[#FDE8EF]'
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
                className={`w-full py-3 rounded-full font-semibold transition-colors ${plan.highlighted
                    ? 'bg-white text-[#E54B7A] hover:bg-gray-100'
                    : 'bg-[#FDE8EF] text-[#E54B7A] hover:bg-[#FBDCE6]'
                  }`}
              >
                {plan.highlighted ? 'Buy This Premium Plan' : 'Buy This Plan'}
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
      question: "What is an AI chatbot SaaS?",
      answer: "An AI chatbot SaaS is a cloud-based software solution that enables businesses to deploy intelligent conversational agents on their websites, apps, or communication channels without managing infrastructure.",
    },
    {
      question: "Is it difficult to set up an AI chatbot?",
      answer: "Not at all! Our platform is designed with simplicity in mind. You can have your chatbot up and running in minutes with our intuitive no-code builder and pre-built templates.",
    },
    {
      question: "What is the cost of an AI chatbot SaaS?",
      answer: "Our pricing starts at $199/month for the Standard plan. We offer flexible plans to accommodate businesses of all sizes, from startups to enterprises.",
    },
    {
      question: "How scalable is the chatbot?",
      answer: "Our chatbot is built on cloud infrastructure that automatically scales to handle millions of conversations simultaneously, ensuring consistent performance during peak times.",
    },
    {
      question: "Is the chatbot available 24/7?",
      answer: "Yes! Your AI chatbot never sleeps. It's available around the clock to engage with customers, answer questions, and provide support whenever they need it.",
    },
  ];

  return (
    <section className="py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] mb-6">
              Frequently asked<br />questions.
            </h2>
            <p className="text-gray-600">
              Find answers to common questions about our AI chatbot platform. Can't find what you're looking for? Feel free to contact our support team.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-[#121212]">{faq.question}</span>
                  {openIndex === index ? <MinusIcon /> : <PlusIcon />}
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5">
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
  <section className="py-20 bg-gradient-to-r from-[#E54B7A] to-[#F58FB0] relative overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Work faster with<br />RailPrep AI.
          </h2>
          <p className="text-white/80 mb-8 max-w-md">
            Join thousands of businesses already using RailPrep to automate customer support, increase sales, and improve team productivity.
          </p>
          <button className="inline-flex items-center gap-2 bg-white text-[#E54B7A] px-8 py-4 rounded-full text-base font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Get 14 Days Free Trial
            <ArrowRightIcon />
          </button>
        </div>

        {/* Phone Mockup */}
        <div className="relative max-w-xs mx-auto lg:ml-auto">
          <div className="bg-white rounded-[2.5rem] p-3 shadow-2xl">
            <div className="bg-gray-100 rounded-[2rem] overflow-hidden">
              <div className="bg-white p-4 min-h-[300px]">
                {/* Chat Messages */}
                <div className="space-y-3">
                  <div className="bg-gray-100 rounded-2xl rounded-bl-md p-3">
                    <p className="text-sm text-gray-700">Hello! How can I help you today?</p>
                  </div>
                  <div className="bg-[#E54B7A] rounded-2xl rounded-br-md p-3 ml-auto max-w-[80%]">
                    <p className="text-sm text-white">I need help with my order</p>
                  </div>
                  <div className="bg-gray-100 rounded-2xl rounded-bl-md p-3">
                    <p className="text-sm text-gray-700">I'd be happy to help! Can you provide your order number?</p>
                  </div>
                </div>

                {/* Input */}
                <div className="mt-4">
                  <div className="bg-gray-50 rounded-full px-4 py-2 text-sm text-gray-400">
                    Type a message...
                  </div>
                </div>
              </div>
            </div>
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
            RailPrep is a category-defining brand that's helping shape the future of artificial intelligence.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#E54B7A] hover:text-white transition-colors">
              <FacebookIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#E54B7A] hover:text-white transition-colors">
              <TwitterIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#E54B7A] hover:text-white transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#E54B7A] hover:text-white transition-colors">
              <LinkedInIcon />
            </a>
          </div>
        </div>

        {/* Product */}
        <div>
          <h4 className="font-semibold text-[#121212] mb-4">Product</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Features</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Releases</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Pricing</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Integrations</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-semibold text-[#121212] mb-4">Resources</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Blog & News</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Case Studies</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Events</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold text-[#121212] mb-4">Company</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">About us</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Privacy policy</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Terms & conditions</a></li>
            <li><a href="#" className="text-gray-600 text-sm hover:text-[#E54B7A] transition-colors">Changelog</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="pt-8 border-t border-gray-100">
        <p className="text-center text-gray-500 text-sm">
          © 2024 RailPrep Inc. All rights reserved.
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
        <SmartChatbotSection />
        <PersonalizedSection />
        <AnalyticsSection />
        <VoiceToTextSection />
        <SentimentSection />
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
