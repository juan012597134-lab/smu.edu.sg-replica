import { Programme, ResearchPillar, NewsArticle, SMUEvent, SocialPost } from "./types";

export const PROGRAMMES_DATA: Programme[] = [
  // Undergraduates
  {
    id: "undergrad-1",
    name: "Bachelor of Business Management (BBM)",
    level: "undergraduate",
    description: "Uniquely designed with a broad-based curriculum to develop versatile, leaders of tomorrow with sharp business acumen and global mindset.",
    duration: "4 Years",
    school: "Lee Kong Chian School of Business",
    careerPaths: ["Investment Banker", "Brand Manager", "Management Consultant", "Entrepreneur"]
  },
  {
    id: "undergrad-2",
    name: "Bachelor of Science (Computer Science)",
    level: "undergraduate",
    description: "Equips students with solid computer science fundamentals, major-specific specialized knowledge, and a strong capability in IT product development.",
    duration: "4 Years",
    school: "School of Computing and Information Systems",
    careerPaths: ["Software Engineer", "Solutions Architect", "Data Scientist", "Cybersecurity Specialist"]
  },
  {
    id: "undergrad-3",
    name: "Bachelor of Laws (LLB)",
    level: "undergraduate",
    description: "Combines rigorous legal training with business perspective, featuring interactive seminar learning to prepare stellar global advocates.",
    duration: "4 Years",
    school: "Yong Pung How School of Law",
    careerPaths: ["Corporate Lawyer", "Litigator", "Legal Counsel", "Public Administrator"]
  },
  // Postgraduates
  {
    id: "postgrad-1",
    name: "Master of Business Administration (MBA)",
    level: "postgraduate",
    description: "An accelerated, interactive program designed to hone your leadership and management skills, preparing you to lead across complex international environments.",
    duration: "12 Months (Full-Time)",
    school: "Lee Kong Chian School of Business",
    careerPaths: ["Chief Operating Officer", "Strategy Director", "Senior VP of Operations"]
  },
  {
    id: "postgrad-2",
    name: "Master of Science in Wealth Management",
    level: "postgraduate",
    description: "Ranked 1st in Asia and 3rd globally, this specialized degree prepares elite professionals in asset management and financial advisory.",
    duration: "12 Months",
    school: "Lee Kong Chian School of Business",
    careerPaths: ["Portfolio Manager", "Private Banker", "Wealth Advisor", "Financial Analyst"]
  },
  {
    id: "postgrad-3",
    name: "Ph.D. in Computer Science",
    level: "postgraduate",
    description: "Conduct high-impact research in areas like AI, cybersecurity, software engineering, and mobile systems alongside world-renowned faculty.",
    duration: "4-5 Years",
    school: "School of Computing and Information Systems",
    careerPaths: ["Research Scientist", "AI Engineer", "Academic Professor", "Tech Lead"]
  },
  // Professional
  {
    id: "prof-1",
    name: "Advanced Certificate in FinTech & Digital Transformation",
    level: "professional",
    description: "Master emerging financial technologies, blockchain, machine learning in finance, and strategies to lead digital reinvention.",
    duration: "3 Months (Part-Time)",
    school: "School of Computing and Information Systems",
    careerPaths: ["FinTech Specialist", "Digital Transformation Lead", "Innovation Manager"]
  },
  {
    id: "prof-2",
    name: "Advanced Certificate in Sustainability Leadership",
    level: "professional",
    description: "Equips managers with frameworks to lead green initiatives, ESG compliance, sustainable operations, and social responsibility standards.",
    duration: "2 Months (Part-Time)",
    school: "College of Integrative Studies",
    careerPaths: ["Sustainability Director", "ESG Analyst", "Corporate Social Responsibility Lead"]
  },
  {
    id: "prof-3",
    name: "Executive Leadership Development Programme",
    level: "professional",
    description: "An intensive executive education track designed for high-potential C-level executives to navigate global disruptions and lead strategic changes.",
    duration: "5 Days (Intensive)",
    school: "SMU Executive Development",
    careerPaths: ["Managing Director", "Chief Executive Officer", "Executive Director"]
  }
];

