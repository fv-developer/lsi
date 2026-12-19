export type MessageRole = "user" | "assistant";
export type FeedbackValue = "up" | "down" | null;
export type DateGroup = "Today" | "Yesterday" | "Previous 7 Days" | "Older";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  feedback?: FeedbackValue;
  followUps?: string[];
}

export interface Conversation {
  id: string;
  title: string;
  dateGroup: DateGroup;
  updatedAt: string;
  programmeTag?: string;
  messages: ChatMessage[];
}

export interface SuggestedPrompt {
  id: string;
  title: string;
  subtitle: string;
  prompt: string;
  category: string;
}

export interface KnowledgeDocument {
  id: string;
  name: string;
  category: string;
  fileType: "PDF" | "DOCX" | "TXT";
  size: string;
  updatedAt: string;
  chunks: number;
  status: "Indexed" | "Processing" | "Outdated";
}

export interface AiConfiguration {
  assistantName: string;
  badgeText: string;
  welcomeHeadline: string;
  welcomeSubtext: string;
  systemInstructions: string;
  geminiModel: string;
  dailyMessageLimit: number;
  maxOutputTokens: number;
  enabled: boolean;
  suggestedPrompts: SuggestedPrompt[];
}

export interface ConversationLogEntry {
  id: string;
  studentName: string;
  studentEmail: string;
  programme: string;
  date: string;
  messageCount: number;
  feedback: "Positive" | "Negative" | "Neutral";
  tokensUsed: number;
  previewMessages: { role: MessageRole; content: string; time: string }[];
}

export const DEFAULT_SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    id: "sp-1",
    title: "Explore Available Programmes",
    subtitle: "Compare B.Sc. (Hons)*, M.Sc., PG Diploma & DHIL side by side",
    prompt: "Compare all available programmes at LSI in a table with duration, eligibility, and format.",
    category: "Programmes",
  },
  {
    id: "sp-2",
    title: "Understand Programme Details",
    subtitle: "Curriculum, food labs, clinical rotations & Mumbai University affiliation",
    prompt: "Tell me in detail about the B.Sc. (Hons)* in Integrative Nutrition & Dietetics programme.",
    category: "Curriculum",
  },
  {
    id: "sp-3",
    title: "Get Career Guidance",
    subtitle: "Hospital dietetics, sports nutrition, wellness coaching & nutripreneurship",
    prompt: "What career opportunities and placement support does LSI offer after graduation?",
    category: "Careers",
  },
  {
    id: "sp-4",
    title: "Check Admission and Eligibility",
    subtitle: "Eligibility criteria, documents, interview process & fee instalments",
    prompt: "What is the admission procedure, eligibility criteria, and fee payment schedule at LSI?",
    category: "Admissions",
  },
  {
    id: "sp-5",
    title: "Get Personalised Education Counselling",
    subtitle: "Find the right LSI programme and Mumbai campus for your background",
    prompt: "I just completed 12th Science and I'm looking for a NEET alternative in healthcare. Which LSI programme fits me best?",
    category: "Counselling",
  },
];

