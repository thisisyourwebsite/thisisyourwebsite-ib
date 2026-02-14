import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Linkedin, Github, Youtube, ArrowRight, Download } from 'lucide-react';

export function Hero() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations after mount
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com/in/ibrahimbalta', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/ibrahimbalta', label: 'GitHub' },
    { icon: Youtube, href: 'https://youtube.com/@ibrahimbalta', label: 'YouTube' },
  ];

  const getAnimationStyle = (delay: number) => ({
    opacity: isLoaded ? 1 : 0,
    transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
    transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
  });

  const getClipStyle = (delay: number) => ({
    clipPath: isLoaded ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
    transition: `clip-path 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
  });

  const getImageStyle = () => ({
    opacity: isLoaded ? 1 : 0,
    transform: isLoaded ? 'translateX(0) rotateY(0)' : 'translateX(100px) rotateY(15deg)',
    transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
  });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            {/* Title */}
            <div className="mb-6">
              <div className="overflow-hidden">
                <h1 
                  className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-black tracking-tight leading-none"
                  style={getClipStyle(0.3)}
                >
                  {t.hero.title1}
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 
                  className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-black tracking-tight leading-none"
                  style={getClipStyle(0.45)}
                >
                  {t.hero.title2}
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 
                  className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-black tracking-tight leading-none"
                  style={getClipStyle(0.6)}
                >
                  {t.hero.title3}
                </h1>
              </div>
            </div>

            {/* Subtitle */}
            <p
              className="text-lg sm:text-xl text-gray-600 max-w-xl mb-8 leading-relaxed"
              style={getAnimationStyle(0.9)}
            >
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10" style={getAnimationStyle(1.1)}>
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-medium rounded-full hover:bg-gray-800 transition-all duration-300 hover:scale-105"
              >
                {t.hero.cta1}
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="/cv.pdf"
                download
                className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-black text-black font-medium rounded-full hover:bg-black hover:text-white transition-all duration-300"
              >
                {t.hero.cta2}
                <Download
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-3" style={getAnimationStyle(1.3)}>
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all duration-300 hover:scale-110"
                  style={{
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'scale(1)' : 'scale(0)',
                    transition: `all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${1.3 + index * 0.08}s`,
                  }}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
              style={{ perspective: '1000px' }}
            >
              <div
                className="w-full h-full rounded-full overflow-hidden border-4 border-gray-100 shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
                style={{
                  transformStyle: 'preserve-3d',
                  ...getImageStyle(),
                }}
              >
                <img
                  src="/images/profile.jpg"
                  alt="İbrahim Balta"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Ring */}
              <div 
                className="absolute -inset-4 border-2 border-dashed border-gray-200 rounded-full"
                style={{
                  animation: 'spin-slow 20s linear infinite',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Diagonal Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </section>
  );
}