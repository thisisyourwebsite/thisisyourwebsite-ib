import { useLanguage } from '../context/LanguageContext';

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="relative flex items-center gap-1 px-1 py-1 rounded-full bg-gray-100 transition-colors duration-300"
      aria-label="Toggle language"
    >
      <span
        className={`absolute left-1 w-8 h-7 bg-black rounded-full transition-transform duration-300 ease-out ${
          language === 'en' ? 'translate-x-9' : 'translate-x-0'
        }`}
      />
      <span
        className={`relative z-10 w-8 h-7 flex items-center justify-center text-sm font-medium transition-colors duration-300 ${
          language === 'tr' ? 'text-white' : 'text-gray-600'
        }`}
      >
        TR
      </span>
      <span
        className={`relative z-10 w-8 h-7 flex items-center justify-center text-sm font-medium transition-colors duration-300 ${
          language === 'en' ? 'text-white' : 'text-gray-600'
        }`}
      >
        EN
      </span>
    </button>
  );
}