export const INITIAL_MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-compare",
    title: "LSI Programme Comparison (2026-27)",
    dateGroup: "Today",
    updatedAt: "10:24 AM",
    programmeTag: "All Programmes",
    messages: [
      {
        id: "m-c1",
        role: "user",
        content:
          "Compare all available programmes at LSI in a table with duration, eligibility, and format.",
        timestamp: "10:22 AM",
      },
      {
        id: "m-c2",
        role: "assistant",
        timestamp: "10:22 AM",
        feedback: "up",
        content: `### LSI Academic Programmes Overview (AY 2026-27)

Lifeness Science Institute (LSI) offers **4 University of Mumbai-affiliated programmes** across undergraduate, postgraduate, and diploma tracks:

| Programme | Level | Duration | Format | Eligibility |
| --- | --- | --- | --- | --- |
| **B.Sc. (Hons)* in Integrative Nutrition & Dietetics** | Undergraduate | 3 yrs (B.Sc.) / 4 yrs (Hons, NEP 2020) | On Campus & Food Labs | 10+2 from any stream (PCB preferred) |
| **M.Sc. in Integrative Nutrition & Dietetics** | Postgraduate | 2 years (4 Semesters) | On Campus & Food Labs | Graduation in any discipline (Foods/Nutrition/Life Sciences preferred) |
| **PG Diploma in Holistic Lifestyle & Wellness Coaching** | PG Diploma | 1 year | Hybrid Learning | Graduate in any discipline |
| **Diploma in Health & Integrative Lifestyle (DHIL)** | Foundation Diploma | 6 months | Online | 10+2 students & health enthusiasts |

#### Key Highlights
* **University Recognition:** Offered through 4 University of Mumbai-affiliated autonomous colleges — **MKES Khandwala College (Malad)**, **B.K. Birla College (Kalyan)**, **Laxmichand Golwala College (Ghatkopar)**, and **Bombay College of Pharmacy (Kalina, Santacruz)**.
* **Practical Exposure:** Built-in Food Labs, clinical case studies, hospital rotations, and industry visits (Amul, National Food Laboratory, and more).
* **Official Links:** You can explore full syllabi on the [Programmes Page](/programs) or start your application via [Admissions](/admissions).`,
        followUps: [
          "Which campuses offer M.Sc. in Integrative Nutrition?",
          "Compare B.Sc. (Hons)* vs PG Diploma for career outcomes",
          "What documents are needed to apply?",
        ],
      },
    ],
  },
  {
    id: "conv-eligibility",
    title: "Admission Eligibility & Fee Schedule",
    dateGroup: "Today",
    updatedAt: "9:15 AM",
    programmeTag: "Admissions",
    messages: [
      {
        id: "m-e1",
        role: "user",
        content:
          "What is the admission procedure, eligibility criteria, and fee payment schedule at LSI?",
        timestamp: "9:14 AM",
      },
      {
        id: "m-e2",
        role: "assistant",
        timestamp: "9:15 AM",
        feedback: null,
        content: `### LSI Admission Procedure & Fee Instalment Overview

Here is the complete 3-step admission process for **Academic Year 2026-27**:

#### 1. Check Eligibility
* **Undergraduate (B.Sc. Hons*):** 10+2 examination from any stream (*Physics, Chemistry, Biology & related subjects preferred*).
* **Postgraduate (M.Sc. / PG Diploma):** Graduation in any discipline (*B.Sc. in Foods, Nutrition & Dietetics, Home Science, Microbiology, or Biological Sciences preferred*).

#### 2. Step-by-Step Application Process
1. **Apply:** Submit the duly filled Provisional Application Form with self-attested copies of 4 passport-size photographs, 10th & 12th marksheets, graduation marksheets (PG applicants), exam hall ticket/admit card (if results are awaited), and the University of Mumbai form.
2. **Entrance / Evaluation:** Shortlisted applicants complete a personal interview (or online/telephonic interview for outstation candidates) assessing academic background, goals, and self-awareness.
3. **Selection & Payment:** Selected students are notified via phone/email.

#### 3. Fee Instalment Schedule Summary

| Track | First Instalment Timing | Counselling Support |
| --- | --- | --- |
| **Undergraduate (B.Sc.)** | Payable along with the application form | Free 1-on-1 counselling (10 AM - 6 PM) |
| **Postgraduate (M.Sc. / PG Diploma)** | Within 7 days of selection announcement | Free 1-on-1 counselling (10 AM - 6 PM) |

*Note: Exact annual tuition varies slightly by partner campus. You can [book a free counselling session](/contact-us) or call **+91 86459 31111** for the official fee brochure.*`,
        followUps: [
          "Can I apply if my 12th board results are awaited?",
          "Is there an entrance exam for M.Sc.?",
          "Book a free career counselling call",
        ],
      },
    ],
  },
  {
    id: "conv-counselling",
    title: "NEET Alternative & Career Pathways",
    dateGroup: "Yesterday",
    updatedAt: "Yesterday",
    programmeTag: "B.Sc. (Hons)*",
    messages: [
      {
        id: "m-n1",
        role: "user",
        content:
          "I completed 12th Science and want a healthcare career alternative to NEET/MBBS. Is B.Sc. at LSI a good fit?",
        timestamp: "4:10 PM",
      },
      {
        id: "m-n2",
        role: "assistant",
        timestamp: "4:11 PM",
        feedback: "up",
        content: `### B.Sc. (Hons)* in Integrative Nutrition & Dietetics — A Strong NEET Alternative

Yes — LSI's **B.Sc. (Hons)* in Integrative Nutrition & Dietetics** is specifically designed for 12th-grade students seeking a respected, science-backed healthcare career without requiring NEET.

#### Why Students Choose This Track
* **Clinical + Holistic Depth:** Combines biochemistry, anatomy, medical nutrition therapy, and lifestyle medicine (sleep, stress, gut health, and exercise).
* **NEP 2020 Flexible Structure:** Complete a 3-year Bachelor's degree or continue to the 4th year for **Honours (Hons)** with supervised hospital/industry internships.
* **Career Pathways:** Clinical Dietitian, Hospital Nutritionist, Sports & Performance Nutritionist, Food Product Developer, Research Associate, or Nutripreneur.

Would you like to compare **campus locations** (Malad, Kalyan, Ghatkopar, Santacruz) or see the **semester-by-semester subjects**?`,
        followUps: [
          "Show me the semester-wise B.Sc. subjects",
          "Which Mumbai campus is closest to Western Line?",
          "What internships do B.Sc. students get?",
        ],
      },
      {
        id: "m-n3",
        role: "user",
        content: "Which Mumbai campus is closest to the Western Line?",
        timestamp: "4:12 PM",
      },
      {
        id: "m-n4",
        role: "assistant",
        timestamp: "4:12 PM",
        feedback: null,
        content: `### Best LSI Campuses for Western Line Commuters

You have **two convenient Western Line options**:

| Campus | Nearest Station | Highlight |
| --- | --- | --- |
| **MKES Nagindas Khandwala College** | Malad (West) — 8 mins | Full biochemistry & Food Labs, central Western suburbs hub |
| **Bombay College of Pharmacy (Autonomous)** | Santacruz (East) / Kalina — 10 mins | Research labs, instrumentation centre & proximity to MU Kalina |

You can explore facilities and photos for all 4 campuses on the [Campus Tour](/campus-tour) page.`,
        followUps: [
          "What accommodation is available for outstation students?",
          "How do I schedule a campus tour?",
        ],
      },
    ],
  },
  {
    id: "conv-pgd",
    title: "PG Diploma Wellness Coaching Career Scope",
    dateGroup: "Previous 7 Days",
    updatedAt: "4 days ago",
    programmeTag: "PG Diploma",
    messages: [
      {
        id: "m-p1",
        role: "user",
        content: "Does the PG Diploma cover business skills or only coaching?",
        timestamp: "2:30 PM",
      },
      {
        id: "m-p2",
        role: "assistant",
        timestamp: "2:30 PM",
        feedback: "up",
        content: `### Both Coaching Mastery & Wellness Entrepreneurship

The **1-Year (Hybrid) PG Diploma in Holistic Lifestyle & Wellness Coaching** covers **both**:

* **Personalised Coaching Techniques:** Psychology of behaviour change, lifecycle nutrition, weight management & diabetes protocols, and client assessment.
* **Professional Skills & Business Plans:** A dedicated module on **branding, digital wellness business models, and entrepreneurship fundamentals**, culminating in a **Capstone Project** where you design a full coaching programme or wellness venture.

Explore full details on the [PG Diploma Programme Page](/programs/pg-diploma-holistic-lifestyle-wellness-coaching).`,
        followUps: [
          "What is the eligibility for PG Diploma?",
          "Compare PG Diploma vs M.Sc.",
        ],
      },
    ],
  },
  {
    id: "conv-placements",
    title: "Hospital Internships & Placement Partners",
    dateGroup: "Older",
    updatedAt: "2 weeks ago",
    programmeTag: "Placements",
    messages: [
      {
        id: "m-pl1",
        role: "user",
        content: "Does LSI offer placement and internship support?",
        timestamp: "11:05 AM",
      },
      {
        id: "m-pl2",
        role: "assistant",
        timestamp: "11:05 AM",
        feedback: null,
        content: `### Internships & Placement Assistance at LSI

Yes. LSI has an active network of **20+ hospital, clinic, food-industry, and wellness partners** for mandatory internships and placement support.

* **Sectors:** Multispeciality hospitals, clinical dietetics centres, sports & fitness brands, nutraceutical R&D labs, and corporate wellness firms.
* **Career Readiness:** Dedicated workshops on resume building, clinical case presentations, and interview preparation.

View student outcomes on the [Internship & Placements](/internship-placements) page.`,
        followUps: [
          "Are internships mandatory in B.Sc. and M.Sc.?",
          "Can I start my own nutrition consultancy?",
        ],
      },
    ],
  },
];

