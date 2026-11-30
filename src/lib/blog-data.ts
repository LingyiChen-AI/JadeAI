import type { Locale } from '@/i18n/config';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LocalizedBlogContent {
  title: string;
  excerpt: string;
  category: string;
  readingMinutes: number;
  keywords: string[];
  sections: BlogSection[];
  recommendedTemplates: string[];
}

export interface BlogPost {
  slug: string;
  publishedAt: string;
  updatedAt: string;
  en: LocalizedBlogContent;
  zh: LocalizedBlogContent;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ats-resume-guide-2026',
    publishedAt: '2026-09-15',
    updatedAt: '2026-11-28',
    en: {
      title: 'Complete ATS Resume Guide (2026): How to Beat Applicant Tracking Systems',
      excerpt:
        'Over 90% of Fortune 500 companies filter resumes with ATS software before a human ever reads them. Learn the exact formatting rules, keyword strategies, and templates that pass every screen.',
      category: 'ATS & Resume Strategy',
      readingMinutes: 6,
      keywords: [
        'ATS resume guide',
        'how to beat ATS 2026',
        'ATS friendly resume template',
        'resume keyword optimization',
      ],
      recommendedTemplates: ['ats', 'classic', 'minimal', 'developer'],
      sections: [
        {
          heading: 'What Is an ATS and Why Qualified Candidates Get Rejected',
          paragraphs: [
            'An Applicant Tracking System (ATS) such as Workday, Greenhouse, Lever, or iCIMS parses uploaded resumes into structured database fields—job titles, dates, companies, skills, and education—before scoring how well your profile matches the job description.',
            'Strong candidates routinely get filtered out not because they lack experience, but because decorative PDFs, text baked inside images, multi-column text boxes, or missing role keywords cause the parser to scramble or ignore their experience.',
          ],
        },
        {
          heading: '5 Non-Negotiable ATS Formatting Rules',
          paragraphs: [
            'Before worrying about wording, make sure your resume file is machine-readable from top to bottom:',
          ],
          bullets: [
            'Stick to standard section titles: Summary, Work Experience, Education, Skills, Projects, and Certifications.',
            'Use a clean single-column layout (such as JadeAI’s ATS, Classic, or Minimal templates) for strict enterprise portals.',
            'Export real selectable text PDFs or standard DOCX files—never flatten your resume into an image.',
            'Avoid tables, text boxes, skill progress bars, and icons replacing plain contact text.',
            'Keep date formats consistent (e.g., 2022-03 – Present) across every role and degree.',
          ],
        },
        {
          heading: 'How to Match Job Description Keywords Without Stuffing',
          paragraphs: [
            'Modern ATS ranking combines exact keyword matches with contextual relevance. Mirror the exact phrasing used in the job posting—for example, include both "Kubernetes" and "K8s", or "Search Engine Optimization (SEO)"—naturally inside your bullet points and skills matrix.',
            'Inside JadeAI, open the built-in JD Match Analyzer, paste the target job description, and inspect your match score and missing keywords. Rewrite 3–5 bullet points to weave the missing terms into concrete, quantified outcomes.',
          ],
        },
        {
          heading: 'Checklist Before You Hit Submit',
          paragraphs: [
            'Run a quick final audit: select all text in your exported PDF (Ctrl+A / Cmd+A) and paste it into a plain text editor. If the reading order stays logical and every heading, date, and metric appears cleanly, your resume is ready for any ATS pipeline.',
          ],
        },
      ],
    },
    zh: {
      title: '2026 ATS 简历完全指南：如何写出高通过率、轻松过机筛的专业简历',
      excerpt:
        '绝大多数互联网大厂、外企与世界 500 强都在用 ATS 系统做首轮简历机筛。本文拆解 ATS 解析原理、避坑排版规则与 JD 关键词匹配实操。',
      category: 'ATS 与简历策略',
      readingMinutes: 6,
      keywords: ['ATS简历指南', '简历机筛通过率', 'ATS友好简历模板', 'JD关键词匹配'],
      recommendedTemplates: ['ats', 'classic', 'minimal', 'developer'],
      sections: [
        {
          heading: '什么是 ATS？为什么很多能力很强的求职者倒在初筛？',
          paragraphs: [
            'ATS（Applicant Tracking System，招聘管理系统，如 Workday、Greenhouse、北森、Moka）会在 HR 人工阅读之前，先自动解析你的简历 PDF/Word，提取工作年限、公司、技能与关键词，并与职位描述（JD）计算匹配分。',
            '大量优秀候选人石沉大海，往往不是履历不够硬，而是用了复杂多栏表格、图片化导出、花哨技能进度条或生僻标题，导致机器提取错行甚至读出空白。',
          ],
        },
        {
          heading: '通过大厂 ATS 机筛的 5 条铁律',
          paragraphs: ['在打磨文案之前，先把文件底层的可读性做对：'],
          bullets: [
            '优先选择标准单栏结构（如 JadeAI 的「ATS 专用」「经典」「极简」模板），确保机器按从上到下顺序准确解析。',
            '使用规范的模块名称：个人简介、工作经历、项目经历、教育背景、技能特长、资格证书。',
            '导出包含真实可选文字层的 PDF 或标准 Word（DOCX），切勿截图或把文字转成图片。',
            '避开用进度条/星级表示技能熟练度，直接写清具体技术名词与掌握程度。',
            '时间格式全文统一（如 2022.03 - 至今），公司名、职位、起止时间清晰分离。',
          ],
        },
        {
          heading: '如何科学提升 JD 关键词匹配度（不堆砌、不生硬）',
          paragraphs: [
            '投递核心目标岗位时，不要用一份通稿海投。把目标岗位的 JD 贴进 JadeAI 编辑器自带的「JD 匹配分析」工具，系统会自动对比你的简历与岗位要求，列出缺失的关键技能词与高频能力项。',
            '把这些缺失词自然融入你的工作亮点和项目成果里——例如不要只写“负责后端优化”，而是写清“基于 Redis 缓存与 PostgreSQL 索引优化，将核心查询接口 P99 延迟降低 45%”。',
          ],
        },
        {
          heading: '投递前 10 秒自检法',
          paragraphs: [
            '导出 PDF 后，全选复制文字并粘贴到记事本里。如果粘贴出来的文本顺序通顺、项目符号清楚、没有任何乱码或左右栏串行，就说明你的简历已经达到高分 ATS 机筛标准。',
          ],
        },
      ],
    },
  },
  {
    slug: 'ai-resume-builder-open-source',
    publishedAt: '2026-08-20',
    updatedAt: '2026-11-28',
    en: {
      title: 'JadeAI: Free Open-Source AI Resume Builder with 50 Templates & Offline Desktop App',
      excerpt:
        'Tired of resume builders that charge $20 just to remove a PDF watermark? Meet JadeAI—a completely free, open-source AI resume builder with 50 templates, mock interviews, and local desktop apps.',
      category: 'Product & Open Source',
      readingMinutes: 5,
      keywords: [
        'open source AI resume builder',
        'free resume builder no watermark',
        'self hosted resume maker',
        'JadeAI desktop app',
      ],
      recommendedTemplates: ['modern', 'ats', 'two-column', 'developer'],
      sections: [
        {
          heading: 'Why We Built an Open-Source Alternative to Paid Resume Builders',
          paragraphs: [
            'Most online resume builders let you spend an hour typing out your entire career, only to lock PDF downloads behind a surprise paywall or stamp an ugly watermark across the footer.',
            'JadeAI was created to fix that permanently: 50 professionally designed templates, drag-and-drop editing, AI writing tools, and multi-format export—completely free, open-source, and self-hostable via Docker or our native macOS/Windows desktop app.',
          ],
        },
        {
          heading: 'Everything Built Into JadeAI',
          paragraphs: ['From first draft to final interview prep, JadeAI covers the full job search workflow:'],
          bullets: [
            '50+ curated templates spanning ATS, Tech, Finance, Academic, Creative, European, and Japanese styles.',
            'Real-time drag-and-drop editor with 50-step undo/redo, custom colors, typography, and spacing.',
            'AI Copilot tools: Resume chat optimization, PDF/image resume parser, JD match scoring, grammar check, cover letter generator, and 10+ language translation.',
            'AI Mock Interviews with 6 distinct interviewer personas, smart follow-up questions, and structured post-interview feedback reports.',
            'Watermark-free export to PDF, Smart One-Page PDF, Word (DOCX), HTML, TXT, and JSON.',
          ],
        },
        {
          heading: 'Privacy-First by Design: Web, Docker, or Native Desktop App',
          paragraphs: [
            'You can start instantly in the browser, deploy JadeAI on your own server with a single Docker command, or download the native macOS (Apple Silicon & Intel) and Windows desktop clients from GitHub Releases.',
            'All AI capabilities support Bring Your Own API Key (OpenAI, Anthropic, Google Gemini, or compatible endpoints), stored strictly in your browser or local machine so your career history stays yours.',
          ],
        },
      ],
    },
    zh: {
      title: '开源免费的 AI 简历生成器 JadeAI：50 套模板、AI 润色与离线桌面版完整介绍',
      excerpt:
        '受够了辛辛苦苦写完简历却被付费解锁/水印卡脖子？JadeAI 是一款完全免费、可自托管的开源 AI 简历工具，现已支持网页版、Docker 与 macOS/Windows 桌面端。',
      category: '产品与开源',
      readingMinutes: 5,
      keywords: ['开源AI简历生成器', '免费无水印简历工具', 'JadeAI桌面客户端', '自托管简历工具'],
      recommendedTemplates: ['modern', 'ats', 'two-column', 'developer'],
      sections: [
        {
          heading: '为什么要做一款完全免费、开源的 AI 简历工具？',
          paragraphs: [
            '市面上的在线简历工具，要么把好用的模板和 PDF 导出藏在月费订阅后面，要么免费版带着醒目水印和导出次数限制。对于求职者来说，写简历本不该被工具反复收割。',
            'JadeAI 从第一天起就坚持完全免费、开源透明、数据自主：内置 50 套专业设计模板，所有导出格式零水印，支持网页直用、Docker 一行命令私有部署，以及开箱即用的 macOS / Windows 桌面客户端。',
          ],
        },
        {
          heading: 'JadeAI 核心能力全景',
          paragraphs: ['不只是排版工具，而是贯穿简历撰写到面试通关的 AI 求职工作台：'],
          bullets: [
            '50 套专业模板：覆盖 ATS 机筛专用、程序员研发、金融投行、学术 CV、创意设计、欧式/日式等多元场景，内容与模板分离，随时一键无损切换。',
            '所见即所得拖拽编辑：模块自由拖拽排序、50 步撤销重做、主题配色/字体/页边距精细可调。',
            '全链路 AI 助手：PDF/照片旧简历一键解析导入、AI 对话润色、弱动词语法检查、JD 职位匹配度评分、10+ 语言一键翻译与定制求职信生成。',
            'AI 模拟面试与职业照：内置 6 种面试官人设进行多轮智能追问并输出复盘报告，还支持上传普通照片生成专业领英/简历职业照。',
            '6 种无水印导出格式：高清 PDF、智能一页 PDF、Word（DOCX）、HTML、纯文本 TXT 与 JSON 备份。',
          ],
        },
        {
          heading: '数据完全掌握在自己手里：网页版 + 桌面端 + Docker',
          paragraphs: [
            '不想折腾环境可以直接在线使用；在意隐私或希望完全离线保存简历，可以直接前往 GitHub Releases 下载 macOS（Apple M 芯片 / Intel）或 Windows 安装包，双击即用，所有数据与 API Key 均留存在本地设备。',
          ],
        },
      ],
    },
  },
  {
    slug: 'software-engineer-resume-tips',
    publishedAt: '2026-10-02',
    updatedAt: '2026-11-28',
    en: {
      title: 'Software Engineer Resume Tips & Examples That Land Big Tech Interviews',
      excerpt:
        'Engineering managers spend under 15 seconds scanning a developer resume. Learn how to structure your tech stack, quantify system impact, and highlight open-source projects effectively.',
      category: 'Tech Careers',
      readingMinutes: 6,
      keywords: [
        'software engineer resume tips',
        'developer resume examples',
        'programmer CV guide',
        'tech resume template',
      ],
      recommendedTemplates: ['developer', 'coder', 'engineer', 'ats'],
      sections: [
        {
          heading: 'Lead With Engineering Impact, Not a List of Duties',
          paragraphs: [
            'The biggest mistake developers make is copying their job description ("Responsible for maintaining backend APIs"). Hiring managers want to know what changed because you wrote the code.',
            'Use the Google XYZ formula: Accomplished [X] as measured by [Y], by doing [Z]. For example: "Cut checkout API p99 latency from 480ms to 95ms (80% reduction) by introducing Redis read-through caching and batching SQL queries."',
          ],
        },
        {
          heading: 'Structure Your Skills Matrix for Fast Scanning',
          paragraphs: [
            'Group technologies cleanly into 3–4 logical buckets (Languages, Frontend/Frameworks, Backend & Data, Cloud/DevOps) instead of a 40-item comma-separated wall of text. Only list tools you are comfortable discussing in a whiteboard interview.',
          ],
        },
        {
          heading: 'Make Open-Source & Side Projects Count',
          paragraphs: [
            'Especially for early-career engineers or career switchers, 1–2 well-engineered projects beat five tutorial clones. Include live URLs, GitHub stars or real users, architecture trade-offs, and test/CI practices.',
            'JadeAI’s Developer and Coder templates include a dedicated GitHub Projects section and optional QR codes so technical reviewers can jump straight to your repos.',
          ],
        },
      ],
    },
    zh: {
      title: '程序员/软件工程师简历怎么写？高通过率技术简历模板与避坑指南',
      excerpt:
        '技术面试官平均只花 15 秒初筛一份研发简历。掌握技术栈分组、性能量化指标写法与项目亮点包装，让你的大厂面试邀约率翻倍。',
      category: '技术求职',
      readingMinutes: 6,
      keywords: ['程序员简历怎么写', '软件工程师简历模板', '前端后端开发简历', '技术简历优化'],
      recommendedTemplates: ['developer', 'coder', 'engineer', 'ats'],
      sections: [
        {
          heading: '拒绝“流水账职责”，用技术指标证明工程含金量',
          paragraphs: [
            '研发简历最常见的问题是只写“负责某某模块开发与维护”。面试官更关心的是：你解决了什么技术难点、选型依据是什么、最终带来了多少可量化收益。',
            '推荐采用「场景 + 技术方案 + 量化结果」公式，例如：“针对高并发大促场景，引入多级缓存与异步削峰队列，将订单核心接口 P99 耗时从 460ms 降至 85ms，峰值 QPS 提升 3.2 倍。”',
          ],
        },
        {
          heading: '技术栈模块：分类呈现、诚实分级',
          paragraphs: [
            '把技能按「编程语言 / 前端工程 / 后端与存储 / 云原生与 AI」分成 3～4 行展示，不要把所有听过的框架堆成一堵文字墙。写在“精通/熟练”里的每一项，都要做好被深挖底层源码的准备。',
          ],
        },
        {
          heading: '用开源项目与高质量个人作品补强履历',
          paragraphs: [
            '对于校招同学或想跳槽转 AI/全栈方向的工程师，1～2 个真实上线、文档完善、有线上 Demo 或 Star 背书的项目，胜过五个千篇一律的 CRUD 练习。',
            '建议使用 JadeAI 的「开发者」「码农/极客」或「工程师」模板，配合内置 GitHub 项目模块和二维码，把你的技术实力直接递到面试官面前。',
          ],
        },
      ],
    },
  },
  {
    slug: 'ai-mock-interview-preparation',
    publishedAt: '2026-10-18',
    updatedAt: '2026-11-28',
    en: {
      title: 'How to Prepare for Job Interviews with AI Mock Interviews (STAR Method Guide)',
      excerpt:
        'Practice beats memorization. Discover how to combine your resume, target JD, and AI mock interviews to rehearse realistic follow-up questions before the real interview.',
      category: 'Interview Prep',
      readingMinutes: 5,
      keywords: [
        'AI mock interview practice',
        'STAR method interview guide',
        'job interview preparation tool',
        'behavioral interview questions',
      ],
      recommendedTemplates: ['professional', 'modern', 'executive', 'consultant'],
      sections: [
        {
          heading: 'Why Passive Reading Fails in Live Interviews',
          paragraphs: [
            'Reading 100 sample interview questions feels productive, yet candidates still freeze when an interviewer asks a pointed follow-up like "What trade-off did you reject?" or "Why did that metric dip in month two?"',
            'Simulated multi-turn mock interviews train retrieval under pressure—forcing you to articulate clear, structured stories out loud or in real time before stakes are high.',
          ],
        },
        {
          heading: 'Mastering the STAR Framework Without Sounding Robotic',
          paragraphs: ['Keep behavioral answers tight (90–120 seconds) by allocating your time intentionally:'],
          bullets: [
            'Situation (10%): One crisp sentence setting business context and stakes.',
            'Task (15%): Clarify your personal ownership versus the broader team.',
            'Action (55%): Walk through the specific decisions, trade-offs, and technical or cross-functional execution.',
            'Result (20%): Close with measurable impact and one lesson you carried forward.',
          ],
        },
        {
          heading: 'Run Targeted Rehearsals with JadeAI Mock Interview',
          paragraphs: [
            'In JadeAI’s Mock Interview room, pair your actual resume with the exact job description and choose from 6 realistic interviewer personas—from warm HR directors to tough technical leads and executive pressure-testers.',
            'After each round, review the automated scoring breakdown and concrete phrasing improvements to close weak spots before the real call.',
          ],
        },
      ],
    },
    zh: {
      title: '如何用 AI 模拟面试高效备战大厂面试？STAR 法则与高频追问拆解',
      excerpt:
        '刷再多面经，真到面试官连续追问时还是容易大脑空白。教你如何结合自己的简历与目标 JD，用 AI 模拟面试提前实战演练。',
      category: '面试实战',
      readingMinutes: 5,
      keywords: ['AI模拟面试', 'STAR法则面试回答', '大厂面试准备', 'HR面技术面追问'],
      recommendedTemplates: ['professional', 'modern', 'executive', 'consultant'],
      sections: [
        {
          heading: '为什么光背“八股文”和面经，实战依然容易翻车？',
          paragraphs: [
            '真实面试最拉分的部分从来不是第一问，而是面试官顺着你简历上的项目往下挖的 2～3 轮追问：“当时为什么不用另一个方案？”“这个指标下降你排查了哪些假设？”',
            '把被动看面经变成主动多轮对抗演练，才能在真正面对面试官时做到逻辑清晰、从容不迫。',
          ],
        },
        {
          heading: '用好 STAR 法则：控制节奏，别把故事讲散',
          paragraphs: ['高分回答通常控制在 1.5～2 分钟，重点把篇幅留给个人行动与结果：'],
          bullets: [
            'Situation（背景 10%）：一句话说清项目规模与面临的瓶颈。',
            'Task（任务 15%）：明确你个人承担的角色和硬性目标，不与团队混淆。',
            'Action（行动 55%）：讲清你做出的关键取舍、推进动作与跨团队协作方式。',
            'Result（结果 20%）：用真实数据收尾，并补充一句可复用的方法论沉淀。',
          ],
        },
        {
          heading: '用 JadeAI 模拟面试提前“预演真考场”',
          paragraphs: [
            '打开 JadeAI 顶部的「模拟面试」，关联你的简历并粘贴目标岗位 JD，即可在 6 种预设面试官角色（HR 总监、技术架构师、业务负责人、压力面官等）中自由切换。',
            '系统会基于你简历里的真实经历发起深度追问，并在结束后自动生成多维度评估报告与逐题改进建议。',
          ],
        },
      ],
    },
  },
  {
    slug: 'bilingual-english-resume-guide',
    publishedAt: '2026-11-01',
    updatedAt: '2026-11-28',
    en: {
      title: 'How to Write an English Resume for Global & Remote Tech Jobs',
      excerpt:
        'Applying to international companies or remote roles? Avoid direct word-for-word translation mistakes and format your resume to Western & global recruiter expectations.',
      category: 'Global Job Search',
      readingMinutes: 5,
      keywords: [
        'English resume guide',
        'remote job resume format',
        'international CV tips',
        'bilingual resume translation',
      ],
      recommendedTemplates: ['ats', 'euro', 'nordic', 'minimal'],
      sections: [
        {
          heading: 'Cultural Differences That Trip Up International Applicants',
          paragraphs: [
            'Resume norms vary dramatically across regions. For US, UK, Canada, and most global remote tech roles, omit personal photos, age, gender, marital status, and full street addresses to comply with anti-discrimination screening standards.',
            'In contrast, roles in Europe or Japan may follow region-specific conventions (such as CEFR language levels or structured career chronologies)—which is why selecting the right layout matters.',
          ],
        },
        {
          heading: 'Write Idiomatic Bullet Points Instead of Literal Translations',
          paragraphs: [
            'Direct translations often produce weak or awkward verbs like "Did development of" or "Participated in". Open every bullet with crisp English action verbs (Spearheaded, Architected, Streamlined, Scaled, Automated) and keep tense consistent—present tense for your current role, past tense for prior roles.',
          ],
        },
        {
          heading: 'Maintain Synchronized Bilingual Versions Effortlessly',
          paragraphs: [
            'With JadeAI’s one-click AI Resume Translation, you can draft in Chinese or English and instantly generate an idiomatic second-language version while preserving layout, metrics, and technical terminology.',
          ],
        },
      ],
    },
    zh: {
      title: '外企与海外远程岗位英文简历写作指南：中英双语简历翻译避坑',
      excerpt:
        '想投递外企、海外远程（Remote）或润欧/北美岗位？别把中文简历直接机翻！掌握英文简历的格式规范、高频动词与文化禁忌。',
      category: '外企与海外求职',
      readingMinutes: 5,
      keywords: ['英文简历怎么写', '外企简历模板', '海外远程工作简历', '中英双语简历翻译'],
      recommendedTemplates: ['ats', 'euro', 'nordic', 'minimal'],
      sections: [
        {
          heading: '投递外企与海外岗位的 4 个格式禁忌',
          paragraphs: [
            '欧美主流科技公司与外企非常重视反歧视招聘规范，英文简历通常遵循与国内不同的“减法原则”：',
          ],
          bullets: [
            '投递北美、英国、新加坡外企或全球 Remote 岗位时，不要放个人照片、年龄、性别、政治面貌或婚姻状况。',
            '简历篇幅尽量控制在 1 页（10 年以上资深履历可 2 页），使用逆序时间轴。',
            '联系方式保留邮箱、LinkedIn、GitHub、个人主页与所在城市/时区即可。',
            '若投递欧洲或日企，可优先选用 JadeAI 的「欧式」「北欧」「和风/日式」专属模板。',
          ],
        },
        {
          heading: '告别中式直译：用英文强动词和正确时态写亮点',
          paragraphs: [
            '尽量避免 “Responsible for…” 或 “Participated in…” 这类平淡开头。改用 Architected、Spearheaded、Optimized、Delivered、Scaled 等精准强动词；当前在职经历用一般现在时，过往经历统一用一般过去时。',
          ],
        },
        {
          heading: '一键生成地道中英双语版本',
          paragraphs: [
            '在 JadeAI 编辑器里写好中文简历后，点击工具栏的「AI 翻译」即可一键生成保留排版与专业术语的地道英文版，再顺手运行一次「语法检查」消除弱动词与中式表达。',
          ],
        },
      ],
    },
  },
  {
    slug: 'resume-action-verbs-quantify-impact',
    publishedAt: '2026-11-15',
    updatedAt: '2026-11-28',
    en: {
      title: 'Strong Resume Action Verbs & How to Quantify Your Achievements',
      excerpt:
        'Replace passive phrases like "Worked on" with power verbs and measurable metrics. Even if your role is not sales-focused, here is how to quantify your impact.',
      category: 'Resume Writing',
      readingMinutes: 5,
      keywords: [
        'resume action verbs',
        'how to quantify resume achievements',
        'resume bullet point examples',
        'improve resume writing',
      ],
      recommendedTemplates: ['classic', 'modern', 'consultant', 'clean'],
      sections: [
        {
          heading: 'Why Action Verbs Change How Recruiters Perceive Seniority',
          paragraphs: [
            'The first word of every bullet signals ownership level. "Helped with onboarding" sounds junior; "Redesigned onboarding workflow, cutting ramp-up time by 35% for 40+ new hires" immediately communicates leadership and operational rigor.',
          ],
        },
        {
          heading: 'High-Impact Verbs by Role Focus',
          paragraphs: ['Rotate verbs across your resume so no two consecutive bullets start the same way:'],
          bullets: [
            'Leadership & Ownership: Spearheaded, Directed, Championed, Orchestrated, Mentored.',
            'Engineering & Building: Architected, Engineered, Automated, Migrated, Refactored.',
            'Growth & Efficiency: Accelerated, Streamlined, Slashed, Expanded, Boosted.',
            'Analysis & Strategy: Diagnosed, Forecasted, Modeled, Synthesized, Benchmarked.',
          ],
        },
        {
          heading: 'How to Quantify Impact When You Don’t Own Revenue',
          paragraphs: [
            'Not every job carries a sales quota—you can still quantify scale, speed, reliability, or adoption: number of users served, hours saved per week through automation, bug reduction percentage, team size mentored, or SLA uptime improved.',
            'Use JadeAI’s built-in Grammar & Writing Quality Checker to automatically flag vague phrases and weak verbs across your entire resume and upgrade them in one click.',
          ],
        },
      ],
    },
    zh: {
      title: '告别流水账：简历高分动词清单与量化成果写法模板',
      excerpt:
        '把“参与了”“负责过”换成高含金量强动词与具体指标。哪怕不是销售岗位，也能用 5 种维度把日常工作写出亮眼数据。',
      category: '简历写作技巧',
      readingMinutes: 5,
      keywords: ['简历动词清单', '简历如何量化成果', '简历工作经历怎么写', '简历润色技巧'],
      recommendedTemplates: ['classic', 'modern', 'consultant', 'clean'],
      sections: [
        {
          heading: '每一条经历的开头动词，决定了 HR 对你职级的判断',
          paragraphs: [
            '同样一件事，写“协助团队完成新人培训”听起来像执行助理；写成“重构研发新人 Onboarding 流程，将 40+ 新成员平均上手周期从 4 周缩短至 2.5 周”，立刻体现出高级别的主人翁意识与流程洞察。',
          ],
        },
        {
          heading: '不同场景高频高分动词参考',
          paragraphs: ['尽量避免连续三条都用“负责”，按场景灵活替换：'],
          bullets: [
            '主导与管理：主导、统筹、牵头、搭建、赋能、推动落地。',
            '技术与架构：架构设计、重构、攻克、自动化、迁移升级、深度调优。',
            '效率与增长：拉升、降低、压缩、撬动、沉淀、规模化复制。',
            '分析与策略：诊断、拆解、构建指标体系、洞察、制定增长策略。',
          ],
        },
        {
          heading: '非销售/非业务岗位，怎么写出有说服力的量化数据？',
          paragraphs: [
            '即使不背营收 KPI，依然可以从 5 个维度找数字：服务规模（覆盖多少用户/团队）、效率提升（每周节省多少工时/提速百分之几）、质量稳定性（故障率/Bug 率下降多少）、成本节约（服务器/采购成本节省多少）以及复用影响力（被多少个业务线采纳）。',
            '写完初稿后，直接点击 JadeAI 编辑器里的「语法检查」与「AI 润色」，一键找出全篇弱动词和模糊表述并批量升级。',
          ],
        },
      ],
    },
  },
];

export function getBlogPost(slug: string): BlogPost | null {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

export function getLocalizedBlogPost(post: BlogPost, locale: Locale) {
  return {
    slug: post.slug,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    ...(locale === 'zh' ? post.zh : post.en),
  };
}