export const RESEARCH_PILLARS_DATA: ResearchPillar[] = [
  {
    id: "research-1",
    title: "Digital Transformation",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvvKEC84577NQ1-XCIZNuTBy8JnZs8JyUEdk8uMJEwGj6RhuH1fkBpKLTrT5Gf_y9H1D04RzWVgpkhRoZ0j56I2ouLlu1vMp7xQbHs0nS1vNjRwnVOJeTo4vEMnsL2OXLtWJ-RF_V5iWOwwDQMK-dKFl_Ia0GtR_zYlMKaNp5UaMzKO0x60wzjN_YWYfutlV0u9f2Oh8U041wq1HcChiS7nBnzH7FxcHBadM5dSCyMAex1Z6KhJwIYTCrY",
    shortDesc: "Leading research on artificial intelligence, cybersecurity, human-computer interaction, and organizational business models in the digital age.",
    fullDesc: "Our Digital Transformation pillar drives the integration of cutting-edge technology into every aspect of business and society. We focus on constructing robust frameworks for secure cloud architectures, exploring ethical implementations of large language models, and developing computational social science methodologies to better understand online behavior. Through our state-of-the-art labs, SMU partners with global tech giants to pilot smart city solutions and scalable enterprise strategies.",
    projects: [
      { title: "Securing Decentralized Financial Ecosystems", leader: "Prof. Tan Cheng Han", year: "2025" },
      { title: "Ethical AI in Healthcare Diagnostics", leader: "Dr. Michelle Lim", year: "2026" },
      { title: "Smart City Traffic Management Optimization", leader: "Prof. Rajesh Kumar", year: "2026" }
    ]
  },
  {
    id: "research-2",
    title: "Growth in Asia",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuZm2WJTcU-es8KY8R2O5Ch_R3dZnBq2kSvwXy0Cscl241doA9PBmdljjJgk819DJ5y-tFm8gTa-y-UdQRAKhLaS9Zsv2Hg6HPS6BpcYRGg4S2lSKgsGJLNkYQCTkvhm39R1ckSa-dzCBXRU0chueE-zSYoK4i9WuiiEuK17r4yb63XvDbmbfeMf0C8-5Bz5LeyEQwVqKhPb7UTGgxGub_LCn3y1j6CFn4hmTOExTLwc_B-Rweq4h9bfas",
    shortDesc: "Analyzing market entry, macroeconomic policies, regional integration, consumer behaviors, and urban development across key Asian economies.",
    fullDesc: "As an urban university in the heart of Singapore, SMU is uniquely positioned to analyze and influence the rapid economic growth of Asian economies. We look closely at trade corridors, digital commerce expansion in ASEAN countries, and changing demographic landscapes. Our researchers work on concrete policy recommendations to support inclusive growth, ensuring that smaller businesses can participate effectively in international value chains.",
    projects: [
      { title: "E-Commerce Regulation and Integration in ASEAN", leader: "Prof. Yeo Tiong Min", year: "2025" },
      { title: "Post-Pandemic Consumer Resiliency in Megacities", leader: "Dr. Fiona Zhao", year: "2025" },
      { title: "Micro-Financing Strategies for Rural Development", leader: "Prof. David Lee", year: "2026" }
    ]
  },
  {
    id: "research-3",
    title: "Sustainable Living",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLv4sWODZuOyNJqfG6fNSg4qPPGiIajCtSmv4Nh7RRulFZfpuCQfAfaSUAeW22TeEpw0N9z7suHUMfP8w4ACNP2AuHGUXxNfQI7j4sK8Iz_tr52F2Q44ffy6uwTBoj0j5iXWS4slpfrT4A_PB8m2hxFQsdV4eOMHRSgD82wgrr96BYuMfeWhD2qfTSOv0LmGFmrt6w_OQfJ8LtBsepkmbi81zhXm9SYC6QXGcxSSLW9CmC4BOhP4SN8tJQ",
    shortDesc: "Advancing knowledge in ESG metrics, urban sustainability solutions, green supply chains, and environmental law to support sustainable lifestyles.",
    fullDesc: "Addressing the global climate crisis is at the core of SMU's research mission. The Sustainable Living pillar brings together experts from business, law, and computing to analyze climate risk pricing, investigate supply chain decarbonization, and design low-carbon building systems. We also emphasize sustainable public policy, contributing directly to Singapore's Green Plan 2030 through applied research.",
    projects: [
      { title: "Green Bonds and Carbon Credit Accounting Standards", leader: "Dr. Winston Chow", year: "2025" },
      { title: "Optimizing Solar Battery Allocation in Urban Districts", leader: "Prof. Angela Goh", year: "2026" },
      { title: "Legal Liability and Enforcement of Cross-Border Carbon Laws", leader: "Prof. Goh Yihan", year: "2026" }
    ]
  }
];