interface MockResponseMatch {
  content: string;
  followUps: string[];
}

function resolveMockReply(userPrompt: string): MockResponseMatch {
  const q = userPrompt.toLowerCase();

  if (q.includes("compare") || q.includes("available programme") || q.includes("all programme")) {
    return {
      content: INITIAL_MOCK_CONVERSATIONS[0].messages[1].content,
      followUps: [
        "Which programme is best after 12th Science?",
        "Tell me about M.Sc. research projects",
        "Check admission dates & documents",
      ],
    };
  }

  if (q.includes("admission") || q.includes("eligib") || q.includes("fee") || q.includes("document")) {
    return {
      content: INITIAL_MOCK_CONVERSATIONS[1].messages[1].content,
      followUps: [
        "Can non-science students apply for B.Sc.?",
        "How does the personal interview work?",
        "Contact LSI Admissions Team",
      ],
    };
  }

  if (q.includes("career") || q.includes("placement") || q.includes("job") || q.includes("internship")) {
    return {
      content: `### Career Opportunities & Placement Support at LSI

Graduates from LSI's Integrative Nutrition & Dietetics programmes step into diverse healthcare, clinical, and wellness roles:

| Career Track | Typical Workplaces | Recommended Programme |
| --- | --- | --- |
| **Clinical / Hospital Dietitian** | Multispeciality hospitals, ICUs, specialty clinics | B.Sc. (Hons)* / M.Sc. |
| **Sports & Performance Nutritionist** | Sports academies, fitness chains, athlete consulting | B.Sc. (Hons)* / M.Sc. |
| **Certified Wellness Coach** | Corporate wellness, digital health platforms, private practice | PG Diploma / M.Sc. |
| **Researcher & Academician** | Universities, nutraceutical R&D, public health NGOs | M.Sc. |
| **Nutripreneur** | Independent nutrition clinic, healthy food brand, content creator | All Degree & PG Tracks |

#### Placement Network
* **20+ active industry & hospital partners** across Mumbai and India.
* Built-in final-semester internships and industry visits (Amul, National Food Laboratory, etc.).
* Explore real alumni outcomes on [Internship & Placements](/internship-placements).`,
      followUps: [
        "Are internships built into the B.Sc. curriculum?",
        "Can I pursue entrepreneurship after LSI?",
        "Compare B.Sc. vs M.Sc. career scope",
      ],
    };
  }

  if (q.includes("b.sc") || q.includes("bsc") || q.includes("neet") || q.includes("12th")) {
    return {
      content: `### B.Sc. (Hons)* in Integrative Nutrition & Dietetics

An ideal **NEET alternative** for students passionate about healthcare, clinical nutrition, and preventive wellness:

* **Duration:** 3 years (Bachelor's) or 4 years (**Honours**, aligned with NEP 2020).
* **Affiliation:** University of Mumbai-affiliated autonomous partner colleges.
* **Eligibility:** 10+2 from any stream (*Physics, Chemistry, Biology preferred*).
* **Core Learning:** Human physiology, nutritional biochemistry, Food Labs, diet therapy for metabolic/GI/renal disorders, sports nutrition, and a supervised clinical internship.

Explore the complete curriculum on the [B.Sc. (Hons)* Programme Page](/programs/bsc-integrative-nutrition-dietetics).`,
      followUps: [
        "Compare all 4 LSI programmes",
        "Which Mumbai campuses offer B.Sc.?",
        "What is the admission procedure?",
      ],
    };
  }

  if (q.includes("m.sc") || q.includes("msc") || q.includes("postgraduate")) {
    return {
      content: `### M.Sc. in Integrative Nutrition & Dietetics

Designed for graduates looking to deepen clinical specialisation, research expertise, and leadership roles:

* **Duration:** 2 years across 4 semesters (On Campus & Food Labs).
* **Eligibility:** Graduate in any discipline (*Foods, Nutrition & Dietetics, Home Science, Microbiology, or Biological Sciences preferred*).
* **Research Component:** Two-semester Research Project (Semesters III & IV) culminating in a dissertation and viva-voce.
* **Specialised Modules:** Nutrigenetics, gut microbiome therapeutics, public health nutrition, and lifestyle oncology.

Learn more on the [M.Sc. Programme Page](/programs/msc-integrative-nutrition-dietetics).`,
      followUps: [
        "Compare M.Sc. vs PG Diploma",
        "How do I apply for M.Sc. 2026-27?",
        "Tell me about campus labs & faculty",
      ],
    };
  }

  if (q.includes("campus") || q.includes("location") || q.includes("malad") || q.includes("kalyan") || q.includes("ghatkopar") || q.includes("santacruz")) {
    return {
      content: `### LSI's 4 Mumbai Campuses

LSI operates across **four University of Mumbai-affiliated autonomous college campuses**:

| Campus | Location | Key Highlights |
| --- | --- | --- |
| **MKES Nagindas Khandwala College** | Malad (West) | Biochemistry & Food Labs, Western Line connectivity |
| **B.K. Birla College (Empowered Autonomous)** | Kalyan (West) | 20-acre NAAC A++ green campus, UGC College of Excellence |
| **Laxmichand Golwala College (Autonomous)** | Ghatkopar (East/West) | Central + Metro Line 1 hub, dietary counselling suites |
| **Bombay College of Pharmacy (Autonomous)** | Kalina, Santacruz (East) | Nutraceutical & analytical instrumentation labs near BKC |

*Outstation students also have partnered accommodation support via **Hello Student** near our campuses.* Visit [Campus Tour](/campus-tour) or [Contact Us](/contact-us) to schedule a guided visit.`,
      followUps: [
        "Book a free online counselling session",
        "Check eligibility & admission process",
        "Explore available programmes",
      ],
    };
  }

  return {
    content: `### Personalised Guidance from LSI Student Counsellor

Thanks for your question! Based on your query about **"${userPrompt.trim()}"**, here is how LSI can help you take the next step:

* **University-Recognised Degrees:** Choose from **B.Sc. (Hons)***, **M.Sc.**, **PG Diploma in Holistic Lifestyle & Wellness Coaching**, or our **6-month Online Diploma (DHIL)**.
* **Hands-On Practical Training:** Every degree combines classroom science with **Food Labs**, clinical case studies, masterclasses, and hospital/industry internships.
* **Free 1-on-1 Counselling:** Our admissions advisors are available **Monday to Saturday, 10 AM - 6 PM** at **+91 86459 31111** or via [Book Counselling](/contact-us).

To tailor my recommendation, could you share your **current education level** (e.g., 12th grade, graduate, or working professional) and **career goal**?`,
    followUps: [
      "Compare all available programmes",
      "Check admission eligibility & steps",
      "Explore Mumbai campuses",
    ],
  };
}

