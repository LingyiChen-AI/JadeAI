import { TEMPLATES, type Template } from '@/lib/constants';
import type { Locale } from '@/i18n/config';

export type TemplateCategory =
  | 'ats'
  | 'tech'
  | 'business'
  | 'creative'
  | 'academic'
  | 'international'
  | 'layout';

export interface TemplateCategoryInfo {
  id: TemplateCategory;
  nameEn: string;
  nameZh: string;
  descriptionEn: string;
  descriptionZh: string;
}

export const TEMPLATE_CATEGORIES: TemplateCategoryInfo[] = [
  {
    id: 'ats',
    nameEn: 'ATS & Classic',
    nameZh: 'ATS 与经典',
    descriptionEn: 'Clean, single-column and recruiter-approved layouts built to pass Applicant Tracking Systems.',
    descriptionZh: '高机筛通过率的单栏与经典排版，专为大厂 ATS 筛选系统优化。',
  },
  {
    id: 'tech',
    nameEn: 'Tech & Engineering',
    nameZh: '技术与研发',
    descriptionEn: 'Structured technical resume layouts highlighting stacks, architecture, and GitHub projects.',
    descriptionZh: '突出技术栈、系统架构与开源项目成果的程序员与工程师简历模板。',
  },
  {
    id: 'business',
    nameEn: 'Business & Finance',
    nameZh: '商业与金融',
    descriptionEn: 'Authoritative, results-driven templates tailored for finance, consulting, legal, and leadership roles.',
    descriptionZh: '沉稳干练的商务风格，适配金融、咨询、法务、高管与企业职能岗位。',
  },
  {
    id: 'creative',
    nameEn: 'Creative & Design',
    nameZh: '创意与设计',
    descriptionEn: 'Expressive visual resumes for UI/UX designers, marketers, media, and brand storytellers.',
    descriptionZh: '富有视觉张力的版式设计，适合 UI/UX 设计、品牌营销与内容创意岗位。',
  },
  {
    id: 'academic',
    nameEn: 'Academic & Specialized',
    nameZh: '学术与专业领域',
    descriptionEn: 'CV layouts designed for researchers, doctors, educators, scientists, and architects.',
    descriptionZh: '面向高校科研、医疗、教育、建筑与专业资格认证岗位的规范履历模板。',
  },
  {
    id: 'international',
    nameEn: 'Global & Cultural',
    nameZh: '国际与地域风格',
    descriptionEn: 'Regionally inspired formats including European CV, Swiss grid, Nordic, Berlin, and Japanese styles.',
    descriptionZh: '融合欧式、日式、瑞士网格、北欧极简等国际化视觉语言的跨国求职模板。',
  },
  {
    id: 'layout',
    nameEn: 'Modern Layouts',
    nameZh: '多元布局',
    descriptionEn: 'Two-column, sidebar, timeline, card, and modular layouts for high information density.',
    descriptionZh: '双栏、侧边栏、时间轴、卡片与模块化排版，兼顾信息密度与阅读节奏。',
  },
];

export interface TemplateSeoProfile {
  slug: Template;
  category: TemplateCategory;
  layout: 'single-column' | 'two-column' | 'modular';
  atsScore: 'High' | 'Standard';
  nameEn: string;
  nameZh: string;
  taglineEn: string;
  taglineZh: string;
  descriptionEn: string;
  descriptionZh: string;
  rolesEn: string[];
  rolesZh: string[];
  highlightsEn: string[];
  highlightsZh: string[];
  keywordsEn: string[];
  keywordsZh: string[];
}

