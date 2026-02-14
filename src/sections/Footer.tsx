import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fadeIn">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="text-lg font-semibold text-black hover:opacity-70 transition-opacity duration-300"
            >
              İbrahim Balta
            </a>

            {/* Copyright */}
            <p className="text-sm text-gray-500 text-center">
              {t.footer.copyright}
            </p>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors duration-300"
              aria-label={t.footer.backToTop}
            >
              <span className="hidden sm:inline">{t.footer.backToTop}</span>
              <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all duration-300">
                <ArrowUp
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-white"
                />
              </div>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}