/**
 * Simulates token-by-token streaming for Phase 1 frontend UI/UX demo.
 * Replace this function in Phase 2 with a real streaming fetch to the Gemini API backend.
 */
export async function streamMockAiResponse(
  prompt: string,
  onChunk: (partialText: string) => void,
  signal?: AbortSignal
): Promise<MockResponseMatch> {
  const result = resolveMockReply(prompt);

  // Brief initial thinking delay so typing indicator is clearly visible
  await new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, 650);
    signal?.addEventListener("abort", () => {
      clearTimeout(t);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });

  const tokens = result.content.split(/(\s+)/);
  let accumulated = "";

  for (let i = 0; i < tokens.length; i++) {
    if (signal?.aborted) {
      return { content: accumulated, followUps: result.followUps };
    }
    accumulated += tokens[i];
    if (i % 2 === 0 || i === tokens.length - 1) {
      onChunk(accumulated);
      await new Promise<void>((resolve) => setTimeout(resolve, 14));
    }
  }

  return result;
}

// ============================================================================
// ADMIN AI DASHBOARD MOCK DATA (Phase 1 UI Approval)
// ============================================================================

export const MOCK_ADMIN_STATS = [
  {
    id: "total-conversations",
    label: "Total Conversations",
    value: "4,826",
    delta: "+18.4%",
    subtext: "vs. last 30 days",
  },
  {
    id: "active-students",
    label: "Active Prospective Students",
    value: "1,942",
    delta: "+12.1%",
    subtext: "Unique sessions this month",
  },
  {
    id: "total-questions",
    label: "Total Questions Answered",
    value: "19,310",
    delta: "+24.6%",
    subtext: "Avg. 4.0 turns / session",
  },
  {
    id: "token-usage",
    label: "Est. Gemini API Usage",
    value: "14.2M tokens",
    delta: "$42.60 est.",
    subtext: "Gemini 2.5 Flash tier",
  },
];