export const NEWS_ARTICLES_DATA: NewsArticle[] = [
  {
    id: "news-1",
    title: "SMU's Impact Agenda Accelerates on a Global Stage",
    category: "SMU News",
    date: "25 Jun 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgUPhVT2pLm4KGXUBTIOawKcadlLojhSdUl9MkSSq0glGZ6EsvZBMe5-csbxWhdC7dc214op6AozWgdX9mq7W27rhZSoDjp8NJWiwGGZOMuweHZ2GW35VMfx15sXuoW6Sg5hsN7y5iG9AUaNfKrFX_4eBxj_h5nwe1cDLSh8dVFtl-KQFRABTuDheevuRVJtkYAF2TKUfT9bQeX9Hsuk3UJjKGQ2lm4Lkv1d-8IUnw84Buh0X6rNfMqX1dwJ_YDmDeU5_wHLyrajQ",
    author: "Elena Chua",
    content: "Singapore Management University's strategic impact agenda has made massive strides internationally, with several collaborative initiatives in Europe, the Americas, and Southeast Asia. The focus is to address pressing societal needs such as digital inclusion, elderly care frameworks, and AI governance. Leaders from international think tanks have praised SMU for pioneering the integration of academic theories with hands-on community projects that deliver measurable improvements to standard of living indexes."
  },
  {
    id: "news-2",
    title: "SMU brings research, innovation and talent to World Cities Summit 2026",
    category: "SMU Engage",
    date: "24 Jun 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKoyazctmpuhSTege4QPng-DkjXIEzilFInRH9PWsWv7ldhneRS8oMXlO6p4UGqeHSBRELgajlX2CwHeKPyLJ_Xo7m2KNOfHABLNbKRS8J30hdmxMNYv3nYUeHvB1ySFxxjRJVF9_BO8y8mEYLs4cc07ImHyH91EkselLmV0sIDvORRALHkfSTE1MC455GpNwxFsfED4VUobTe9utkDBK-FAf-YoUHwWU63fLOR3CVh8cDbIuCcOtJ7EI-JnP5ij_SuHSWj-na9kA",
    author: "Marcus Tan",
    content: "At the World Cities Summit 2026, SMU was front and center, presenting cutting-edge research and interactive demonstrations on smart city planning, circular water systems, and decentralized power grids. SMU delegates engaged in active panels alongside global mayors and urban planners. Highlighted projects included an AI-driven system that manages localized delivery emissions in Singapore's downtown core, demonstrating our capability to convert theoretical computer science into actionable municipal systems."
  },
  {
    id: "news-3",
    title: "SMU Impact Stories: From Human Rights to the Finish Line",
    category: "SMU Blog",
    date: "23 Jun 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBHGEkxDl-G8t3fmNbldH655CrZ5Ky7FY3Y2L9dT2gy7HMpAhXpCAd1twBOkNo0Y_mfBlCSs2FY_4GtFLJK2jnOL6Z0yO6WYwaUdANw4cMFvXpuN2m_X5UNTuXRaEnl5HUS5m7lC_y2HMhG2kXLayQwHqv_fCeoV5bnvi2AG1a6VXpQ9ZbIyaxkA0XeVLXn5Mr13T_gGIROA0aOlCCawivWbB3ZsE7B4PylLeH5fN2mQPafUSpXF317Gr8Kqc7FRPi_gU22GB3FYY",
    author: "Sarah Jenkins",
    content: "This edition of SMU Impact Stories follows student-athlete Bryan Lim, who balances a rigorous double major in Law and Political Science with training for the upcoming regional championships. Bryan's story represents the true SMU spirit of tireless ambition, demonstrating how his legal advocacy work on migrant workers' human rights directly influences his dedication on the track. Under Bryan's leadership, the SMU Athletics Club has also raised over $20,000 for local low-income community athletic centers."
  },
  {
    id: "news-4",
    title: "Spinning a solid career from TikTok fame",
    category: "SMU Engage",
    date: "16 Jun 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2a5rVmfeLa23ICpWtP8Im9YIEbWOCTJsJo25Ko27qS3zA8VJ-1ai8zi9AwedQIufnSvB-E4vjPfmSsu9OEcZrkk-qdX9FAkm1wj0ahxk48EpeQAljXelOIJ4YVHsJ2AWcPEnRtCAProisGiRwCvY2DgVqglxD1Zms652hm9esHRcAf4Tl-lmFh4plEsJTIjpAgExWEXF0X3Sr-ArYY_kEKsn3bR5YoJds6xlFG-VMSsMt2h4ihKMji_ZaJdt7oZrCXhsMXBf3bzU",
    author: "David Ong",
    content: "Many see TikTok as a place for simple trends, but SMU Business alumna Cheryl Lim has successfully parlayed her 1.2 million followers into a multimillion-dollar marketing and branding agency. Cheryl attributes her success to SMU's hands-on marketing coursework, which focused deeply on behavioral statistics, customer analytics, and agile startup execution. Today, her company 'InfluenceX' handles corporate branding for major financial institutions looking to connect with Gen Z demographics across Singapore."
  }
];

