import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from '../components/ScrollReveal';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

export function Education() {
  const { t } = useLanguage();

  const certifications = [
    { key: 'istqb', icon: Award },
    { key: 'salesforce', icon: Award },
    { key: 'dynamics', icon: Award },
  ];

  return (
    <section id="education" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <ScrollReveal animation="fadeInUp" className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-semibold text-black tracking-tight text-center">
            {t.education.title}
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education Card */}
          <ScrollReveal animation="slideInLeft" delay={0.2}>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full hover:shadow-lg hover:border-black/10 transition-all duration-400 hover:-translate-y-2">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-1">
                    {t.education.university.name}
                  </h3>
                  <p className="text-gray-600">
                    {t.education.university.degree}
                  </p>
                </div>
              </div>
              <div className="inline-block px-4 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600">
                {t.education.university.period}
              </div>
            </div>
          </ScrollReveal>

          {/* Certifications */}
          <div className="space-y-4">
            <ScrollReveal animation="fadeInUp" delay={0.3}>
              <h3 className="text-xl font-medium text-gray-500 mb-4">
                {t.education.certifications.title}
              </h3>
            </ScrollReveal>

            <div className="grid gap-4">
              {certifications.map((cert, index) => (
                <ScrollReveal
                  key={cert.key}
                  animation="scaleIn"
                  delay={0.4 + index * 0.1}
                >
                  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md hover:border-black/10 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                      <cert.icon size={20} className="text-white" />
                    </div>
                    <span className="font-medium text-black">
                      {t.education.certifications[cert.key as keyof typeof t.education.certifications]}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* SDET Course */}
            <ScrollReveal animation="fadeInUp" delay={0.7}>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4 mt-4 hover:shadow-md hover:border-black/10 transition-all duration-300 hover:-translate-y-1">
                <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen size={20} className="text-white" />
                </div>
                <div>
                  <span className="font-medium text-black block">
                    {t.education.course.name}
                  </span>
                  <span className="text-sm text-gray-500">
                    {t.education.course.year}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}