export const MOCK_POPULAR_PROGRAMMES = [
  { name: "B.Sc. (Hons)* Nutrition & Dietetics", queries: 1940, percentage: 88 },
  { name: "M.Sc. Integrative Nutrition", queries: 1320, percentage: 64 },
  { name: "PG Diploma Wellness Coaching", queries: 890, percentage: 46 },
  { name: "Diploma in Health (DHIL)", queries: 676, percentage: 34 },
];

export const MOCK_DAILY_USAGE = [
  { day: "Mon", sessions: 148 },
  { day: "Tue", sessions: 192 },
  { day: "Wed", sessions: 176 },
  { day: "Thu", sessions: 224 },
  { day: "Fri", sessions: 268 },
  { day: "Sat", sessions: 310 },
  { day: "Sun", sessions: 185 },
];

export const MOCK_KNOWLEDGE_DOCUMENTS: KnowledgeDocument[] = [
  {
    id: "doc-1",
    name: "LSI_Academic_Brochure_AY_2026-27.pdf",
    category: "Programmes & Syllabi",
    fileType: "PDF",
    size: "4.2 MB",
    updatedAt: "2 days ago",
    chunks: 148,
    status: "Indexed",
  },
  {
    id: "doc-2",
    name: "University_of_Mumbai_Eligibility_Guidelines.pdf",
    category: "Admissions & Eligibility",
    fileType: "PDF",
    size: "1.8 MB",
    updatedAt: "5 days ago",
    chunks: 64,
    status: "Indexed",
  },
  {
    id: "doc-3",
    name: "Campus_Facilities_and_Food_Labs_Guide.docx",
    category: "Campuses & Facilities",
    fileType: "DOCX",
    size: "2.6 MB",
    updatedAt: "Just now",
    chunks: 92,
    status: "Processing",
  },
  {
    id: "doc-4",
    name: "Fee_Structure_Instalments_2025-26.pdf",
    category: "Fees & Scholarships",
    fileType: "PDF",
    size: "980 KB",
    updatedAt: "4 months ago",
    chunks: 38,
    status: "Outdated",
  },
  {
    id: "doc-5",
    name: "Internship_and_Placement_Partners_List.txt",
    category: "Placements & Careers",
    fileType: "TXT",
    size: "124 KB",
    updatedAt: "1 week ago",
    chunks: 22,
    status: "Indexed",
  },
];