export const EVENTS_DATA: SMUEvent[] = [
  {
    id: "event-1",
    title: "Short-term Study Programme",
    description: "Study and live abroad for 2 to 4 weeks during SMU's term breaks through fee-based programmes across Europe and Asia. Explore local industries, culture, and build life-long global networks.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuyRgHhfkOgH6WBrhLz8LRYpQO1tkhZQVLuT857u1BtT98n-y4t-I0pE5K8DR4RWtuq9yeNxlpatcIRHjX5hB5XoyciSgCoo1qw3EHXpNqP6eL38oPZ5Wa6DEJQEUoZdf4gYEftKcY0KOngtrrBW9FB2gCGD-KFxlEC0c4kL5tZ1sEHowXijPHf8LBA7vVAhED_JWSnbuJvd1Z6zrmbNRF15G1ys-IiXPyNfrenPJWwG471gVDT6LiGTA",
    date: "Oct 15 - Nov 12, 2026",
    time: "Flexible Study Hours",
    location: "Partners across London, Seoul, and Munich"
  },
  {
    id: "event-2",
    title: "Global Summer Programme",
    description: "Gain new insights on Asia, Sustainability, and Digital Intelligence from SMU faculty through interactive classes. This 4-week credit-bearing program brings together international students for high-impact lectures and site visits.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvaJ0IDSW5YRXSRVPpAmfoO3erlFx7CijRDq_QFltuMr0N40VXy0GtAzhz3cBU8QBevZRup4ozwSFr5zcgdK1H6ExrD-juDkuKeJ_U1ojrfjUiBPXVkNK4hGWgGcKpI5HMqi-x1hdjdNSVjqexIVhPyQCWX-twXs6EnhDyEV8oaZWCK4GUW9QY44hFcsVoWuLMXhCcs6kCryqzzeodIlSEfb7HOl7xA2-5q_fR0tJj0VPUMoGkSs-RczQ",
    date: "July 1 - July 28, 2026",
    time: "09:00 AM - 04:00 PM Daily",
    location: "SMU Downtown Campus & Innovation Center"
  },
  {
    id: "event-3",
    title: "SMU Commencement 2026",
    description: "Join us for the culmination of hard work, dedication, and resilience of our graduating cohort. Celebrate achievements, cherish memories, and embrace new beginnings alongside family, friends, and faculty.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTOLe5CE387Cg2rD6HP0qXtQzzcbr5AbjBuIzLJggPRUCT_XDzx0cUXRFLwGty5d5R4_uVWHMRqtfP-LDBI3KB6wE4zF525XEe1_suVBbIsvApq9UDJ2-ACAfdeJCGSbK4ZKt-K_cCEETLTyV2DUgfR_haRXu63kIRJ9Y7b-cqjXlL8H1XuOBXFU2i8Hsd7TD_Ao2m_K4J0PaNtlvHBFr97PAT20DynMWKdhi7cvSKaDNiIbvHb0FJvIHM9Lt2JdRYy9ko9873-ZE",
    date: "July 31 - August 4, 2026",
    time: "Session Times Vary by School",
    location: "Suntec Singapore Convention & Exhibition Centre"
  }
];

