export interface NewsItem {
  date: string;
  badge: { en: string; vi: string };
  text: { en: string; vi: string };
  link?: string;
}

export interface ActionLink {
  label: { en: string; vi: string };
  url: string;
  internal?: boolean; // true nếu là route nội bộ (/publications, /projects/...) để tự đổi theo EN/VI
}

export interface ExperienceItem {
  id: string; // dùng làm khóa tra cứu Modal (vd: 'aita-lab', 'heritage', 'aws-fcaj')
  role: { en: string; vi: string };
  organization: string;
  location: { en: string; vi: string };
  period: string;
  bullets: { en: string[]; vi: string[] };
  links?: ActionLink[];
  certificatePdf?: string;
}

export interface AwardItem {
  id: string; // dùng làm khóa tra cứu Modal (vd: 'resfes-2026')
  title: { en: string; vi: string };
  issuer: string;
  location: { en: string; vi: string };
  date: string;
  description: { en: string; vi: string };
  links?: ActionLink[];
  proofImages?: string[];
}

export const profileLinks = {
  scholar: 'https://scholar.google.com/citations?user=Jiz3Ey4AAAAJ&hl=vi',
  github: 'https://github.com/36JungKwan',
  linkedin: 'https://www.linkedin.com/in/quando2005/',
  email: 'mailto:dotrungquannt@gmail.com',
  cv1Page: '/resume-1page.pdf',
  cvFull: '/cv-full.pdf',
};

