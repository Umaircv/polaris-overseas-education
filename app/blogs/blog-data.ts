export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  sources?: { label: string; url: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-job-losses-and-choosing-a-course",
    category: "Careers & AI",
    title: "Is AI putting jobs at risk? What students should know before choosing a course",
    excerpt: "What the evidence says about AI and job losses, which work is most exposed, and how to choose a degree with that in mind.",
    readTime: "4 min read",
    date: "December 2026",
    intro: "Many students and parents ask the same question: will AI take the job I am studying for? Some roles are at real risk, but the evidence points to jobs changing more than jobs disappearing. Here is what current research says and how to use it when you choose a course.",
    sections: [
      { heading: "What the numbers say", paragraphs: ["The World Economic Forum's Future of Jobs Report 2025 expects 92 million jobs to be displaced worldwide by 2030 and 170 million new ones to be created. These figures cover every major trend, including the economy, climate and population change, not AI alone.", "For AI and information processing on their own, the same report expects about 9 million jobs to be displaced and 11 million to be created. These are forecasts based largely on employer surveys, so treat them as a direction, not a guarantee."] },
      { heading: "Which jobs are most exposed", paragraphs: ["The International Labour Organization estimates that one in four workers is in an occupation with some exposure to generative AI. It expects most of these jobs to be transformed rather than removed, because they still need human input.", "Clerical work has the highest exposure. Some highly digital professional and technical jobs have also become more exposed."], points: ["Higher exposure: data entry, routine office administration and other repetitive digital tasks", "Changing quickly: software, finance, media and other computer-based professions", "Often harder to automate: hands-on, in-person and care-based work"] },
      { heading: "Are graduates already affected?", paragraphs: ["Researchers do not agree yet. Stanford researchers, using US payroll data up to June 2026, found that employment for workers aged 22 to 25 in the most AI-exposed occupations was about 19% lower than if it had kept pace with less exposed work. They describe this as an early signal, not proof that AI is the cause.", "Another study, covering US graduates in summer 2026, found no clear rise in unemployment among recent graduates overall. The sensible reading is that competition for some first jobs may be tougher, so practical experience matters more."] },
      { heading: "How to choose a course with AI in mind", paragraphs: ["You do not need to avoid a subject you enjoy because of AI, and you do not need to study computer science to be safe. Look for a programme that builds strong subject knowledge and teaches you to use modern tools well."], points: ["Check that modules are current and include digital or data skills", "Prefer courses with internships, placements or real projects", "Look for work that needs judgement, communication and responsibility", "Ask the university for recent graduate employment information", "Check professional licensing rules in the country where you want to work"] },
      { heading: "Skills worth building in any degree", paragraphs: ["Whatever you study, these skills help you work with AI instead of competing against it. Start before you travel and keep examples of your work."], points: ["Using AI tools responsibly and checking their answers", "Problem solving and critical thinking", "Clear writing, speaking and teamwork in English", "Basic data skills", "Willingness to keep learning after graduation"] },
    ],
    sources: [
      { label: "World Economic Forum: Future of Jobs Report 2025", url: "https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/" },
      { label: "International Labour Organization: Generative AI and Jobs, 2025 update", url: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure" },
      { label: "Stanford Digital Economy Lab: Canaries in the Coal Mine, August 2026 update", url: "https://digitaleconomy.stanford.edu/news/canariesaug26/" },
      { label: "IZA, September 2026: The Early Impacts of AI on Employment among Recent College Graduates", url: "https://docs.iza.org/dp18945.pdf" },
    ],
  },
  {
    slug: "how-to-choose-a-study-abroad-course",
    category: "Course selection",
    title: "How to choose the right study-abroad course",
    excerpt: "A practical framework for comparing programme content, entry requirements, cost and career direction.",
    readTime: "6 min read",
    date: "August 2026",
    intro: "The right course is not simply the one with the most attractive title. It should fit your academic background, your budget, your learning interests and the kind of work you hope to do after graduation.",
    sections: [
      { heading: "Begin with the outcome", paragraphs: ["Write down the skills you want to build and the type of role, research area or industry you want to enter. This gives you a useful standard for comparing programmes."], points: ["Target career direction", "Skills you need to gain", "Countries where that field is strong"] },
      { heading: "Compare modules, not only titles", paragraphs: ["Two programmes with similar names can have very different content. Review compulsory modules, electives, research options, internships and the final project."], points: ["Core modules", "Assessment style", "Internship or placement options", "Research and thesis requirements"] },
      { heading: "Check the complete cost", paragraphs: ["Consider tuition, application fees, visa expenses, accommodation, insurance and everyday living costs. A lower tuition fee does not always mean a lower total budget."] },
    ],
  },
  {
    slug: "scholarship-application-checklist",
    category: "Scholarships",
    title: "A scholarship application checklist that keeps you organised",
    excerpt: "The documents, timelines and quality checks that matter before you press submit.",
    readTime: "5 min read",
    date: "August 2026",
    intro: "Scholarship applications are easier to manage when you separate eligibility, documents and deadlines into a simple system. Start early and verify every requirement from the official provider.",
    sections: [
      { heading: "Confirm eligibility first", paragraphs: ["Read the current criteria carefully. Check nationality, academic level, intended programme, age limits, language requirements and financial conditions before investing time in an application."] },
      { heading: "Build one master document folder", paragraphs: ["Keep clear, correctly named copies of your core documents. Create a separate checklist for every scholarship because requirements can differ."], points: ["Degree and transcripts", "Passport or identity document", "Language evidence", "CV and motivation letter", "Financial or family documents where required"] },
      { heading: "Leave time for review", paragraphs: ["Submit before the final day whenever possible. A careful review should confirm names, dates, programme details, file formats and whether every required upload opens correctly."] },
    ],
  },
  {
    slug: "ielts-preparation-plan",
    category: "IELTS",
    title: "Build an IELTS preparation plan around your target band",
    excerpt: "Move from general practice to focused improvement in listening, reading, writing and speaking.",
    readTime: "5 min read",
    date: "August 2026",
    intro: "Effective IELTS preparation starts with an honest diagnostic test. Once you know your current level, you can spend more time on the tasks that will make the biggest difference.",
    sections: [
      { heading: "Set a realistic timeline", paragraphs: ["Your preparation length depends on the gap between your current performance and target band. Build weekly goals and leave time for full practice tests."] },
      { heading: "Balance all four skills", paragraphs: ["Do not allow your strongest module to hide a weakness elsewhere. Track listening, reading, writing and speaking separately."], points: ["Timed listening and reading", "Structured writing feedback", "Recorded speaking practice", "Weekly score review"] },
      { heading: "Practise under test conditions", paragraphs: ["As your exam approaches, complete full timed sections with the same limits you will face on test day. Review errors after every attempt."] },
    ],
  },
  {
    slug: "documents-for-university-applications",
    category: "Admissions",
    title: "Documents students commonly need for university applications",
    excerpt: "A starting guide to academic, language, identity and supporting documents.",
    readTime: "7 min read",
    date: "August 2026",
    intro: "Requirements vary across countries, universities and programmes. This guide is a planning checklist, not a replacement for the current instructions on an institution's official application page.",
    sections: [
      { heading: "Academic documents", paragraphs: ["Prepare clear degree, transcript and school-level records as required. Some institutions may request grading explanations, certified copies or translations."], points: ["Degree or provisional certificate", "Official transcripts", "Secondary and higher-secondary records", "Course descriptions when requested"] },
      { heading: "Application documents", paragraphs: ["Common supporting material includes a CV, statement of purpose or motivation letter, references and a portfolio for relevant creative programmes."] },
      { heading: "Identity and language evidence", paragraphs: ["Check passport validity early. Confirm whether the programme requires IELTS, another recognised test or accepts alternative proof of English."] },
    ],
  },
  {
    slug: "student-visa-file-preparation",
    category: "Student visas",
    title: "How to prepare a clear and consistent student visa file",
    excerpt: "Keep your academic plan, finances and supporting documents aligned and easy to verify.",
    readTime: "6 min read",
    date: "August 2026",
    intro: "A visa file should tell one consistent story: why you chose the programme, how it fits your background, how the study will be funded and how every claim is supported by documentation.",
    sections: [
      { heading: "Follow the official checklist", paragraphs: ["Visa requirements change. Use the current embassy, consulate or authorised visa-centre instructions for your application location and visa category."] },
      { heading: "Keep information consistent", paragraphs: ["Names, dates, addresses, academic history, employment details and financial information should match across forms and supporting documents."] },
      { heading: "Explain your study plan clearly", paragraphs: ["Your programme choice should make sense in relation to your previous education and future direction. Be accurate and avoid claims that cannot be supported."], points: ["Why this course", "Why this institution and country", "How studies will be financed", "How the programme supports your future"] },
    ],
  },
];