export const DEFAULT_AI_CONFIG: AiConfiguration = {
  assistantName: "LSI Student Counsellor",
  badgeText: "Student Counsellor",
  welcomeHeadline: "Hi! How can I help you today?",
  welcomeSubtext:
    "I'm here to help you explore programmes, understand admissions and make informed education and career decisions.",
  systemInstructions:
    "You are the official AI Student Counsellor for Lifeness Science Institute (LSI), Mumbai. Answer student and parent questions accurately using verified LSI programme curricula, University of Mumbai affiliation details, eligibility rules, and campus information. Be warm, structured, and concise. Never fabricate fee figures or admission deadlines.",
  geminiModel: "gemini-2.5-flash",
  dailyMessageLimit: 15,
  maxOutputTokens: 2048,
  enabled: true,
  suggestedPrompts: DEFAULT_SUGGESTED_PROMPTS,
};

export const MOCK_CONVERSATION_LOGS: ConversationLogEntry[] = [
  {
    id: "log-1042",
    studentName: "Aarav Deshmukh",
    studentEmail: "aarav.d@gmail.com",
    programme: "B.Sc. (Hons)*",
    date: "Today, 11:18 AM",
    messageCount: 6,
    feedback: "Positive",
    tokensUsed: 1840,
    previewMessages: [
      {
        role: "user",
        content: "Is B.Sc. in Integrative Nutrition a good NEET alternative?",
        time: "11:14 AM",
      },
      {
        role: "assistant",
        content:
          "Yes — LSI's B.Sc. (Hons)* is designed for students exploring science-backed healthcare careers beyond MBBS, with University of Mumbai affiliation and Food Lab training.",
        time: "11:14 AM",
      },
      {
        role: "user",
        content: "Which campus is closest to Malad West?",
        time: "11:16 AM",
      },
      {
        role: "assistant",
        content:
          "MKES Nagindas Khandwala College in Malad (West) is right in your area, about 8 minutes from Malad station.",
        time: "11:16 AM",
      },
    ],
  },
  {
    id: "log-1041",
    studentName: "Meera Nair",
    studentEmail: "meera.nair99@yahoo.com",
    programme: "M.Sc.",
    date: "Today, 09:42 AM",
    messageCount: 4,
    feedback: "Positive",
    tokensUsed: 1420,
    previewMessages: [
      {
        role: "user",
        content: "Does M.Sc. include a dissertation or research project?",
        time: "09:40 AM",
      },
      {
        role: "assistant",
        content:
          "Yes — Semesters III and IV include a two-part Research Project culminating in a dissertation submission and viva-voce.",
        time: "09:40 AM",
      },
    ],
  },
  {
    id: "log-1040",
    studentName: "Rohan Kulkarni",
    studentEmail: "rohan.k@outlook.com",
    programme: "PG Diploma",
    date: "Yesterday, 06:15 PM",
    messageCount: 5,
    feedback: "Neutral",
    tokensUsed: 1610,
    previewMessages: [
      {
        role: "user",
        content: "Is PG Diploma in Wellness Coaching fully online or hybrid?",
        time: "06:12 PM",
      },
      {
        role: "assistant",
        content:
          "The 1-year PG Diploma in Holistic Lifestyle & Wellness Coaching is delivered in a hybrid format (online + in-person practical workshops).",
        time: "06:12 PM",
      },
    ],
  },
  {
    id: "log-1039",
    studentName: "Sneha Joshi",
    studentEmail: "sneha.joshi@gmail.com",
    programme: "DHIL",
    date: "2 days ago",
    messageCount: 3,
    feedback: "Negative",
    tokensUsed: 980,
    previewMessages: [
      {
        role: "user",
        content: "Can I practice as a licensed clinical dietitian after the 6-month DHIL diploma?",
        time: "03:05 PM",
      },
      {
        role: "assistant",
        content:
          "No — DHIL is a non-clinical foundational programme for personal wellness knowledge. For clinical practice, we recommend our B.Sc. (Hons)* or M.Sc. degrees.",
        time: "03:05 PM",
      },
    ],
  },
];