export const newsItems: NewsItem[] = [
  {
    date: 'Dec. 2026',
    badge: { en: 'Competition', vi: 'Cuộc thi' },
    text: {
      en: 'Completed MuleHunter AI for MoMo Tech Contest 2026 — a graph-assisted anti-money laundering system achieving 0.9913 ROC-AUC and 100% blind-test recall.',
      vi: 'Hoàn thiện MuleHunter AI cho MoMo Tech Contest 2026 — hệ thống phát hiện rửa tiền và tài khoản trung gian kết hợp đồ thị đạt 0.9913 ROC-AUC và 100% recall trên tập kiểm thử mù.',
    },
    link: '/projects',
  },
  {
    date: 'Nov. 2026',
    badge: { en: 'Publication', vi: 'Công bố' },
    text: {
      en: 'Two papers accepted at TAIMMA 2027: Multimodal Fusion of DNA & Protein Foundation Models (First Author) and Data-Centric UAV Power-Line Defect Detection (Co-Author).',
      vi: 'Hai bài báo được chấp nhận tại TAIMMA 2027: Hợp nhất đa phương thức DNA & Protein (Tác giả chính) và Benchmark hướng dữ liệu phát hiện lỗi đường dây điện qua UAV (Đồng tác giả).',
    },
    link: '/publications',
  },
  {
    date: 'Oct. 2026',
    badge: { en: 'Competition', vi: 'Cuộc thi' },
    text: {
      en: 'Built BlindtoBright for the Vietnam AI Talent Competition — a real-time bidirectional Vietnamese Sign Language & assistive AI system (< 380 ms latency, < $11 edge hardware).',
      vi: 'Phát triển BlindtoBright cho cuộc thi Vietnam AI Talent — hệ thống dịch ngôn ngữ ký hiệu tiếng Việt hai chiều thời gian thực (độ trễ < 380 ms, phần cứng biên < $11).',
    },
    link: '/projects',
  },
  {
    date: 'Aug. 2026',
    badge: { en: 'Startup', vi: 'Khởi nghiệp' },
    text: {
      en: 'Built and deployed INTER-VIET (interviet.site), an AI-powered CV intelligence and real-time voice mock-interview platform powered by WebRTC/WebSocket, OpenAI Realtime API, and Gemini Live.',
      vi: 'Phát triển và triển khai INTER-VIET (interviet.site), nền tảng khởi nghiệp phân tích CV và phỏng vấn thử AI giọng nói thời gian thực với WebRTC/WebSocket, OpenAI Realtime API và Gemini Live.',
    },
    link: '/projects',
  },
  {
    date: 'Aug. 2026',
    badge: { en: 'Award', vi: 'Giải thưởng' },
    text: {
      en: 'Won First Prize at Research Festival Summer 2026 (FPT University) for the V-FUSE Vietnamese speaker verification architecture.',
      vi: 'Đạt Giải Nhất tại Research Festival Summer 2026 (Đại học FPT) với kiến trúc nhận diện người nói tiếng Việt V-FUSE.',
    },
    link: '/experience',
  },
  {
    date: 'May – Oct. 2026',
    badge: { en: 'Publication', vi: 'Công bố' },
    text: {
      en: 'Published and presented HDS-ViSPSV (First Author) and IHNSplice at ATC 2026, V-FUSE at EAI FISAT 2026, and DNA Foundation Models Benchmark at ECTI-CON 2026.',
      vi: 'Công bố và báo cáo HDS-ViSPSV (Tác giả chính) và IHNSplice tại ATC 2026, V-FUSE tại EAI FISAT 2026 và Benchmark mô hình nền tảng DNA tại ECTI-CON 2026.',
    },
    link: '/publications',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'aita-lab',
    role: { en: 'AI Research Assistant', vi: 'Trợ lý Nghiên cứu AI' },
    organization: 'AiTA Lab, FPT University',
    location: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
    period: 'Dec. 2025 – Present',
    bullets: {
      en: [
        'Conducted multimodal representation learning research across genomic/protein foundation models (Nucleotide Transformer, ESM), dual-stream Vietnamese speaker verification, and data-centric UAV power-line defect detection.',
        'Designed reproducible PyTorch benchmarking, ablation, and fine-tuning pipelines under extreme class imbalance, varying context lengths, and edge inference constraints.',
        'Authored and co-authored 6 peer-reviewed papers accepted at TAIMMA 2027 (First Author & Co-Author), ATC 2026 (First Author & Co-Author), EAI FISAT 2026, and ECTI-CON 2026.',
      ],
      vi: [
        'Nghiên cứu học biểu diễn đa phương thức trên ba mảng: mô hình nền tảng DNA/protein (Nucleotide Transformer, ESM), nhận diện người nói tiếng Việt hai luồng và thị giác máy tính UAV.',
        'Xây dựng các pipeline huấn luyện, đánh giá và ablation chuẩn hóa bằng PyTorch dưới điều kiện mất cân bằng dữ liệu cực đoan và ràng buộc suy luận thiết bị biên.',
        'Tác giả chính và đồng tác giả của 6 bài báo khoa học được chấp nhận tại TAIMMA 2027, ATC 2026, EAI FISAT 2026 và ECTI-CON 2026.',
      ],
    },
    links: [
    {
      label: { en: 'AiTA Lab Members', vi: 'Thành viên AiTA Lab' },
      url: 'https://aita-lab.github.io/member/',
    },
    {
      label: { en: 'Publications', vi: 'Công bố khoa học' },
      url: '/publications',
      internal: true,
    },
  ],
  },
  {
    id: 'heritage-connection',
    role: { en: 'AI Engineer - Freelancer', vi: 'Kỹ sư AI (Freelancer)' },
    organization: 'Heritage Connection Project | GOVIETNAMEZE',
    location: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
    period: 'Feb. 2026 – Apr. 2026',
    bullets: {
      en: [
        'Architected a 3-agent streaming system with FastAPI, Qdrant, and Google Gemini for Vietnamese cultural knowledge management and personalized artisan digital twins.',
        'Built an OCR-backed Retrieval-Augmented Generation (RAG) pipeline for semantic retrieval over Vietnamese spirituality knowledge bases.',
        'Designed a PostgreSQL data layer with background workers for automated question routing, artisan profiles, and knowledge-base updates.',
      ],
      vi: [
        'Thiết kế hệ thống AI đa tác tử (3 agents) streaming với FastAPI, Qdrant và Google Gemini phục vụ quản trị tri thức văn hóa Việt Nam và bản sao số nghệ nhân.',
        'Xây dựng pipeline RAG tích hợp OCR để truy xuất ngữ nghĩa trên cơ sở tri thức văn hóa – tín ngưỡng.',
        'Thiết kế tầng dữ liệu PostgreSQL cùng các background worker tự động điều phối câu hỏi và cập nhật tri thức từ tương tác chuyên gia.',
      ],
    },
    links: [
    {
      label: { en: 'GoVietnameze', vi: 'Trang web công ty' },
      url: 'https://www.govietnameze.vn/',
    },
    {
      label: { en: 'Project Case Study', vi: 'Chi tiết Dự án' },
      url: '/projects/heritage-connection',
      internal: true,
    },
  ],
  },
  {
    id: 'aws-fcaj',
    role: { en: 'AI Engineer Intern', vi: 'Thực tập sinh Kỹ sư AI' },
    organization: 'AWS First Cloud AI Journey | Amazon Web Services',
    location: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
    period: 'Sep. 2025 – Dec. 2025',
    bullets: {
      en: [
        'Developed and deployed end-to-end serverless AI microservices on AWS for MapVibe, an AI-powered location discovery platform.',
        'Built a vector search engine using PostgreSQL (pgvector) and FastAPI to power context-aware RAG queries.',
        'Integrated AWS Lambda with Bedrock, Textract, and Rekognition for automated restaurant processing: semantic embeddings for 5,000+ venues, menu OCR, and image moderation.',
      ],
      vi: [
        'Phát triển và triển khai các microservice AI serverless trên hạ tầng AWS cho nền tảng khám phá địa điểm MapVibe.',
        'Xây dựng công cụ tìm kiếm vector với PostgreSQL (pgvector) và FastAPI phục vụ truy vấn RAG theo ngữ cảnh.',
        'Tích hợp AWS Lambda với Bedrock, Textract và Rekognition để tạo embedding cho hơn 5.000 nhà hàng, trích xuất thực đơn OCR và kiểm duyệt hình ảnh.',
      ],
    },
    links: [
    {
      label: { en: 'Program Website', vi: 'Trang chương trình' },
      url: 'https://www.pvpwork.com/',
    },
    {
      label: { en: 'MapVibe Case Study', vi: 'Dự án MapVibe' },
      url: '/projects/mapvibe',
      internal: true,
    },
  ],
  certificatePdf: '/experience/aws.pdf',
  },
];