export const TEMPLATE_SEO_MAP: Record<Template, TemplateSeoProfile> = {
  classic: {
    slug: 'classic',
    category: 'ats',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Classic',
    nameZh: '经典',
    taglineEn: 'Timeless single-column format trusted by recruiters across every industry',
    taglineZh: '经久不衰的单栏经典版式，通吃全行业与校招社招场景',
    descriptionEn:
      'A clean, traditional resume layout with clear section dividers and balanced typography. Built for effortless scanning by both human recruiters and ATS parsers.',
    descriptionZh:
      '结构严谨、层次分明的经典单栏简历模板。清晰的分隔线与克制的字号层级，确保 HR 6 秒快速抓重点，同时保证 ATS 系统零误差解析。',
    rolesEn: ['Generalist Roles', 'Operations Manager', 'Project Manager', 'Recent Graduates'],
    rolesZh: ['通用全行业岗位', '运营与项目管理', '应届生校招', '传统行业社招'],
    highlightsEn: [
      '100% ATS-safe single-column reading order',
      'Clean horizontal dividers for effortless section scanning',
      'Ideal density for both 1-page and 2-page resumes',
    ],
    highlightsZh: [
      '100% ATS 友好的单栏线性阅读流，机筛零错位',
      '简洁的横向分隔线，模块边界清晰利落',
      '完美兼容一页纸紧凑排版与两页详细履历',
    ],
    keywordsEn: ['classic resume template', 'traditional resume template free', 'ATS friendly classic CV'],
    keywordsZh: ['经典简历模板', '免费单栏简历模板', '校招通用简历模板'],
  },
  modern: {
    slug: 'modern',
    category: 'layout',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Modern',
    nameZh: '现代',
    taglineEn: 'Bold header accent paired with crisp contemporary typography',
    taglineZh: '深色主题页眉搭配现代网格排版，专业感与辨识度兼备',
    descriptionEn:
      'A modern resume template featuring a full-width branded header and crisp visual hierarchy that immediately grabs recruiter attention without sacrificing readability.',
    descriptionZh:
      '采用通栏质感页眉与现代无衬线字体搭配，视觉重点突出但不浮夸，是互联网、产品、科技与成长型企业求职者最受欢迎的主力模板之一。',
    rolesEn: ['Product Manager', 'Software Engineer', 'Growth Marketer', 'Business Analyst'],
    rolesZh: ['产品经理', '互联网研发', '增长运营', '商业数据分析师'],
    highlightsEn: [
      'Distinctive header banner that highlights your name and target title',
      'Balanced whitespace keeps dense experience readable',
      'Customizable brand accent color with one click',
    ],
    highlightsZh: [
      '高辨识度通栏页眉，第一眼锁定姓名与求职意向',
      '留白均衡，经历丰富时依然保持清爽呼吸感',
      '支持一键切换主题色与字号间距',
    ],
    keywordsEn: ['modern resume template', 'free modern CV template PDF', 'tech product manager resume'],
    keywordsZh: ['现代简历模板', '互联网产品经理简历模板', '免费高清PDF简历'],
  },
  minimal: {
    slug: 'minimal',
    category: 'ats',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Minimal',
    nameZh: '极简',
    taglineEn: 'Distraction-free minimalist design where your achievements take center stage',
    taglineZh: '去繁就简的极简留白设计，让核心经历与数据成果成为唯一主角',
    descriptionEn:
      'Stripped of visual clutter, this minimalist resume template relies on refined spacing and typography to project senior-level clarity and confidence.',
    descriptionZh:
      '去除冗余装饰线与色块，依靠精准的字距、行距与对齐秩序营造高级感，非常适合资深工程师、设计师、咨询顾问和注重克制审美的求职者。',
    rolesEn: ['Senior Engineer', 'Product Designer', 'Strategy Lead', 'Researcher'],
    rolesZh: ['资深工程师', '产品/交互设计师', '战略与商业分析', '高年资专业人才'],
    highlightsEn: [
      'Ultra-clean typography with zero visual noise',
      'High ATS compatibility and crisp black-and-white print output',
      'Effortlessly scales to Smart One-Page PDF export',
    ],
    highlightsZh: [
      '极致克制的排版语言，打印与电子阅览均显质感',
      '极高 ATS 兼容性，黑白打印同样清晰锐利',
      '搭配智能一页 PDF 导出效果极佳',
    ],
    keywordsEn: ['minimalist resume template', 'simple clean resume template', 'minimal CV free download'],
    keywordsZh: ['极简简历模板', '简约高级简历模板', '一页纸极简简历'],
  },
  professional: {
    slug: 'professional',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Professional',
    nameZh: '专业',
    taglineEn: 'Polished corporate-ready resume engineered for competitive hiring pipelines',
    taglineZh: '规范干练的职场专业模板，适配大厂社招、外企与正规企业投递',
    descriptionEn:
      'A refined professional layout balancing structured section headers, crisp date alignment, and generous content space for measurable career achievements.',
    descriptionZh:
      '以标准职场阅读习惯为核心打造，起止时间右对齐、要点层级清晰，非常适合展示连续晋升轨迹与量化业务指标。',
    rolesEn: ['Account Executive', 'Operations Lead', 'HR Business Partner', 'Supply Chain Manager'],
    rolesZh: ['职场社招全岗位', '大客户销售/BD', 'HRBP 与职能管理', '供应链与项目总监'],
    highlightsEn: [
      'Recruiter-friendly right-aligned dates and clear role headers',
      'Strong visual polish suitable for Fortune 500 applications',
      'Clean DOCX and PDF export fidelity',
    ],
    highlightsZh: [
      '时间轴右对齐、公司与职位主次分明，阅览效率极高',
      '沉稳大气，适配世界 500 强与大型上市公司投递',
      '同时支持高保真 PDF 与 Word DOCX 导出',
    ],
    keywordsEn: ['professional resume template', 'corporate CV template free', 'best resume format 2026'],
    keywordsZh: ['专业职场简历模板', '社招简历模板免费', '外企标准简历模板'],
  },
  'two-column': {
    slug: 'two-column',
    category: 'layout',
    layout: 'two-column',
    atsScore: 'Standard',
    nameEn: 'Two-Column',
    nameZh: '双栏',
    taglineEn: 'High-contrast dark sidebar paired with a spacious main career column',
    taglineZh: '深色侧边栏 + 宽敞主内容区，一页纸轻松容纳丰富技能与经历',
    descriptionEn:
      'A sleek two-column resume placing contact details, skills, languages, and certifications in a structured dark sidebar while dedicating the main column to work impact.',
    descriptionZh:
      '经典左右双栏结构：左侧深色信息栏集中呈现联系方式、技能标签、语言与证书，右侧主栏完整铺陈工作与项目经历，空间利用率拉满。',
    rolesEn: ['Full-Stack Developer', 'UI/UX Designer', 'Digital Marketer', 'Project Coordinator'],
    rolesZh: ['全栈/前端工程师', 'UI/UX 设计师', '数字营销与运营', '内容密集型求职者'],
    highlightsEn: [
      'Fits 30% more structured information cleanly on a single page',
      'Dedicated sidebar keeps skills and contact details always visible',
      'Strong visual contrast that stands out in resume stacks',
    ],
    highlightsZh: [
      '单页信息承载量提升约 30%，告别内容溢出到第二页',
      '核心技能与联系方式常驻侧栏，HR 一眼即可抓取',
      '深浅撞色高级感强，在成百份简历中脱颖而出',
    ],
    keywordsEn: ['two column resume template', 'sidebar resume template free', 'one page two column CV'],
    keywordsZh: ['双栏简历模板', '左右分栏简历模板免费', '深色侧边栏简历'],
  },
  creative: {
    slug: 'creative',
    category: 'creative',
    layout: 'single-column',
    atsScore: 'Standard',
    nameEn: 'Creative',
    nameZh: '创意',
    taglineEn: 'Vibrant gradient header and expressive styling for creative professionals',
    taglineZh: '鲜明渐变页眉与灵动视觉细节，为设计与创意人才注入个人风格',
    descriptionEn:
      'Designed to showcase personality alongside professionalism, this creative template combines energetic color accents with clean, readable content blocks.',
    descriptionZh:
      '在保持信息清晰可读的前提下融入现代渐变色彩与视觉点缀，适合需要展现审美敏锐度与品牌调性的设计师、策划与新媒体从业者。',
    rolesEn: ['Brand Designer', 'Creative Director', 'Content Strategist', 'Social Media Manager'],
    rolesZh: ['品牌/视觉设计师', '创意策划', '新媒体与内容运营', '市场营销专家'],
    highlightsEn: [
      'Eye-catching accent header without overwhelming your content',
      'Ideal showcase for portfolio links and QR codes',
      'Customizable accent palette to match your personal brand',
    ],
    highlightsZh: [
      '亮眼但不喧宾夺主的色彩页眉，彰显个人审美调性',
      '支持嵌入作品集链接与二维码，HR 扫码直达作品',
      '支持自由自定义主色调，匹配你的个人品牌色',
    ],
    keywordsEn: ['creative resume template', 'graphic designer resume template', 'colorful modern CV'],
    keywordsZh: ['创意简历模板', '设计师简历模板', '新媒体运营简历模板'],
  },
  ats: {
    slug: 'ats',
    category: 'ats',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'ATS',
    nameZh: 'ATS 专用',
    taglineEn: 'Purpose-built ATS resume template engineered for maximum parser accuracy',
    taglineZh: '专为 ATS 招聘机筛系统打造的零障碍标准模板，最大化初筛通过率',
    descriptionEn:
      'Engineered strictly around Applicant Tracking System best practices—standard headings, zero complex tables or graphics, pure selectable text, and crisp keyword hierarchy.',
    descriptionZh:
      '严格遵循国内外主流 ATS（Workday、Greenhouse、Lever、北森、Moka 等）解析规范：纯单栏、无遮挡图形、标准模块标题，配合 JadeAI 内置 JD 匹配分析，让你的简历轻松通过自动筛选。',
    rolesEn: ['Big Tech Applicants', 'Software Engineers', 'Overseas Job Seekers', 'Finance & Consulting'],
    rolesZh: ['海投大厂与外企', '北美/欧洲海外求职', '程序员与算法岗', '管培生与金融校招'],
    highlightsEn: [
      '99%+ ATS parsing accuracy across Workday, Greenhouse, and Lever',
      'Standard section labels and clean bullet formatting',
      'Pairs directly with JadeAI built-in JD Keyword Match Analyzer',
    ],
    highlightsZh: [
      '全面适配 Workday / Greenhouse / 北森 / Moka 等主流机筛系统',
      '标准模块命名 + 规范要点列表，文本 100% 可选可提取',
      '搭配 JadeAI 内置 JD 关键词匹配分析，一键补齐缺失关键词',
    ],
    keywordsEn: ['ATS resume template free', 'ATS friendly resume builder', 'best ATS CV template 2026'],
    keywordsZh: ['ATS简历模板', 'ATS友好简历免费下载', '外企机筛通过率高简历模板'],
  },
  academic: {
    slug: 'academic',
    category: 'academic',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Academic',
    nameZh: '学术',
    taglineEn: 'Scholarly CV format tailored for research, publications, grants, and faculty roles',
    taglineZh: '严谨规范的学术履历（Academic CV）模板，适合硕博申请、科研与教职',
    descriptionEn:
      'A classic academic CV layout inspired by LaTeX scholarship conventions—ideal for showcasing education, publications, research experience, honors, and teaching.',
    descriptionZh:
      '借鉴经典 LaTeX 学术排版规范，重点突出教育背景、科研项目、论文发表、学术荣誉与奖学金，适配留学套磁、博士申请、研究院与高校教职。',
    rolesEn: ['PhD Applicants', 'Postdoctoral Researchers', 'University Faculty', 'R&D Scientists'],
    rolesZh: ['硕博留学申请', '高校教职与博士后', '科研院所研究员', '实验室算法科学家'],
    highlightsEn: [
      'LaTeX-inspired academic typography without writing code',
      'Supports multi-page CVs with publications and custom sections',
      'High-precision PDF output suitable for admissions committees',
    ],
    highlightsZh: [
      '无需写 LaTeX 代码即可拥有同等严谨度的学术排版',
      '支持自定义论文发表、科研课题与助教经历模块',
      '支持多页高清导出，完美适配留学网申系统',
    ],
    keywordsEn: ['academic CV template', 'PhD resume template', 'research CV template free'],
    keywordsZh: ['学术CV模板', '留学申请简历模板', '博士申请学术简历'],
  },
  elegant: {
    slug: 'elegant',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Elegant',
    nameZh: '优雅',
    taglineEn: 'Refined serif accents and graceful spacing for understated sophistication',
    taglineZh: '典雅衬线细节与舒展留白，呈现从容高级的个人职场气质',
    descriptionEn:
      'Combines tasteful editorial typography with structured content sections, delivering an elevated look for senior professionals, luxury, PR, and leadership candidates.',
    descriptionZh:
      '融合杂志编辑部般的优雅字型节奏与职场规范结构，克制而富有品位，非常适合品牌公关、咨询顾问、高管助理、奢侈品及人文管理方向。',
    rolesEn: ['PR & Communications', 'Luxury Retail Management', 'Executive Assistant', 'Editorial Lead'],
    rolesZh: ['品牌公关与传播', '高端零售与奢侈品', '高管助理与行政管理', '文化出版与编辑'],
    highlightsEn: [
      'Editorial-grade typography and graceful visual rhythm',
      'Clean single-column readability with high ATS compatibility',
      'Stands out subtly without loud graphics',
    ],
    highlightsZh: [
      '优雅克制的排版细节，展现高阶专业审美',
      '单栏流畅阅读体验，兼顾高 ATS 解析度',
      '告别花哨模板，以质感取胜',
    ],
    keywordsEn: ['elegant resume template', 'classy CV template free', 'refined resume layout'],
    keywordsZh: ['优雅简历模板', '高级感简历模板', '公关品牌简历模板'],
  },
  executive: {
    slug: 'executive',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Executive',
    nameZh: '高管',
    taglineEn: 'Commanding leadership layout built for Directors, VPs, and C-Suite candidates',
    taglineZh: '沉稳权威的管理层简历模板，突出战略视野、团队规模与商业结果',
    descriptionEn:
      'An authoritative executive resume design featuring a bold dark header and structured summary section designed to spotlight P&L ownership, strategy, and leadership scale.',
    descriptionZh:
      '专为总监、VP、合伙人与资深管理者打造。深色沉稳页眉配合醒目的核心管理摘要区，第一时间传递你的业务盘子、团队体量与关键战绩。',
    rolesEn: ['VP / Director', 'C-Suite Executive', 'General Manager', 'Head of Product / Engineering'],
    rolesZh: ['技术/产品总监', '公司高管/VP', '事业部负责人', '资深项目与团队管理者'],
    highlightsEn: [
      'Executive summary front-and-center for board-level positioning',
      'Strong gravitas with restrained dark header tones',
      'Structured layout ideal for 10+ years of leadership history',
    ],
    highlightsZh: [
      '首屏强化核心管理概述，凸显战略与业务结果',
      '深色系稳重基调，契合中高层猎头与高管面试场景',
      '支持清晰收纳 10 年以上管理与多段履历',
    ],
    keywordsEn: ['executive resume template', 'director CV template', 'VP leadership resume free'],
    keywordsZh: ['高管简历模板', '总监管理层简历', '猎头推荐简历模板'],
  },
  developer: {
    slug: 'developer',
    category: 'tech',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Developer',
    nameZh: '开发者',
    taglineEn: 'Tech-forward resume built for software engineers, DevOps, and full-stack builders',
    taglineZh: '为程序员量身定制的研发简历模板，清晰展示技术栈、架构与 GitHub 项目',
    descriptionEn:
      'Tailored for software developers with clean skill categorization, prominent GitHub/portfolio metadata, and structured project impact blocks.',
    descriptionZh:
      '针对软件工程师阅读习惯深度优化：分类技能矩阵、GitHub/技术博客直达信息、项目技术栈标签与量化性能指标一目了然，技术面试官一看就懂。',
    rolesEn: ['Software Engineer', 'Full-Stack Developer', 'Frontend / Backend Engineer', 'DevOps / SRE'],
    rolesZh: ['全栈开发工程师', '前端/后端工程师', '云原生与 DevOps', 'AI 应用开发工程师'],
    highlightsEn: [
      'Dedicated technical skills matrix & GitHub project showcase',
      'ATS-friendly single-column structure loved by tech recruiters',
      'Clean typography for code terms, metrics, and architecture highlights',
    ],
    highlightsZh: [
      '内置技能分类展示与 GitHub 开源项目专属模块',
      '技术面试官与 ATS 均高度认可的清晰工程排版',
      '中英混排友好，技术专有名词与性能指标醒目易读',
    ],
    keywordsEn: ['software engineer resume template', 'developer resume template free', 'programmer CV PDF'],
    keywordsZh: ['程序员简历模板', '软件工程师简历模板免费', '前端后端开发简历'],
  },
  designer: {
    slug: 'designer',
    category: 'creative',
    layout: 'single-column',
    atsScore: 'Standard',
    nameEn: 'Designer',
    nameZh: '设计师',
    taglineEn: 'Grid-conscious visual layout crafted for UI/UX, product, and visual designers',
    taglineZh: '讲究网格比例与视觉呼吸感的设计师专属简历，展示审美即展示实力',
    descriptionEn:
      'A design-forward template with balanced negative space, crisp typographic hierarchy, and clean portfolio integration for modern digital designers.',
    descriptionZh:
      '注重留白比例、色彩克制与排版网格的现代设计风格，帮你把作品集链接、设计系统成果与跨团队协作影响力呈现得干净利落。',
    rolesEn: ['UI/UX Designer', 'Product Designer', 'Interaction Designer', 'Visual Designer'],
    rolesZh: ['UI/UX 设计师', '产品体验设计师', '交互设计师', '视觉与品牌设计师'],
    highlightsEn: [
      'Clean grid alignment that demonstrates design craft immediately',
      'Easy QR code & portfolio URL integration',
      'Flexible accent color customization',
    ],
    highlightsZh: [
      '精准网格与字体比例，简历本身就是你的第一份设计作品',
      '轻松添加在线作品集二维码与个人主页链接',
      '支持自定义主题配色，贴合个人作品集视觉风格',
    ],
    keywordsEn: ['UX designer resume template', 'UI designer CV template free', 'product designer resume'],
    keywordsZh: ['UI设计师简历模板', 'UX交互设计师简历', '产品设计师简历免费'],
  },
  startup: {
    slug: 'startup',
    category: 'tech',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Startup',
    nameZh: '创业风格',
    taglineEn: 'Energetic, impact-first template made for fast-moving startups and builders',
    taglineZh: '锐利明快的初创科技风格，突出 0 到 1 落地能力与业务增长战绩',
    descriptionEn:
      'A crisp, contemporary resume built for startup generalists, founding engineers, and growth operators who want to highlight ownership and velocity.',
    descriptionZh:
      '告别呆板传统框架，用更具活力的顶部视觉与紧凑结果导向排版，快速展示你在高速变化环境下的多面手能力与核心增量产出。',
    rolesEn: ['Founding Engineer', 'Growth Lead', 'Product Builder', 'Startup Operations'],
    rolesZh: ['初创公司核心研发', '增长黑客与用户运营', 'AI 创业团队全能岗', '早期产品经理'],
    highlightsEn: [
      'Impact-first hierarchy tailored for founders and hiring managers',
      'Modern energetic header with clean scannable bullets',
      'Fast to customize for multiple startup roles',
    ],
    highlightsZh: [
      '结果导向信息层级，契合创始人与业务一号位阅读习惯',
      '现代活力页眉配合精炼要点，直击业务产出',
      '适合快速针对不同创业团队微调投递',
    ],
    keywordsEn: ['startup resume template', 'tech startup CV free', 'founding engineer resume'],
    keywordsZh: ['创业公司简历模板', '互联网增长运营简历', '科技新锐简历模板'],
  },
  formal: {
    slug: 'formal',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Formal',
    nameZh: '正式',
    taglineEn: 'Conservative, dignified layout for government, banking, and traditional enterprises',
    taglineZh: '庄重严谨的正式公文级排版，适配国企、央企、银行与体制内求职',
    descriptionEn:
      'A strictly formal, symmetrical resume design adhering to conservative institutional standards with impeccable alignment and zero distracting ornaments.',
    descriptionZh:
      '版式端庄稳重、对称工整，完全贴合国企央企、政策性银行、大型制造与政务机构对正式履历的审美与格式要求。',
    rolesEn: ['Banking & Insurance', 'State-Owned Enterprises', 'Public Sector', 'Corporate Compliance'],
    rolesZh: ['国企/央企应聘', '银行与保险机构', '事业单位与政务', '风控与合规岗位'],
    highlightsEn: [
      'Conservative, institutional-grade formatting',
      'Supports detailed personal info fields cleanly',
      'Maximum print clarity and ATS reliability',
    ],
    highlightsZh: [
      '端庄正式的传统规范排版，稳重大方不出错',
      '原生支持年龄、政治面貌、籍贯等国内正式简历字段',
      '黑白打印效果极佳，兼容网申与线下纸质面试',
    ],
    keywordsEn: ['formal resume template', 'banking resume template free', 'conservative CV layout'],
    keywordsZh: ['正式简历模板', '国企央企简历模板', '银行求职简历模板免费'],
  },
  infographic: {
    slug: 'infographic',
    category: 'creative',
    layout: 'modular',
    atsScore: 'Standard',
    nameEn: 'Infographic',
    nameZh: '信息图',
    taglineEn: 'Visual-first layout turning skills and milestones into scannable graphics',
    taglineZh: '视觉化信息图简历，将技能标签与关键履历转化为直观亮点模块',
    descriptionEn:
      'Transforms standard resume data into engaging visual blocks and structured badges—great for marketing, analytics storytelling, and portfolio presentations.',
    descriptionZh:
      '通过清晰的色块分区与视觉化技能展示，让枯燥的文字履历变得生动直观，特别适合市场营销、数据可视化、新媒体与创意展示类岗位。',
    rolesEn: ['Marketing Specialist', 'Data Storyteller', 'Social Media Strategist', 'Event Planner'],
    rolesZh: ['市场推广与活动策划', '数据可视化分析师', '社交媒体运营', '创意展示型岗位'],
    highlightsEn: [
      'High visual engagement for human reviewers',
      'Structured visual badges highlight top competencies',
      'Clean PDF rendering preserves every graphic element',
    ],
    highlightsZh: [
      '高视觉记忆点，在人工初筛阶段迅速抓住眼球',
      '模块化徽章布局，核心技能与荣誉亮点一目了然',
      '高清矢量 PDF 导出，视觉细节分毫不差',
    ],
    keywordsEn: ['infographic resume template', 'visual resume builder free', 'marketing CV template'],
    keywordsZh: ['信息图简历模板', '可视化简历模板', '市场营销创意简历'],
  },
  compact: {
    slug: 'compact',
    category: 'ats',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Compact',
    nameZh: '紧凑',
    taglineEn: 'High-density one-page resume layout for rich careers that refuse to spill over',
    taglineZh: '高密度一页纸紧凑模板，轻松收纳多段大厂实习与丰富项目经历',
    descriptionEn:
      'Carefully tuned margins, line height, and typography maximize usable page area so experienced professionals can fit comprehensive credentials onto a single crisp page.',
    descriptionZh:
      '通过精细调校页边距、行间距与模块密度，在不显拥挤的前提下显著提升单页信息容量，告别“两页太散、一页放不下”的尴尬。',
    rolesEn: ['Experienced Engineers', 'MBA / Finance Applicants', 'Multi-Internship Students', 'Consultants'],
    rolesZh: ['多段实习应届生', '资深技术/产品社招', '金融与咨询求职', '一页纸简历刚需人群'],
    highlightsEn: [
      'Optimized spacing fits 4+ roles cleanly on one page',
      'Strict ATS-friendly single-column layout',
      'Pairs seamlessly with Smart One-Page PDF export',
    ],
    highlightsZh: [
      '高空间利用率，单页可清晰展示 4 段以上核心经历',
      '纯正单栏结构，高密度同时保持高 ATS 通过率',
      '与智能一页 PDF 导出天生绝配',
    ],
    keywordsEn: ['one page compact resume template', 'dense resume template free', 'high density ATS CV'],
    keywordsZh: ['紧凑一页简历模板', '高密度单页简历', '多实习经验简历模板'],
  },
  euro: {
    slug: 'euro',
    category: 'international',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Euro CV',
    nameZh: '欧式',
    taglineEn: 'European-style structured CV layout tailored for EU & international applications',
    taglineZh: '参照欧洲主流求职规范打造的欧式简历，适合投递欧洲及跨国企业',
    descriptionEn:
      'Inspired by modern European CV standards with clean left-column date/label alignment and crisp multilingual support for international job applications.',
    descriptionZh:
      '采用欧洲职场偏爱的清晰结构与规范栏位对齐，支持展示多语言能力（CEFR 等级）与国际教育背景，非常适合申请欧洲工作签证及跨国公司岗位。',
    rolesEn: ['EU Job Applicants', 'International Relocators', 'Multilingual Professionals', 'Global Tech'],
    rolesZh: ['欧洲岗位与润欧求职', '跨国企业外派/远程', '多语种复合人才', '欧洲留学实习申请'],
    highlightsEn: [
      'Familiar European structure for recruiters across DE, NL, FR, UK, and SE',
      'Clean layout for multilingual proficiency and work authorization',
      'Built-in AI translation for instant EN/DE/FR/ZH versions',
    ],
    highlightsZh: [
      '贴合德、荷、法、英、北欧等地招聘官阅读习惯',
      '清晰呈现多语言等级、跨国背景与技能资质',
      '配合内置 AI 翻译，一键生成多语种欧洲投递版本',
    ],
    keywordsEn: ['European CV template', 'Europass modern alternative', 'EU job resume template free'],
    keywordsZh: ['欧式简历模板', '欧洲求职CV模板', '外企跨国英文简历'],
  },
  clean: {
    slug: 'clean',
    category: 'ats',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Clean',
    nameZh: '清新',
    taglineEn: 'Airy, approachable layout with crystal-clear hierarchy and effortless readability',
    taglineZh: '清爽通透的现代阅读体验，线条轻盈，全行业百搭不挑人',
    descriptionEn:
      'A fresh, open layout using subtle dividers and balanced whitespace to make every bullet point easy on the eyes during rapid recruiter screening.',
    descriptionZh:
      '柔和清爽的视觉层次搭配恰到好处的留白，既没有传统简历的沉闷感，又不会因过度设计分散注意力，是全年龄段与全行业的稳妥优选。',
    rolesEn: ['Customer Success', 'Product Operations', 'Healthcare Admin', 'University Graduates'],
    rolesZh: ['产品与用户运营', '客户成功与服务', '高校毕业生', '全行业通用求职'],
    highlightsEn: [
      'Light, refreshing visual balance with strong contrast',
      'Zero clutter for fast 6-second recruiter scans',
      '100% ATS-safe text hierarchy',
    ],
    highlightsZh: [
      '视觉清爽舒适，大幅降低 HR 长时间审阅疲劳感',
      '重点一目了然，结构层次清晰自然',
      '完全兼容各类 ATS 机筛与 PDF 文本解析',
    ],
    keywordsEn: ['clean resume template', 'fresh simple resume free', 'easy to read CV template'],
    keywordsZh: ['清新简约简历模板', '干净百搭简历模板', '免费在线简历制作'],
  },
  bold: {
    slug: 'bold',
    category: 'creative',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Bold',
    nameZh: '醒目',
    taglineEn: 'High-impact typography and strong contrast built to command immediate attention',
    taglineZh: '大字号高对比醒目版式，气场十足，迅速建立第一眼记忆点',
    descriptionEn:
      'Uses confident typographic scale and strong section headings so hiring managers instantly lock onto your career trajectory and headline achievements.',
    descriptionZh:
      '通过极具张力的标题字重与清晰对比色，在第一秒钟传达自信与专业气场，适合销售冠军、市场总监、增长负责人与创意管理者。',
    rolesEn: ['Sales Leadership', 'Brand Marketing', 'Creative Producer', 'Business Development'],
    rolesZh: ['销售与大客户拓展', '市场品牌负责人', '增长与商业化', '项目攻坚负责人'],
    highlightsEn: [
      'Commanding header typography that stands out immediately',
      'High contrast maintains crisp readability in PDF and print',
      'Single-column structure keeps ATS compatibility intact',
    ],
    highlightsZh: [
      '强势吸睛的标题排版，显著提升简历打开后的停留时长',
      '高对比度呈现，电子屏与纸质打印都锐利醒目',
      '单栏逻辑，兼具视觉冲击力与 ATS 解析稳定性',
    ],
    keywordsEn: ['bold resume template', 'standout resume template free', 'modern bold CV'],
    keywordsZh: ['醒目简历模板', '高辨识度简历模板', '销售市场简历模板'],
  },
  timeline: {
    slug: 'timeline',
    category: 'layout',
    layout: 'single-column',
    atsScore: 'Standard',
    nameEn: 'Timeline',
    nameZh: '时间轴',
    taglineEn: 'Visual career timeline showcasing clear progression, promotions, and milestones',
    taglineZh: '优雅的纵向时间轴排版，直观呈现职业成长轨迹与晋升里程碑',
    descriptionEn:
      'Connects your career history and education along a sleek vertical timeline, making career progression and continuity immediately obvious at a glance.',
    descriptionZh:
      '以清晰的纵向时间轴串联每一段工作与教育经历，让面试官一眼看清你的成长斜率、晋升节奏与行业深耕年限。',
    rolesEn: ['Career Progression Candidates', 'Product Managers', 'Consultants', 'Project Managers'],
    rolesZh: ['持续晋升社招人才', '产品与项目经理', '资深顾问', '履历连贯性强的求职者'],
    highlightsEn: [
      'Visual timeline makes career growth immediately scannable',
      'Highlights promotions and continuous tenure cleanly',
      'Balanced visual elegance with crisp bullet structure',
    ],
    highlightsZh: [
      '时间节点直观串联，清晰凸显职业跃迁路径',
      '非常适合履历连贯、有明确晋升节点的求职者',
      '视觉精致有序，阅读引导性强',
    ],
    keywordsEn: ['timeline resume template', 'chronological visual CV', 'career timeline resume free'],
    keywordsZh: ['时间轴简历模板', '职业发展简历模板', '精美时间线简历'],
  },
  nordic: {
    slug: 'nordic',
    category: 'international',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Nordic',
    nameZh: '北欧',
    taglineEn: 'Scandinavian minimalist clarity with calm proportions and refined restraint',
    taglineZh: '北欧极简美学排版，比例克制优雅，尽显高级冷静的审美格调',
    descriptionEn:
      'Inspired by Scandinavian design principles—generous margins, calm neutral accents, and effortless typographic poise for modern global professionals.',
    descriptionZh:
      '源自北欧设计的克制与实用主义：宽裕舒适的留白、柔和低饱和度点缀与严谨对齐，非常适合设计、科技、建筑及海外英语岗位投递。',
    rolesEn: ['Product Designers', 'Tech Leads', 'Nordic / EU Applicants', 'Architects'],
    rolesZh: ['产品与体验设计', '海外科技/北欧岗位', '建筑与工业设计', '追求高级审美的职场人'],
    highlightsEn: [
      'Scandinavian minimalism with calm visual balance',
      'Crisp hierarchy that feels effortless and modern',
      'ATS-friendly linear reading flow',
    ],
    highlightsZh: [
      '极具辨识度的北欧极简美学，质感出众',
      '字距行距舒展自然，阅读毫无压迫感',
      '单栏线性结构，兼顾美观与机筛兼容性',
    ],
    keywordsEn: ['Nordic resume template', 'Scandinavian minimalist CV', 'clean European resume'],
    keywordsZh: ['北欧风简历模板', '北欧极简简历', '高审美英文简历模板'],
  },
  corporate: {
    slug: 'corporate',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Corporate',
    nameZh: '企业商务',
    taglineEn: 'Structured enterprise layout engineered for Fortune 500 and multinational hiring',
    taglineZh: '标准大企业商务风简历，稳重专业，适配 500 强、外企与集团职能岗',
    descriptionEn:
      'A crisp corporate header paired with disciplined typography built for large enterprise environments where clarity, reliability, and polish matter most.',
    descriptionZh:
      '以成熟大型企业招聘偏好为基准打造，配色沉稳、模块边界分明，能高效传递你的组织协作能力、合规意识与大型项目交付经验。',
    rolesEn: ['Enterprise Sales', 'Corporate Finance', 'HR & Administration', 'Operations Management'],
    rolesZh: ['500强企业社招', '大客户销售与商务', '财务/法务/人力', '大型企业运营管理'],
    highlightsEn: [
      'Authoritative enterprise header and structured section bars',
      'Built for Fortune 500 and global corporate ATS workflows',
      'Clean presentation for multi-department experience',
    ],
    highlightsZh: [
      '稳重大气的商务页眉与清晰模块导览条',
      '适配大型企业与外企主流网申 ATS 流程',
      '条理清晰，轻松呈现跨部门大型项目履历',
    ],
    keywordsEn: ['corporate resume template', 'Fortune 500 CV template', 'business resume PDF free'],
    keywordsZh: ['商务简历模板', '500强外企简历模板', '企业职能简历免费'],
  },
  consultant: {
    slug: 'consultant',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Consultant',
    nameZh: '咨询顾问',
    taglineEn: 'MBB-inspired structured resume built for strategy consulting and case-driven roles',
    taglineZh: '参照顶尖管理咨询标准打造，严密金字塔结构突出量化商业影响',
    descriptionEn:
      'Follows top-tier strategy consulting formatting conventions: crisp single-column density, stark clarity, and scannable impact bullets built around numbers and outcomes.',
    descriptionZh:
      '遵循 MBB 等顶尖咨询公司简历范式：高度凝练、逻辑严密、极致克制，天然引导你用数据、增长率与商业 ROI 讲好每一段项目故事。',
    rolesEn: ['Management Consultant', 'Strategy & Operations', 'Business Analyst', 'Corporate Strategy'],
    rolesZh: ['管理咨询顾问（MBB/四大）', '企业战略与战投', '商业分析（BA）', '数字化转型顾问'],
    highlightsEn: [
      'MBB & Big 4 inspired formatting standard',
      'Optimized for quantified metric-driven bullet points',
      '100% ATS-ready single-column structure',
    ],
    highlightsZh: [
      '对标 MBB 与四大咨询高标准简历格式',
      '突出量化成果与结构化商业分析逻辑',
      '纯单栏零干扰，高通过率通过名企机筛',
    ],
    keywordsEn: ['consulting resume template', 'McKinsey BCG Bain resume format', 'strategy consultant CV'],
    keywordsZh: ['咨询简历模板', 'MBB四大简历模板', '商业分析简历免费'],
  },
  finance: {
    slug: 'finance',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Finance',
    nameZh: '金融投行',
    taglineEn: 'Wall Street-inspired disciplined format for investment banking, PE/VC, and quant roles',
    taglineZh: '华尔街投行风格简历模板，严谨精干，适配券商、PE/VC、基金与财务',
    descriptionEn:
      'A crisp, authoritative finance resume emphasizing deal sheets, quantitative performance, certifications (CFA/CPA), and prestigious academic credentials.',
    descriptionZh:
      '贴合国内外投行、券商、私募、公募及财务总监岗位的严苛审美，清晰呈现交易项目、资产管理规模、GPA 与 CFA/CPA 等核心资质。',
    rolesEn: ['Investment Banking', 'Private Equity / VC', 'Quantitative Analyst', 'Corporate Finance / CPA'],
    rolesZh: ['投行/券商 IBD', 'PE/VC 与行研', '量化金融与风控', '财务分析/CPA/CFA'],
    highlightsEn: [
      'Disciplined Wall Street style trusted by finance recruiters',
      'Clean layout for deals, metrics, GPA, and CFA/CPA certifications',
      'Crisp single-page density with top-tier ATS accuracy',
    ],
    highlightsZh: [
      '专业严谨的投行金融排版规范，深受金融 HR 认可',
      '清晰呈现交易金额、业绩指标与 CFA/CPA 证书',
      '高密度单页呈现，完美契合金融秋招与社招',
    ],
    keywordsEn: ['finance resume template', 'investment banking resume template', 'Wall Street CV free'],
    keywordsZh: ['金融简历模板', '投行券商简历模板', '财务会计简历免费'],
  },
  medical: {
    slug: 'medical',
    category: 'academic',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Medical',
    nameZh: '医疗健康',
    taglineEn: 'Structured clinical and healthcare resume highlighting licenses, rotations, and care',
    taglineZh: '面向医疗、临床与大健康行业的规范履历模板，清晰呈现执业资格与临床经验',
    descriptionEn:
      'Built for physicians, nurses, pharmacists, and biotech specialists—featuring clean visibility for licenses, clinical rotations, certifications, and research.',
    descriptionZh:
      '专为临床医生、护理专家、药师、生物医药研发与医疗器械人才设计，将执业资质、科室轮转、科研成果与临床经验有条理地呈现出来。',
    rolesEn: ['Physician / Resident', 'Registered Nurse', 'Clinical Researcher', 'Biotech / Pharma Specialist'],
    rolesZh: ['临床医生与规培', '护理与医疗管理', '医药研发/CRA/CRC', '医疗器械与大健康'],
    highlightsEn: [
      'Clear prominence for medical licenses and board certifications',
      'Calm, trustworthy clinical aesthetic',
      'ATS-friendly structure for hospital and pharma portals',
    ],
    highlightsZh: [
      '执业资格证书、职称与临床科室经验清晰醒目',
      '沉稳可信赖的专业医疗视觉气质',
      '适配医院、药企及生物科技公司网申系统',
    ],
    keywordsEn: ['medical resume template', 'healthcare CV template free', 'nursing doctor resume'],
    keywordsZh: ['医疗简历模板', '医生护士简历模板', '医药研发简历免费'],
  },
  gradient: {
    slug: 'gradient',
    category: 'tech',
    layout: 'single-column',
    atsScore: 'Standard',
    nameEn: 'Gradient',
    nameZh: '渐变',
    taglineEn: 'Contemporary gradient banner bringing vibrant tech polish to your profile',
    taglineZh: '现代科技感渐变页眉，兼具视觉亮眼度与清晰有序的内容正文',
    descriptionEn:
      'Pairs a sleek multi-tone header gradient with clean neutral body typography—ideal for AI, SaaS, frontend, and modern digital product roles.',
    descriptionZh:
      '顶部采用柔和高级的现代渐变横幅，正文保持纯粹清晰的中性排版，在 AI、SaaS、互联网前端与数字产品投递中自带科技感滤镜。',
    rolesEn: ['Frontend Engineer', 'AI Product Manager', 'SaaS Marketer', 'Creative Technologist'],
    rolesZh: ['前端/全栈研发', 'AI 产品经理', 'SaaS 增长与营销', '创意技术开发者'],
    highlightsEn: [
      'Modern SaaS-inspired gradient header',
      'Clean readable body content with strong contrast',
      'Ideal balance of personality and clarity',
    ],
    highlightsZh: [
      '前沿 SaaS/AI 风格的渐变视觉页眉',
      '正文干净易读，不牺牲任何文字清晰度',
      '在科技感与专业度之间取得恰到好处的平衡',
    ],
    keywordsEn: ['gradient resume template', 'modern tech resume PDF', 'SaaS product manager CV'],
    keywordsZh: ['渐变简历模板', '科技感简历模板', 'AI产品经理简历'],
  },
  metro: {
    slug: 'metro',
    category: 'tech',
    layout: 'modular',
    atsScore: 'Standard',
    nameEn: 'Metro',
    nameZh: '都市',
    taglineEn: 'Crisp flat geometric design inspired by modern urban wayfinding and tiles',
    taglineZh: '利落扁平的都市几何风格，模块分明、节奏紧凑，现代感十足',
    descriptionEn:
      'Uses sharp geometric accents and clean flat blocks to organize complex work histories into immediately scannable segments.',
    descriptionZh:
      '借鉴现代导视系统的扁平化色块与清晰线条，将多段工作、技能与项目切分为节奏感极强的视觉区块，适合追求效率的现代职场人。',
    rolesEn: ['Product Engineer', 'Operations Analyst', 'Tech Consultant', 'Digital Project Manager'],
    rolesZh: ['互联网研发与测试', '数据分析与运营', '数字化项目经理', '科技行业求职者'],
    highlightsEn: [
      'Clean flat geometric blocks improve scannability',
      'Sharp modern lines with balanced spacing',
      'Crisp PDF output with zero rendering artifacts',
    ],
    highlightsZh: [
      '利落几何模块划分，大幅提升信息定位速度',
      '扁平清爽，现代都市职场气质突出',
      '矢量导出清晰锐利，在线与打印俱佳',
    ],
    keywordsEn: ['metro resume template', 'modern flat CV template', 'geometric resume free'],
    keywordsZh: ['都市风简历模板', '扁平化现代简历', '几何模块化简历'],
  },
  material: {
    slug: 'material',
    category: 'tech',
    layout: 'modular',
    atsScore: 'Standard',
    nameEn: 'Material',
    nameZh: '质感',
    taglineEn: 'Card-elevated Material Design layout with crisp depth and tactile organization',
    taglineZh: '融合 Material Design 卡片层次与精致阴影，阅读流畅且极具科技质感',
    descriptionEn:
      'Draws from Material Design elevation principles—separating sections into structured surfaces with clear accent indicators for effortless digital viewing.',
    descriptionZh:
      '采用经典 Material 设计语言，通过轻盈的卡片层级与清晰主题色引导视觉流，在电脑屏幕与平板端阅读时体验尤为出色。',
    rolesEn: ['Android / Mobile Engineer', 'Frontend Developer', 'UI Systems Designer', 'Tech PM'],
    rolesZh: ['移动端/Android/iOS 开发', '前端架构师', '设计系统工程师', '技术型产品经理'],
    highlightsEn: [
      'Elevated card surfaces make every section distinct',
      'Ideal for digital PDF viewing and online share links',
      'Clean typography aligned with modern product engineering',
    ],
    highlightsZh: [
      '卡片层次分明，模块间边界优雅自然',
      '在屏幕阅览与在线链接分享场景下质感出众',
      '极度契合移动端与互联网研发工程师气质',
    ],
    keywordsEn: ['material design resume template', 'Android developer resume', 'card style tech CV'],
    keywordsZh: ['Material风格简历模板', '移动端开发简历', '卡片质感技术简历'],
  },
  coder: {
    slug: 'coder',
    category: 'tech',
    layout: 'two-column',
    atsScore: 'Standard',
    nameEn: 'Coder',
    nameZh: '码农/极客',
    taglineEn: 'Dark terminal-inspired sidebar built specifically for hardcore engineers and hackers',
    taglineZh: '暗黑终端风极客侧边栏设计，自带工程师硬核辨识度',
    descriptionEn:
      'A developer-centric two-column layout featuring a GitHub-dark inspired sidebar with monospaced touches, putting your tech stack, repos, and engineering impact in focus.',
    descriptionZh:
      '致敬 IDE 与 GitHub Dark 主题的极客双栏排版：深邃暗黑侧栏集中呈现编程语言、框架与 GitHub 开源仓库，右侧清爽展示架构设计与核心性能成果。',
    rolesEn: ['Backend / Systems Engineer', 'Open-Source Maintainer', 'Security Engineer', 'AI/ML Engineer'],
    rolesZh: ['后端/系统底层工程师', '开源项目作者', '安全与基础设施研发', 'AI/算法工程师'],
    highlightsEn: [
      'GitHub-dark inspired sidebar engineered for tech appeal',
      'Prominent placement for GitHub repos and technical skills',
      'Memorable design that resonates with engineering managers',
    ],
    highlightsZh: [
      'GitHub Dark 风格侧边栏，技术团队面试官一眼共鸣',
      '高权重展示技术栈分类与开源贡献',
      '告别千篇一律的 Word 简历，展现硬核极客格调',
    ],
    keywordsEn: ['coder resume template', 'github dark developer CV', 'software hacker resume free'],
    keywordsZh: ['极客程序员简历模板', '暗黑风开发简历', '开源工程师简历模板'],
  },
  blocks: {
    slug: 'blocks',
    category: 'layout',
    layout: 'modular',
    atsScore: 'Standard',
    nameEn: 'Blocks',
    nameZh: '块状',
    taglineEn: 'Structured modular content blocks for crystal-clear visual grouping',
    taglineZh: '规整的模块化色块布局，把复杂经历拆解得条理井然',
    descriptionEn:
      'Organizes resume sections into well-defined modular blocks with bold headers, ensuring every area of your profile receives clean visual separation.',
    descriptionZh:
      '用清晰的模块色块框定个人简介、工作、项目与技能，降低大段文字的阅读阻力，让多领域复合背景一目了然。',
    rolesEn: ['Full-Stack Generalist', 'Product Operations', 'Technical PM', 'Solutions Architect'],
    rolesZh: ['复合型产品/运营', '解决方案架构师', '全栈项目负责人', '跨界求职人才'],
    highlightsEn: [
      'Clear block boundaries separate multi-disciplinary skills',
      'Strong visual structure prevents wall-of-text fatigue',
      'Customizable accent styling across all blocks',
    ],
    highlightsZh: [
      '模块化区块划分，跨领域能力也能井井有条',
      '告别大段纯文字压迫感，提升 HR 扫读效率',
      '支持自由调整主题色与模块拖拽排序',
    ],
    keywordsEn: ['modular resume template', 'block layout CV free', 'structured modern resume'],
    keywordsZh: ['模块化简历模板', '分块布局简历', '清晰结构简历免费'],
  },
  magazine: {
    slug: 'magazine',
    category: 'creative',
    layout: 'modular',
    atsScore: 'Standard',
    nameEn: 'Magazine',
    nameZh: '杂志',
    taglineEn: 'Editorial spread typography built for writers, media, PR, and creative leaders',
    taglineZh: '宛如出版物专题页的杂志排版美学，适合内容、媒体、公关与品牌岗',
    descriptionEn:
      'Brings print-editorial polish—expressive headlines, refined rules, and curated column rhythm—to turn your career story into a compelling read.',
    descriptionZh:
      '汲取高端商业杂志版面设计灵感：极具表现力的主标题、考究的细线分割与优雅段落节奏，将你的职业履历打造成一篇引人入胜的人物专访。',
    rolesEn: ['Content Director', 'Journalist / Editor', 'Brand Strategist', 'Creative Copywriter'],
    rolesZh: ['内容主编与资深文案', '媒体记者与编辑', '品牌策略专家', '公关与市场传播'],
    highlightsEn: [
      'Editorial publication typography that tells a story',
      'Refined headline contrast and thoughtful whitespace',
      'Stands out naturally in media and creative hiring',
    ],
    highlightsZh: [
      '极具叙事感的杂志编辑部排版风格',
      '字体层级与留白考究，文字工作者的绝佳名片',
      '在传媒、出版与品牌市场投递中极具辨识度',
    ],
    keywordsEn: ['magazine resume template', 'editorial CV layout', 'writer journalist resume free'],
    keywordsZh: ['杂志风简历模板', '文案编辑简历模板', '传媒公关创意简历'],
  },
  artistic: {
    slug: 'artistic',
    category: 'creative',
    layout: 'single-column',
    atsScore: 'Standard',
    nameEn: 'Artistic',
    nameZh: '艺术',
    taglineEn: 'Expressive studio aesthetic for illustrators, art directors, and creative makers',
    taglineZh: '富有艺术气息的视觉版式，适合艺术指导、插画、策展与创意设计岗位',
    descriptionEn:
      'Combines bold artistic accents with disciplined content structure so creatives can express originality while keeping recruiters effortlessly informed.',
    descriptionZh:
      '大胆而不失秩序的艺术感配色与版面语言，帮助艺术与创意从业者在简历第一眼就传递独特审美品位，同时保留清晰的经历与项目信息。',
    rolesEn: ['Art Director', 'Illustrator / Animator', 'Exhibition Curator', 'Fashion / Multimedia Artist'],
    rolesZh: ['美术指导/艺术总监', '插画与动效设计', '策展与艺术管理', '多媒体与时尚设计'],
    highlightsEn: [
      'Distinctive gallery-inspired visual flair',
      'Balances creative identity with clear project readability',
      'Great match with portfolio links and QR codes',
    ],
    highlightsZh: [
      '画廊质感般的艺术视觉表达，过目难忘',
      '创意与可读性兼顾，关键项目成果清晰突出',
      '推荐搭配作品集二维码一键直达在线作品',
    ],
    keywordsEn: ['artistic resume template', 'art director CV template', 'creative artist resume free'],
    keywordsZh: ['艺术简历模板', '美术指导简历', '插画动画创意简历'],
  },
  retro: {
    slug: 'retro',
    category: 'creative',
    layout: 'single-column',
    atsScore: 'Standard',
    nameEn: 'Retro',
    nameZh: '复古',
    taglineEn: 'Warm vintage editorial styling with timeless print charm and character',
    taglineZh: '温润怀旧的复古印刷风排版，独树一帜，自带文艺与独立品牌质感',
    descriptionEn:
      'Channels classic mid-century print design with warm tones, crisp borders, and distinctive character—memorable without ever feeling gimmicky.',
    descriptionZh:
      '融入经典复古纸媒的温润色调与精致边框细节，在清一色黑白文档中显得格调独特，适合独立品牌、文创、咖啡餐饮设计及创意工作室。',
    rolesEn: ['Indie Brand Designer', 'Creative Studio Lead', 'Cultural & Lifestyle Marketing', 'Film / Media'],
    rolesZh: ['文创与生活方式品牌', '独立设计工作室', '影视/播客与文化传播', '个性创意岗位'],
    highlightsEn: [
      'Distinctive vintage print warmth and refined borders',
      'Clean single-column readability beneath retro styling',
      'Instantly memorable in creative portfolios',
    ],
    highlightsZh: [
      '温润复古纸媒质感，风格辨识度极高',
      '单栏清晰阅读体验，风格独特但不难读',
      '在创意、文创与内容类投递中极易脱颖而出',
    ],
    keywordsEn: ['retro resume template', 'vintage style CV free', 'creative indie resume'],
    keywordsZh: ['复古简历模板', '文艺印刷风简历', '文创设计简历模板'],
  },
  neon: {
    slug: 'neon',
    category: 'creative',
    layout: 'single-column',
    atsScore: 'Standard',
    nameEn: 'Neon',
    nameZh: '霓虹赛博',
    taglineEn: 'Futuristic high-contrast accent style built for gaming, Web3, and creative tech',
    taglineZh: '前卫高对比霓虹视觉风格，适配游戏研发、Web3、AI 创意与前沿科技',
    descriptionEn:
      'Bold dark header accents and vibrant neon highlights craft a futuristic persona ideal for game studios, Web3 teams, esports, and creative coders.',
    descriptionZh:
      '深色基底碰撞高饱和霓虹点缀，洋溢未来感与数字先锋气息，非常适合游戏行业、互动娱乐、Web3 与 AIGC 创意技术团队。',
    rolesEn: ['Game Developer / Designer', 'Web3 Builder', 'Esports & Entertainment', 'AIGC Creative Tech'],
    rolesZh: ['游戏研发/数值/策划', 'Web3 与元宇宙团队', '电竞与泛娱乐运营', 'AIGC 创意技术'],
    highlightsEn: [
      'High-impact futuristic aesthetic tailored for digital culture',
      'Crisp contrast keeps body text sharp and legible',
      'Memorable choice for gaming and Web3 applications',
    ],
    highlightsZh: [
      '极具先锋科技感的霓虹高对比视觉',
      '正文保持清晰易读，酷炫与实用并存',
      '投递游戏大厂、Web3 与泛娱乐团队的个性之选',
    ],
    keywordsEn: ['neon resume template', 'game developer resume template', 'cyberpunk modern CV'],
    keywordsZh: ['霓虹赛博简历模板', '游戏开发策划简历', 'Web3前沿科技简历'],
  },
  watercolor: {
    slug: 'watercolor',
    category: 'creative',
    layout: 'single-column',
    atsScore: 'Standard',
    nameEn: 'Watercolor',
    nameZh: '水彩',
    taglineEn: 'Soft watercolor washes and gentle typography for warm, approachable storytelling',
    taglineZh: '柔美轻盈的水彩晕染意境，温润亲和，适合美育、设计、生活美学领域',
    descriptionEn:
      'Delicate soft-toned accents frame your experience with warmth and artistry—well suited for education, wellness, fashion, and lifestyle brands.',
    descriptionZh:
      '清透柔和的水彩视觉元素搭配优雅字体，营造亲切温柔的第一印象，特别适合艺术教育、美学生活、母婴健康、时尚美妆与设计类岗位。',
    rolesEn: ['Beauty & Lifestyle Brand', 'Art Educator', 'Interior / Floral Designer', 'Wellness & Coaching'],
    rolesZh: ['美妆与生活方式品牌', '艺术美育与教育', '室内与花艺设计', '心理咨询与健康管理'],
    highlightsEn: [
      'Gentle artistic warmth that feels human and inviting',
      'Clean body typography ensures effortless reading',
      'Print-ready PDF fidelity with soft tonal gradients',
    ],
    highlightsZh: [
      '温润亲和的水彩质感，拉近与招聘官的心理距离',
      '正文排版清晰干净，关键经历一目了然',
      '高清 PDF 导出完美保留柔和渐变细节',
    ],
    keywordsEn: ['watercolor resume template', 'soft aesthetic CV template', 'creative feminine resume'],
    keywordsZh: ['水彩风简历模板', '温柔清新简历模板', '美妆时尚教育简历'],
  },
  swiss: {
    slug: 'swiss',
    category: 'international',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Swiss',
    nameZh: '瑞士网格',
    taglineEn: 'International Typographic Style precision built on mathematical grid alignment',
    taglineZh: '致敬国际主义平面设计（瑞士网格），理性精准、逻辑极致清晰',
    descriptionEn:
      'Rooted in Swiss modernist design—asymmetric precision, bold sans-serif hierarchy, and disciplined grid alignment that radiates engineering and design rigor.',
    descriptionZh:
      '传承经典瑞士国际主义网格美学：严苛对齐、强对比无衬线层级与零冗余修饰，完美契合架构师、工业/交互设计师、咨询与高阶工程人才。',
    rolesEn: ['Design Engineer', 'Systems Architect', 'Industrial Designer', 'European Tech Roles'],
    rolesZh: ['设计工程师与交互设计', '系统架构师', '工业与平面设计', '瑞士/欧洲精密科技企业'],
    highlightsEn: [
      'Iconic International Typographic Style grid precision',
      'Radiates analytical rigor and modernist taste',
      'High ATS readability with razor-sharp hierarchy',
    ],
    highlightsZh: [
      '经典瑞士平面网格秩序，理性与美感并重',
      '自带高端设计与工程严谨度背书',
      '结构纯净，兼具高审美与高 ATS 通过率',
    ],
    keywordsEn: ['Swiss style resume template', 'grid resume template free', 'modernist typographic CV'],
    keywordsZh: ['瑞士网格简历模板', '国际主义极简简历', '高级排版设计师简历'],
  },
  japanese: {
    slug: 'japanese',
    category: 'international',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Japanese',
    nameZh: '和风/日式',
    taglineEn: 'Clean Japanese-inspired structured layout tailored for Japan & APAC hiring',
    taglineZh: '细腻克制的日式结构化履历风格，适配日企、赴日 IT 与东亚职场投递',
    descriptionEn:
      'Combines clean Japanese typographic restraint and structured career sections, making it ideal for applications to Japanese companies and bilingual APAC roles.',
    descriptionZh:
      '融合日式职务经历书的清晰秩序与现代简洁审美，版面细腻工整，非常适合投递日企、赴日软件开发（SES/正社员）及中日双语岗位。',
    rolesEn: ['Japan Tech / IT Jobs', 'Bilingual JP/EN/ZH Roles', 'Japanese Enterprises', 'APAC Operations'],
    rolesZh: ['赴日 IT / 正社员求职', '在华日企应聘', '中日英多语种岗位', '亚太区运营与商务'],
    highlightsEn: [
      'Thoughtful Japanese-inspired structure and calm spacing',
      'Ideal for bilingual Japanese / English / Chinese resumes',
      'Pairs with JadeAI built-in AI translation into Japanese',
    ],
    highlightsZh: [
      '细腻工整的和风秩序感，高度契合日企审美',
      '原生适配中日英多语言内容混排',
      '搭配 JadeAI 一键 AI 日语翻译，轻松准备日企投递版',
    ],
    keywordsEn: ['Japanese resume template', 'Japan IT job CV format', 'rirekisho modern resume'],
    keywordsZh: ['日式简历模板', '日企求职简历模板', '赴日IT职务经历书模板'],
  },
  berlin: {
    slug: 'berlin',
    category: 'international',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Berlin',
    nameZh: '柏林',
    taglineEn: 'Sharp German minimalist modernism crafted for Berlin startups and EU tech hubs',
    taglineZh: '冷峻利落的柏林包豪斯现代风，深受欧洲科技公司与设计团队青睐',
    descriptionEn:
      'Inspired by Berlin contemporary architecture and Bauhaus clarity—bold geometric contrasts, clean margins, and unapologetic modernist precision.',
    descriptionZh:
      '汲取德国包豪斯与柏林当代科技文化灵感：线条利落、对比干脆、毫不拖泥带水，极度适合投递德国及欧洲一线科技初创与工程团队。',
    rolesEn: ['Berlin Startup Engineers', 'Product Managers in EU', 'Creative Directors', 'Tech Leads'],
    rolesZh: ['德国/欧洲科技初创', '海外全栈与产品经理', '包豪斯风格爱好者', '国际设计团队'],
    highlightsEn: [
      'Bauhaus-inspired geometric clarity and strong headers',
      'Tailored aesthetic for Berlin, Amsterdam, and London tech scenes',
      'Clean single-column flow keeps ATS parsing effortless',
    ],
    highlightsZh: [
      '包豪斯现代几何语言，干脆利落有锋芒',
      '高度契合柏林、阿姆斯特丹、伦敦等欧洲科技圈审美',
      '单栏清晰结构，ATS 解析稳定无忧',
    ],
    keywordsEn: ['Berlin resume template', 'German tech CV template', 'Bauhaus modern resume'],
    keywordsZh: ['柏林风简历模板', '德国求职英文简历', '包豪斯现代简历'],
  },
  luxe: {
    slug: 'luxe',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Luxe',
    nameZh: '奢华典雅',
    taglineEn: 'Sophisticated gold-and-charcoal elegance tailored for luxury, hospitality, and senior roles',
    taglineZh: '黑金质感轻奢排版，从容贵气，适合高端消费品、酒店管理与资深顾问',
    descriptionEn:
      'Pairs refined dark tones with understated warm accents to convey high-touch polish for luxury retail, private wealth, hospitality, and executive positions.',
    descriptionZh:
      '以沉稳深炭色搭配克制的暖金色细线点缀，散发出高定品牌般的尊贵从容，特别契合奢侈品、私人银行、高端酒店与资深品牌管理岗位。',
    rolesEn: ['Luxury Brand Management', 'Private Wealth Advisor', 'Hospitality Director', 'Senior Executive'],
    rolesZh: ['奢侈品与高定品牌', '私人银行与财富管理', '高端酒店与文旅管理', '资深高管与合伙人'],
    highlightsEn: [
      'Refined luxury palette without over-decoration',
      'Projects executive polish and brand sensibility',
      'Single-column clarity preserves full ATS compatibility',
    ],
    highlightsZh: [
      '低调高级的黑金轻奢配色，尽显个人品位',
      '强化高端服务业与高管岗位的品牌契合度',
      '单栏清晰结构，美观之外依然高分通过 ATS',
    ],
    keywordsEn: ['luxury resume template', 'high end executive CV', 'hospitality director resume'],
    keywordsZh: ['轻奢高端简历模板', '奢侈品行业简历', '私人银行高管简历'],
  },
  rose: {
    slug: 'rose',
    category: 'creative',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Rose',
    nameZh: '玫瑰雅致',
    taglineEn: 'Warm rose-accented modern layout balancing grace with sharp professional clarity',
    taglineZh: '柔和玫瑰色调点缀现代版式，知性优雅且干练清晰',
    descriptionEn:
      'A tastefully styled modern template accented with soft rose tones—bringing warmth and individuality to HR, marketing, design, and client-facing roles.',
    descriptionZh:
      '以温柔高级的玫瑰莫兰迪色系作为视觉线索，打破传统黑白简历的冰冷感，同时保持严谨清晰的内容结构，知性大气不落俗套。',
    rolesEn: ['HR & Talent Partner', 'Brand Marketing', 'Customer Success', 'Product & UX Design'],
    rolesZh: ['人力资源与招聘专家', '品牌与时尚市场', '客户成功与公关', '产品与体验设计'],
    highlightsEn: [
      'Tasteful soft rose accents with crisp dark body text',
      'Approachable yet unmistakably professional',
      '100% ATS-friendly single-column structure',
    ],
    highlightsZh: [
      '高级柔和的玫瑰色调点缀，温柔与干练兼得',
      '极高的视觉好感度与正文清晰度',
      '单栏 ATS 友好结构，网申与直投双适用',
    ],
    keywordsEn: ['rose aesthetic resume template', 'elegant modern CV free', 'HR marketing resume'],
    keywordsZh: ['玫瑰色雅致简历模板', '知性高级简历模板', 'HR市场公关简历'],
  },
  architect: {
    slug: 'architect',
    category: 'academic',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Architect',
    nameZh: '建筑师',
    taglineEn: 'Blueprint-inspired structural precision for architects, civil engineers, and urban planners',
    taglineZh: '图纸级几何秩序与理性留白，专为建筑设计、城市规划与工程架构师打造',
    descriptionEn:
      'Draws inspiration from architectural drafting—hairline rules, crisp geometric proportions, and structured project listings suited for studio and engineering roles.',
    descriptionZh:
      '借鉴建筑制图的精密线条与黄金比例留白，清晰呈现设计院经历、代表建成项目、BIM/CAD 软件栈与执业注册资格。',
    rolesEn: ['Architect', 'Urban Planner', 'Interior Architect', 'Structural / Civil Engineer'],
    rolesZh: ['建筑设计师', '城市规划与景观设计', '室内与空间设计', '结构/土木工程师'],
    highlightsEn: [
      'Drafting-inspired hairline precision and spatial balance',
      'Clear presentation for built projects, software, and licenses',
      'Crisp single-column layout ready for portfolio pairings',
    ],
    highlightsZh: [
      '建筑图纸般的精细线条与空间秩序美感',
      '清晰呈现项目规模、设计软件与注册建筑师资质',
      '与建筑作品集搭配投递，专业气质高度统一',
    ],
    keywordsEn: ['architect resume template', 'architecture CV template free', 'urban planner resume'],
    keywordsZh: ['建筑师简历模板', '建筑规划设计简历', '室内结构工程简历'],
  },
  legal: {
    slug: 'legal',
    category: 'business',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Legal',
    nameZh: '法务律师',
    taglineEn: 'Authoritative legal CV designed for attorneys, corporate counsel, and law graduates',
    taglineZh: '庄重典雅的法律人专属模板，适配红圈律所、企业法务与法学院申请',
    descriptionEn:
      'Structured specifically for legal hiring standards—highlighting bar admissions, representative matters, clerkships, legal publications, and top-tier law credentials.',
    descriptionZh:
      '严格贴合国内外一线律所与大型企业法务部的阅读规范，重点突出法律职业资格、代表性诉讼/非诉交易项目与法学教育背景。',
    rolesEn: ['Attorney / Associate', 'In-House Legal Counsel', 'Compliance Officer', 'Law School Applicants'],
    rolesZh: ['红圈/精品律所律师', '企业法务与合规总监', '知识产权与涉外法务', 'LLM / 法学院申请'],
    highlightsEn: [
      'Dignified legal typography expected by law firms and general counsel',
      'Clean hierarchy for bar admissions, cases, and deal experience',
      'Strict ATS compatibility for corporate legal portals',
    ],
    highlightsZh: [
      '沉稳权威的法律文书级排版，契合律所合伙人审美',
      '清晰突出法考资质、核心案件与交易项目经历',
      '高 ATS 解析精度，适配大型企业法务网申',
    ],
    keywordsEn: ['legal resume template', 'attorney lawyer CV template', 'in-house counsel resume free'],
    keywordsZh: ['律师简历模板', '企业法务简历模板', '红圈所法学院简历'],
  },
  teacher: {
    slug: 'teacher',
    category: 'academic',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Teacher',
    nameZh: '教师教育',
    taglineEn: 'Warm, well-organized educator resume highlighting teaching credentials and student outcomes',
    taglineZh: '亲切条理的教育工作者简历模板，清晰展示教师资格、课程成果与教学荣誉',
    descriptionEn:
      'Designed for K-12 teachers, international school educators, trainers, and instructional designers—spotlighting certifications, curriculum leadership, and measurable classroom impact.',
    descriptionZh:
      '面向公私立中小学教师、国际学校老师、教研与企业培训师打造，有条理地呈现教师资格证、授课年级、课程研发与教学竞赛成果。',
    rolesEn: ['K-12 Teacher', 'International School Educator', 'Curriculum Designer', 'Corporate Trainer'],
    rolesZh: ['中小学与国际学校教师', '教研与课程设计师', '高校辅导员/讲师', '企业内训师'],
    highlightsEn: [
      'Clear structure for teaching credentials and classroom achievements',
      'Approachable, organized aesthetic trusted by school administrators',
      'Easy to adapt for bilingual and international school hiring',
    ],
    highlightsZh: [
      '突出教师资格证、教学成果与班级管理亮点',
      '亲切端庄、条理清晰，契合学校招聘与教研面试',
      '支持中英双语切换，适配国际学校双语投递',
    ],
    keywordsEn: ['teacher resume template', 'educator CV template free', 'international school teacher resume'],
    keywordsZh: ['教师简历模板', '中小学国际学校简历', '教育培训师简历免费'],
  },
  scientist: {
    slug: 'scientist',
    category: 'academic',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Scientist',
    nameZh: '科研科学家',
    taglineEn: 'Data-driven research CV built for AI researchers, biotech scientists, and lab leads',
    taglineZh: '专为科研人员、AI 科学家与研发博士打造，清晰呈现论文、专利与实验成果',
    descriptionEn:
      'Engineered for STEM researchers and applied scientists to clearly organize research focus, publications, patents, datasets, and technical instrumentation.',
    descriptionZh:
      '针对 STEM 科研与前沿实验室场景优化，结构清晰地呈现研究方向、顶会论文/专利成果、实验技术栈与项目基金背景。',
    rolesEn: ['AI / ML Research Scientist', 'Biotech / Pharma Scientist', 'Data Scientist', 'Lab Principal Investigator'],
    rolesZh: ['AI/大模型研究科学家', '数据科学家', '生物医药/材料研发', '国家级实验室科研人员'],
    highlightsEn: [
      'Clean structure for papers, patents, and quantitative benchmarks',
      'Ideal balance between academic rigor and industry R&D clarity',
      '100% ATS-ready for tech labs and research institutes',
    ],
    highlightsZh: [
      '清晰呈现论文发表、专利授权与核心实验指标',
      '兼顾学术严谨性与大厂研究院的工业界阅读习惯',
      '高 ATS 兼容，适配科技巨头实验室网申',
    ],
    keywordsEn: ['scientist resume template', 'AI research scientist CV', 'data scientist resume free'],
    keywordsZh: ['科研简历模板', 'AI科学家算法简历', '数据科学家简历免费'],
  },
  engineer: {
    slug: 'engineer',
    category: 'tech',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Engineer',
    nameZh: '工程师',
    taglineEn: 'Precision technical resume for mechanical, electrical, hardware, and software engineers',
    taglineZh: '严谨硬核的工程技术简历模板，覆盖软件、硬件、嵌入式、机械与电子工程',
    descriptionEn:
      'A disciplined engineering template engineered to present technical specifications, CAD/embedded stacks, system reliability metrics, and cross-functional project delivery.',
    descriptionZh:
      '兼具工业精密感与清晰逻辑结构，不仅适合软件与云架构师，同样完美契合芯片、嵌入式、自动驾驶、机械与电子硬件工程师求职。',
    rolesEn: ['Hardware / Embedded Engineer', 'Mechanical / Electrical Engineer', 'Robotics & Autonomous Systems', 'Systems Engineer'],
    rolesZh: ['硬件/芯片/嵌入式工程师', '自动驾驶与机器人研发', '机械/电气/自动化工程', '系统架构工程师'],
    highlightsEn: [
      'Structured technical hierarchy for specs, tools, and patents',
      'Strong header presence with ultra-clean ATS-safe body',
      'Built for quantitative engineering impact metrics',
    ],
    highlightsZh: [
      '清晰归类硬件工具链、协议栈、仿真与专利成果',
      '硬核工科气质页眉搭配高 ATS 通过率单栏正文',
      '突出良率、功耗、吞吐量等关键工程量化指标',
    ],
    keywordsEn: ['engineering resume template', 'hardware embedded engineer CV', 'mechanical electrical resume free'],
    keywordsZh: ['工程师简历模板', '硬件嵌入式简历模板', '机械电气自动化简历'],
  },
  sidebar: {
    slug: 'sidebar',
    category: 'layout',
    layout: 'two-column',
    atsScore: 'Standard',
    nameEn: 'Sidebar',
    nameZh: '蓝色侧边栏',
    taglineEn: 'Crisp royal-blue sidebar layout organizing profile details alongside career impact',
    taglineZh: '干练商务蓝侧边栏双栏布局，主次分明，视觉聚焦核心履历',
    descriptionEn:
      'Features a vibrant professional blue sidebar holding contact info, skills, and languages while keeping work experience spacious and easy to scan.',
    descriptionZh:
      '以沉稳自信的商务蓝作为左侧信息栏底色，将个人信息、技能矩阵与语言能力整洁收纳，右侧留足空间讲述核心工作与项目战绩。',
    rolesEn: ['Business Analyst', 'Software Engineer', 'Project Manager', 'Sales Engineer'],
    rolesZh: ['商业与数据分析', '售前解决方案工程师', '项目经理', '技术与业务复合岗'],
    highlightsEn: [
      'High-trust corporate blue sidebar keeps key skills visible',
      'Maximizes single-page real estate without feeling cramped',
      'Seamless QR code placement in the sidebar',
    ],
    highlightsZh: [
      '高信任度商务蓝侧栏，技能与联系方式一目了然',
      '高效利用版面空间，内容再丰富也能优雅一页纸',
      '侧栏天然适配个人主页与作品集二维码',
    ],
    keywordsEn: ['blue sidebar resume template', 'two column modern CV', 'professional sidebar resume'],
    keywordsZh: ['侧边栏简历模板', '商务蓝双栏简历', '高效单页简历模板'],
  },
  card: {
    slug: 'card',
    category: 'layout',
    layout: 'modular',
    atsScore: 'Standard',
    nameEn: 'Card',
    nameZh: '卡片式',
    taglineEn: 'Clean UI-card layout separating every career milestone into crisp visual modules',
    taglineZh: '现代 UI 卡片式简历，每一段经历独立成卡，层次清爽高级',
    descriptionEn:
      'Inspired by modern SaaS dashboards—grouping each section inside soft-bordered cards for effortless scanning on screen and in PDF viewers.',
    descriptionZh:
      '汲取现代 Web 产品界面灵感，用细腻边框与轻盈卡片包裹每个履历模块，让 HR 在电脑和手机上审阅简历时获得极佳的阅读体验。',
    rolesEn: ['Product Manager', 'Frontend / UI Engineer', 'SaaS Operations', 'Customer Experience'],
    rolesZh: ['互联网产品经理', '前端与 UI 工程师', 'SaaS 运营与增长', '数字化体验专家'],
    highlightsEn: [
      'Soft card borders create effortless visual grouping',
      'Looks like a polished digital product on every screen',
      'Clean hierarchy for skills, projects, and work milestones',
    ],
    highlightsZh: [
      '轻盈卡片边框自然分组，阅读节奏清晰不串行',
      '自带现代数字产品美感，屏幕阅读体验极佳',
      '项目、技能与工作经历模块化呈现一目了然',
    ],
    keywordsEn: ['card layout resume template', 'modern UI resume PDF', 'clean boxed CV template'],
    keywordsZh: ['卡片式简历模板', '现代UI风简历', '互联网产品简历模板'],
  },
  zigzag: {
    slug: 'zigzag',
    category: 'layout',
    layout: 'modular',
    atsScore: 'Standard',
    nameEn: 'Zigzag',
    nameZh: '锯齿动态',
    taglineEn: 'Dynamic alternating accents adding rhythmic visual energy to structured content',
    taglineZh: '富有律动感的错落视觉排版，打破单调，让简历充满活力与记忆点',
    descriptionEn:
      'Introduces subtle rhythmic visual alternation between sections so your resume feels energetic, original, and thoughtfully designed.',
    descriptionZh:
      '通过克制而灵动的视觉错落节奏引导视线流转，在保持专业信息完整的同时告别死板模板感，适合年轻有冲劲的创意与互联网人才。',
    rolesEn: ['Creative Marketer', 'Social Media Lead', 'Event & Brand Producer', 'Junior Designers'],
    rolesZh: ['创意营销与新媒体', '活动策划与品牌传播', '年轻设计师', '追求个性化的互联网求职'],
    highlightsEn: [
      'Playful rhythmic layout that keeps reviewers engaged',
      'Structured content blocks prevent visual chaos',
      'Customizable accent colors to fit any brand vibe',
    ],
    highlightsZh: [
      '灵动节奏感版面，显著提升 HR 翻阅记忆点',
      '错落有致不杂乱，核心信息依然清晰可辨',
      '支持一键切换主题色，适配不同风格偏好',
    ],
    keywordsEn: ['unique layout resume template', 'creative modern CV free', 'standout visual resume'],
    keywordsZh: ['个性创意简历模板', '活力排版简历', '新媒体策划简历'],
  },
  ribbon: {
    slug: 'ribbon',
    category: 'layout',
    layout: 'single-column',
    atsScore: 'High',
    nameEn: 'Ribbon',
    nameZh: '缎带标题',
    taglineEn: 'Signature ribbon section headers guiding recruiters smoothly from top to bottom',
    taglineZh: '精致缎带式模块标题导览，重点分区醒目优雅，层次感拉满',
    descriptionEn:
      'Uses crisp ribbon-style section banners to anchor each part of your resume, combining classic single-column ATS reliability with unmistakable visual polish.',
    descriptionZh:
      '以利落的缎带标签突出每个简历大模块，既拥有单栏模板的高 ATS 通过率，又比普通白纸黑字简历多了一份精致与仪式感。',
    rolesEn: ['Project Manager', 'Marketing Manager', 'Operations Specialist', 'University Graduates'],
    rolesZh: ['项目与运营管理', '市场与品牌专员', '应届生精选简历', '全行业通用进阶'],
    highlightsEn: [
      'Distinctive ribbon section anchors speed up scanning',
      'Combines decorative polish with single-column ATS safety',
      'Clean visual flow from summary down to certifications',
    ],
    highlightsZh: [
      '标志性缎带标题条，模块定位快人一步',
      '兼具装饰美感与单栏高 ATS 解析稳定性',
      '从个人简介到项目证书，视觉动线一气呵成',
    ],
    keywordsEn: ['ribbon header resume template', 'stylish ATS resume free', 'organized modern CV'],
    keywordsZh: ['缎带标题简历模板', '精致单栏简历', '高颜值通用简历免费'],
  },
  mosaic: {
    slug: 'mosaic',
    category: 'layout',
    layout: 'modular',
    atsScore: 'Standard',
    nameEn: 'Mosaic',
    nameZh: '马赛克网格',
    taglineEn: 'Balanced asymmetric mosaic grid bringing gallery-style composition to your career',
    taglineZh: '错落平衡的马赛克拼贴网格，把多维履历编排成高质感视觉画布',
    descriptionEn:
      'Arranges profile highlights, skills, projects, and experience into an artfully balanced mosaic grid—perfect for multidisciplinary creatives and modern builders.',
    descriptionZh:
      '采用富有建筑感与艺术平衡度的多维网格拼贴布局，将你的核心技能、亮眼项目与履历有机组合，非常适合跨学科复合型创意与产品人才。',
    rolesEn: ['Multidisciplinary Designer', 'Creative Technologist', 'Brand Strategist', 'Portfolio Creators'],
    rolesZh: ['跨学科复合设计师', '创意技术专家', '品牌与视觉策划', '作品集导向求职者'],
    highlightsEn: [
      'Editorial mosaic grid showcases diverse strengths at once',
      'High visual polish for human review and online sharing',
      'Crisp responsive rendering and clean PDF export',
    ],
    highlightsZh: [
      '多维网格构图，一眼全景呈现复合能力版图',
      '极高视觉质感，在线分享与 PDF 投递同样出彩',
      '高清矢量渲染，细节线条精准利落',
    ],
    keywordsEn: ['mosaic grid resume template', 'creative portfolio CV', 'multidisciplinary resume free'],
    keywordsZh: ['马赛克网格简历模板', '创意作品集简历', '复合人才简历模板'],
  },
};

