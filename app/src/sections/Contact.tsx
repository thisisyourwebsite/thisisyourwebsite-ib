import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from '../components/ScrollReveal';
import { Mail, Phone, MapPin, Linkedin, Github, Youtube } from 'lucide-react';

export function Contact() {
  const { t, language } = useLanguage();

  // 6 Contact buttons - icons only
  const contactButtons = [
    { icon: Mail, href: 'mailto:ibrahimbaltacioglu52@gmail.com', label: 'Email' },
    { icon: Phone, href: 'tel:+905453467986', label: 'Phone' },
    { icon: MapPin, href: 'https://maps.google.com/?q=Istanbul,Turkey', label: 'Location' },
    { icon: Linkedin, href: 'https://linkedin.com/in/ibrahimbalta', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/ibrahimbalta', label: 'GitHub' },
    { icon: Youtube, href: 'https://youtube.com/@ibrahimbalta', label: 'YouTube' },
  ];

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <ScrollReveal animation="fadeInUp" className="mb-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-semibold text-black tracking-tight">
            {t.contact.title}
          </h2>
        </ScrollReveal>

        <ScrollReveal animation="fadeInUp" delay={0.15} className="mb-12 text-center">
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </ScrollReveal>

        {/* Centered 6 Contact Buttons */}
        <ScrollReveal animation="fadeInUp" delay={0.3}>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {contactButtons.map((button, index) => (
              <a
                key={button.label}
                href={button.href}
                target={button.href.startsWith('http') ? '_blank' : undefined}
                rel={button.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={button.label}
                className="group w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl bg-gray-100 text-gray-700 hover:bg-black hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <button.icon 
                  size={24} 
                  className="transition-transform duration-300 group-hover:scale-110" 
                />
              </a>
            ))}
          </div>
          
          {/* Hint text */}
          <p className="text-center text-sm text-gray-400 mt-8">
            {language === 'tr' ? 'Bağlantıya tıklayın' : 'Click to connect'}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}