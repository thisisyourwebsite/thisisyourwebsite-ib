import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from '../components/ScrollReveal';
import { Briefcase } from 'lucide-react';

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <ScrollReveal animation="fadeInUp" className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-semibold text-black tracking-tight text-center">
            {t.experience.title}
          </h2>
        </ScrollReveal>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gray-200 lg:-translate-x-px" />

          {/* Experience Items */}
          <div className="space-y-12">
            {t.experience.items.map((item, index) => (
              <ScrollReveal
                key={item.company}
                animation={index % 2 === 0 ? 'slideInLeft' : 'slideInRight'}
                delay={index * 0.1}
              >
                <div
                  className={`relative flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-12 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 lg:left-1/2 w-3 h-3 bg-black rounded-full border-4 border-white shadow-md lg:-translate-x-1.5 mt-2" />

                  {/* Content Card */}
                  <div
                    className={`ml-12 lg:ml-0 lg:w-[calc(50%-2rem)] ${
                      index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'
                    }`}
                  >
                    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-black/10 transition-all duration-400 hover:-translate-y-2">
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                          <Briefcase size={20} className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-black">
                            {item.company}
                          </h3>
                          <p className="text-gray-600">{item.role}</p>
                        </div>
                      </div>

                      {/* Period */}
                      <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600 mb-4">
                        {item.period}
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}