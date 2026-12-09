export const languages = {
  en: 'English',
  vi: 'Tiếng Việt',
};

export const defaultLang = 'en';

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.publications': 'Publications',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience & Awards',
    'nav.notes': 'Notes',
    'hero.role': 'AI Engineer & AI Researcher',
    'hero.affiliation': 'AI Research Assistant @ AiTA Lab, FPT University',
    'hero.bio':
      'I research multimodal representation learning across genomic/protein foundation models, Vietnamese speech processing, and UAV computer vision, while building end-to-end production AI systems in RAG, real-time streaming, and graph ML.',
    'hero.cv1': 'Resume (1-Page)',
    'hero.cv2': 'Full CV (2-Page)',
    'section.news': 'Latest News',
    'section.featuredPubs': 'Selected Publications',
    'section.featuredProjects': 'Featured Engineering Projects',
    'btn.viewAll': 'View all',
    'footer.rights': 'Built with Astro & Tailwind CSS.',
  },
  vi: {
    'nav.home': 'Trang chủ',
    'nav.publications': 'Công bố khoa học',
    'nav.projects': 'Dự án',
    'nav.experience': 'Kinh nghiệm & Giải thưởng',
    'nav.notes': 'Ghi chú',
    'hero.role': 'Kỹ sư AI & Nghiên cứu viên AI',
    'hero.affiliation': 'Trợ lý Nghiên cứu AI @ AiTA Lab, Đại học FPT',
    'hero.bio':
      'Nghiên cứu học biểu diễn đa phương thức (mô hình nền tảng DNA/protein, nhận diện người nói tiếng Việt, thị giác máy tính UAV) và phát triển các hệ thống AI thực chiến về RAG, streaming thời gian thực và học máy đồ thị.',
    'hero.cv1': 'CV Rút gọn (1 Trang)',
    'hero.cv2': 'CV Đầy đủ (2 Trang)',
    'section.news': 'Cột mốc mới nhất',
    'section.featuredPubs': 'Công bố khoa học tiêu biểu',
    'section.featuredProjects': 'Dự án kỹ thuật nổi bật',
    'btn.viewAll': 'Xem tất cả',
    'footer.rights': 'Xây dựng với Astro & Tailwind CSS.',
  },
} as const;

export type Lang = keyof typeof ui;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function getLocalizedPath(pathname: string, targetLang: Lang): string {
  const cleanPath = pathname.replace(/^\/(en|vi)(\/|$)/, '/');
  if (targetLang === 'en') {
    return cleanPath === '' ? '/' : cleanPath;
  }
  return cleanPath === '/' ? '/vi' : `/vi${cleanPath}`;
}