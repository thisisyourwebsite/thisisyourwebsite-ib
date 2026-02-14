import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedCounter } from '../components/AnimatedCounter';

export function About() {
  const { t } = useLanguage();

  const stats = [
    { value: 5, suffix: '+', label: t.about.stats.years },
    { value: 50, suffix: '+', label: t.about.stats.projects },
    { value: 100, suffix: '%', label: t.about.stats.commitment },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - Title */}
          <div className="lg:col-span-4">
            <ScrollReveal animation="slideInLeft">
              <h2 className="text-4xl sm:text-5xl font-semibold text-black tracking-tight mb-4">
                {t.about.title}
              </h2>
              <div className="w-16 h-1 bg-black" />
            </ScrollReveal>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-8 lg:pt-8">
            <ScrollReveal animation="fadeInUp" delay={0.15}>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {t.about.description1}
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fadeInUp" delay={0.3}>
              <p className="text-lg text-gray-700 leading-relaxed mb-12">
                {t.about.description2}
              </p>
            </ScrollReveal>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 lg:gap-12">
              {stats.map((stat, index) => (
                <ScrollReveal
                  key={stat.label}
                  animation="scaleIn"
                  delay={0.4 + index * 0.1}
                >
                  <div className="text-center lg:text-left">
                    <div className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-black mb-2">
                      <AnimatedCounter
                        end={stat.value}
                        suffix={stat.suffix}
                        duration={2000}
                        delay={400 + index * 100}
                      />
                    </div>
                    <p className="text-sm sm:text-base text-gray-600">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}