export function getTemplateSeo(slug: string): TemplateSeoProfile | null {
  if (!TEMPLATES.includes(slug as Template)) return null;
  return TEMPLATE_SEO_MAP[slug as Template];
}

export function getRelatedTemplates(slug: Template, count = 4): TemplateSeoProfile[] {
  const current = TEMPLATE_SEO_MAP[slug];
  const sameCategory = TEMPLATES.filter(
    (t) => t !== slug && TEMPLATE_SEO_MAP[t].category === current.category
  );
  const others = TEMPLATES.filter(
    (t) => t !== slug && TEMPLATE_SEO_MAP[t].category !== current.category
  );
  return [...sameCategory, ...others].slice(0, count).map((t) => TEMPLATE_SEO_MAP[t]);
}

export function getTemplateFaqs(
  profile: TemplateSeoProfile,
  locale: Locale
): { question: string; answer: string }[] {
  if (locale === 'zh') {
    return [
      {
        question: `「${profile.nameZh}」简历模板可以免费使用和导出无水印 PDF 吗？`,
        answer: `可以。JadeAI 的「${profile.nameZh}」简历模板完全免费，支持在线拖拽编辑，并可无水印导出高清 PDF、智能一页 PDF、Word（DOCX）、HTML 与 JSON。`,
      },
      {
        question: `「${profile.nameZh}」模板适合哪些岗位，能通过 ATS 机筛吗？`,
        answer: `该模板特别适合${profile.rolesZh.join('、')}等方向。它的 ATS 兼容评级为「${profile.atsScore === 'High' ? '高（强推荐网申）' : '标准（推荐直投或作品集配合）'}」，导出 PDF 保留纯可选文本层，并可结合 JadeAI 内置 JD 匹配功能优化关键词。`,
      },
      {
        question: `我可以在使用「${profile.nameZh}」模板后随时切换其他 49 套模板吗？`,
        answer:
          '完全可以。JadeAI 采用内容与模板解耦设计，填写一次简历内容后，你可以在编辑器内一键切换全部 50 套模板，无需重新排版或复制粘贴。',
      },
    ];
  }

  return [
    {
      question: `Is the ${profile.nameEn} resume template free to download as a watermark-free PDF?`,
      answer: `Yes. The ${profile.nameEn} template on JadeAI is 100% free and open-source. You can edit online and export watermark-free PDF, Smart One-Page PDF, Word (DOCX), HTML, TXT, and JSON anytime.`,
    },
    {
      question: `Who is the ${profile.nameEn} resume template best for, and is it ATS-friendly?`,
      answer: `This layout is tailored for ${profile.rolesEn.join(', ')}. It carries a ${profile.atsScore} ATS compatibility rating with selectable text layers, and pairs with JadeAI's built-in JD Match Analyzer to optimize role keywords.`,
    },
    {
      question: `Can I switch from ${profile.nameEn} to another template later without retyping?`,
      answer:
        'Yes. Your resume content is stored independently from the layout, so you can switch across all 50+ JadeAI templates in one click while keeping every section intact.',
    },
  ];
}
