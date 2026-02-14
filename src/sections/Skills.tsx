import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  Code2,
  Database,
  GitBranch,
  Globe,
  Layout,
  Settings,
  Smartphone,
  TestTube,
  Workflow,
  Megaphone,
  Users,
  Briefcase,
  Zap,
  Gauge,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  selenium: TestTube,
  playwright: Code2,
  testng: Zap,
  cucumber: Layout,
  api: Globe,
  performance: Gauge,
  java: Code2,
  sql: Database,
  github: GitBranch,
  postman: TestTube,
  jira: Briefcase,
  appium: Smartphone,
  gauge: Settings,
  cicd: Workflow,
  marketing: Megaphone,
  consulting: Users,
  crm: Briefcase,
};

export function Skills() {
  const { t } = useLanguage();

  const skillCategories = [
    {
      title: t.skills.categories.automation,
      skills: ['selenium', 'playwright', 'testng', 'cucumber', 'api', 'performance'],
    },
    {
      title: t.skills.categories.programming,
      skills: ['java', 'sql', 'github'],
    },
    {
      title: t.skills.categories.tools,
      skills: ['postman', 'jira', 'appium', 'gauge'],
    },
    {
      title: t.skills.categories.business,
      skills: ['cicd', 'marketing', 'consulting', 'crm'],
    },
  ];

  return (
    <section id="skills" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <ScrollReveal animation="fadeInUp" className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-semibold text-black tracking-tight text-center">
            {t.skills.title}
          </h2>
        </ScrollReveal>

        {/* Skills Grid - Compact Cards */}
        <div className="space-y-10">
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.title}>
              {/* Category Title */}
              <ScrollReveal animation="fadeInUp" delay={categoryIndex * 0.1}>
                <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4 text-center lg:text-left">
                  {category.title}
                </h3>
              </ScrollReveal>

              {/* Skills - Compact Square Cards */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {category.skills.map((skillKey, skillIndex) => {
                  const Icon = iconMap[skillKey] || Settings;
                  return (
                    <ScrollReveal
                      key={skillKey}
                      animation="scaleIn"
                      delay={categoryIndex * 0.1 + skillIndex * 0.05}
                    >
                      <div className="group aspect-square bg-gray-50 rounded-xl p-3 flex flex-col items-center justify-center text-center hover:bg-black transition-all duration-300 hover:scale-105 cursor-default">
                        <div className="w-8 h-8 mb-2 bg-white rounded-lg flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                          <Icon
                            size={18}
                            className="text-black group-hover:text-white transition-colors duration-300 group-hover:rotate-[360deg] transition-transform duration-700"
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-700 group-hover:text-white transition-colors duration-300 leading-tight">
                          {t.skills.items[skillKey as keyof typeof t.skills.items]}
                        </span>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}