export const education = {
  institution: 'FPT University',
  location: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
  degree: {
    en: 'Bachelor of Artificial Intelligence (GPA: 3.2/4.0)',
    vi: 'Cử nhân Trí tuệ Nhân tạo (GPA: 3.2/4.0)',
  },
  period: 'Aug. 2023 – Jan. 2027 (Expected)',
};

export const awards = [
  {
    id: 'resfes-2026',
    title: {
      en: 'First Prize — Research Festival Summer 2026',
      vi: 'Giải Nhất — Research Festival Summer 2026',
    },
    issuer: 'FPT University',
    location: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
    date: 'Aug. 2026',
    description: {
      en: 'Awarded for "V-FUSE", a dual-stream speaker verification architecture combining self-supervised speech embeddings (WavLM Base+) with ECAPA-TDNN acoustic features via dynamic non-linear gating.',
      vi: 'Trao cho công trình "V-FUSE" — kiến trúc nhận diện người nói hai luồng kết hợp biểu diễn tự giám sát (WavLM Base+) với đặc trưng âm học ECAPA-TDNN thông qua cơ chế cổng phi tuyến động.',
    },
    links: [
    {
      label: { en: 'Related Publications', vi: 'Bài báo liên quan' },
      url: '/publications',
      internal: true,
    },
  ],
  proofImages: [
    '/awards/resfes_su26_1.jpg',
    '/awards/resfes_su26_2.jpg',
  ],
  },
];

export const skillGroups = [
  {
    category: { en: 'Languages', vi: 'Ngôn ngữ lập trình' },
    items: ['Python', 'SQL', 'TypeScript', 'JavaScript'],
  },
  {
    category: { en: 'Frameworks & AI/ML', vi: 'Frameworks & AI/ML' },
    items: [
      'PyTorch',
      'FastAPI',
      'TensorFlow',
      'Scikit-learn',
      'LangChain / LangGraph',
      'Node.js',
      'Flask',
      'Streamlit',
      'PyQt',
    ],
  },
  {
    category: { en: 'Cloud, Databases & Developer Tools', vi: 'Cloud, CSDL & Công cụ' },
    items: [
      'AWS',
      'PostgreSQL (pgvector)',
      'Qdrant',
      'MySQL',
      'Docker',
      'Terraform',
      'Hugging Face',
      'Git / GitHub / GitLab',
      'Kaggle',
      'Claude Code',
      'Codex',
      'Copilot',
      'Antigravity',
    ],
  },
  {
    category: { en: 'Spoken Languages', vi: 'Ngoại ngữ' },
    items: ['English — IELTS 6.0 (Certified 2023)', 'Vietnamese (Native)'],
  },
];