export const SOCIAL_POSTS_DATA: SocialPost[] = [
  {
    id: "post-1",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw-__oz0tnuHE22_tvPxjP3JK2bwuHQYKx4JI1gW8MLMlHEMkzaT4giSBuH6qrM7hn9AinvSPUErlWw4BPTXRITZejIhP_S2olU1KNHUlKzswAPxGMoYIFjSwt7yBizlZ6IZESOjkBZB66Er8_jJ4R_yAr3F5ddDsfpvV9QoGd89dfAJE0RtCXEDgcx1UOYh9ScY48tiREhuV_VcKIxFBWATZad5gYegdBaTr71dLk2NQz_Mms2kQi3CrAG9b-m1Pql4YODl3qPYI",
    likes: 1240,
    commentsCount: 42,
    comments: [
      { user: "amanda_lee", text: "The presentation came together so well! Best group ever!" },
      { user: "jason_lim", text: "Is that the study lounge on Level 4? Love the natural lighting." },
      { user: "smu_alumni", text: "Reminds me of my project group days back in 2021!" }
    ],
    caption: "Late afternoon brainstorms at the Li Ka Shing Library. Collaborative energy is always high! ✨ #sgsmu #smulife #studentcollaboration #campusvibes",
    isVideo: true
  },
  {
    id: "post-2",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChBWLcTm3Yx1ioFPnkGZ35o1_CUQlvx5eoNBwcQseFXgGB_O_flKHJeFA001622IpjSLtCKZrUc-bNmX8tlPVGkhoiOazzqBnkUAmICpKH6c-4nAGgyAhSbZUUbGuFxTb07qksg3T7Lsp0UQ9oZFG99h1yHXhmisN4v-zGaLpTUBuNwygpfv3-zGQVLZUp2geYzDQOeOyr-ITvZGeK45seGllV5c7LWUYC7fEydsuu-X3gcjw4CenU0G803ZJ2mpbORgO7ITQc4K0",
    likes: 852,
    commentsCount: 18,
    comments: [
      { user: "shawn.goh", text: "The architectural lines of SMU are unmatched." },
      { user: "wanderer_sg", text: "This staircase looks like a work of art!" }
    ],
    caption: "Finding symmetry in the heart of our campus library. Architecture that inspires scholarship. 🏛️🔍 #sgsmu #smuarchitecture #libraryvibes #instasg",
    isVideo: false
  },
  {
    id: "post-3",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXNPH5jeppwll0tFrmmoxwFhhOqsXkYKhlCAl7ssX81rukmvME879TAN0cm2kYiKlNOecHUbg17QvF8-oK6jlrxmsBs9ewpB1xosn8McZi4KIRjOfmbEDFgyreSj67ga6AKWIkcsInO47PgAffgzZOQi3zexNnTsrEpMRnKmNKTjBhOcsvuhHwb2gj2kKSV8ZljCE62Z78RD4bGs_jrwIqoHwVkfON82WRgtWWPHxPGI82cfpKj3ivKpmYDDBP8n02W_8S7BTeLN0",
    likes: 934,
    commentsCount: 23,
    comments: [
      { user: "coffee_lover_sg", text: "Need one of those red cups right now before my midterms!" },
      { user: "smu_shop", text: "Available now at the university bookstore!" }
    ],
    caption: "Starting a productive week with premium coffee and lush green surroundings. Let's do this! ☕️🌿 #sgsmu #campusgreen #coffeesg #studyessentials",
    isVideo: false
  },
  {
    id: "post-4",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBICDFOjzazdys0V8hLgORH0-P3qIBJHaOpfwHNOOy0VxqAXKHT1D7w15PQntUobtqo_LuxjZ97oiBgOGtbDp6liFNYNiPMy-pINTXBpMz_p_FZeOpqodf2xdIOSmFPGVuTYvJW_b45Sh8TmTeNG84A_mUlWvPF_5vWBmaD4VeiPZ4XIDvzMxryssj347Gr2HeX0oYtqCPTxjOtsuaR9UWvLw3lcUP2IIUHn0uakOY4UYdw6ngCRhZzbDyPKrLE7NNnDcZrhRTlsOw",
    likes: 1423,
    commentsCount: 51,
    comments: [
      { user: "michelle.tan", text: "Such an insightful talk! Glad I RSVP'd." },
      { user: "prof_lee", text: "Great turnout. Wonderful discussions with our guest speaker." }
    ],
    caption: "Full house at the Mochtar Riady Auditorium for the Global Leadership Panel today. Big ideas from world leaders! 🎤💡 #sgsmu #globalleaders #smuevents #seminar",
    isVideo: false
  }
];
