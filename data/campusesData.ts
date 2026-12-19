export interface CampusFacility {
  id: string;
  title: string;
  category: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
}

export interface CampusProgram {
  id: string;
  title: string;
  shortTitle: string;
  level: "Undergraduate" | "Postgraduate" | "Diploma" | "PG Diploma";
  duration: string;
  eligibility: string;
  intake: string;
  affiliation: string;
  summary: string;
  image: string;
  href: string;
}

export interface CampusExperienceHighlight {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CampusData {
  slug: string;
  index: string;
  shortName: string;
  name: string;
  institutionName: string;
  accreditation: string;
  location: string;
  area: string;
  city: string;
  nearestTransit: string;
  transitTags: string[];
  tagline: string;
  shortIntro: string;
  fullIntro: string;
  partnerLogo?: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  secondaryCaption: string;
  quickMetrics: {
    label: string;
    value: string;
  }[];
  keyFacilitiesSummary: string[];
  facilities: CampusFacility[];
  gallery: {
    src: string;
    alt: string;
    caption: string;
    span: "wide" | "tall" | "standard";
  }[];
  programs: CampusProgram[];
  experience: {
    headline: string;
    description: string;
    highlights: CampusExperienceHighlight[];
    environmentPoints: {
      label: string;
      detail: string;
    }[];
  };
}

const PROGRAMS: Record<string, CampusProgram> = {
  bsc: {
    id: "bsc-nutrition",
    title: "B.Sc. (Hons)* in Integrative Nutrition & Dietetics",
    shortTitle: "B.Sc. (Hons)* Integrative Nutrition & Dietetics",
    level: "Undergraduate",
    duration: "3 years (Bachelor’s) / 4 years (Honours, as per NEP 2020)",
    eligibility:
      "10+2 Examination from any stream (Physics, Chemistry, Biology & related subjects are preferred)",
    intake: "July · AY 2026–27",
    affiliation: "University of Mumbai Affiliated",
    summary:
      "Comprehensive undergraduate degree blending clinical nutrition, biochemistry, therapeutic dietetics, and integrative lifestyle medicine with hospital internships. *(Hons) is awarded upon completion of the 4-year programme.",
    image: "/images/hero/banner-bg-2.webp",
    href: "/programs/bsc-integrative-nutrition-dietetics",
  },
  msc: {
    id: "msc-nutrition",
    title: "M.Sc. in Integrative Nutrition & Dietetics",
    shortTitle: "M.Sc. Integrative Nutrition & Dietetics",
    level: "Postgraduate",
    duration: "2 years",
    eligibility:
      "Bachelor of Science with specialisation in fields of Foods, Nutrition & Dietetics, Home Science, Microbiology and related areas shall be preferred",
    intake: "July · AY 2026–27",
    affiliation: "University of Mumbai Affiliated",
    summary:
      "Advanced postgraduate specialization in metabolic health, clinical research, nutrigenetics, and evidence-based therapeutic nutrition.",
    image: "/images/verctical-slider/amul-industry-visit-banner.webp",
    href: "/programs/msc-integrative-nutrition-dietetics",
  },
  pgDiploma: {
    id: "pg-diploma",
    title: "PG Diploma in Holistic Lifestyle & Wellness Coaching",
    shortTitle: "PG Diploma in Wellness Coaching",
    level: "PG Diploma",
    duration: "1 year (Hybrid learning)",
    eligibility:
      "Graduate in any discipline (Bachelor of Science with specialisation in fields of Foods, Nutrition & Dietetics, Home Science, Microbiology and related areas shall be preferred)",
    intake: "Rolling Intake",
    affiliation: "University of Mumbai Affiliated",
    summary:
      "Practical coaching credential combining personalised nutrition, sleep science, stress management, and behavioural wellness strategies.",
    image: "/images/about/about-card-1.jpg",
    href: "/programs/pg-diploma-holistic-lifestyle-wellness-coaching",
  },
  dhil: {
    id: "diploma-health",
    title: "DHIL - Diploma in Health & Integrative Lifestyle",
    shortTitle: "Diploma in Health & Integrative Lifestyle (DHIL)",
    level: "Diploma",
    duration: "6 months",
    eligibility: "(10+2) Students, Health & Lifestyle Enthusiasts",
    intake: "Jan · Apr · Jul · Oct",
    affiliation: "University of Mumbai Affiliated",
    summary:
      "Foundational online diploma covering core nutrition, food safety, healthy culinary science, mindful eating, and daily integrative habits.",
    image: "/images/verctical-slider/green-banner.webp",
    href: "/programs/diploma-health-integrative-lifestyle",
  },
};

export const campusesData: CampusData[] = [
  {
    slug: "mkes-malad",
    index: "01",
    shortName: "MKES - Malad West",
    name: "MKES Nagindas Khandwala College",
    institutionName: "MKES Nagindas Khandwala College (Empowered Autonomous)",
    accreditation: "NAAC Re-accredited 'A' Grade · Empowered Autonomous",
    location: "Malad West, Mumbai",
    area: "Malad West",
    city: "Mumbai, Maharashtra",
    nearestTransit: "10 mins from Malad Railway Station (Western Line) & Lower Malad Metro",
    transitTags: ["Malad Station · 10 min", "Lower Malad Metro", "Off S.V. Road"],
    tagline: "Flagship Academic & Clinical Nutrition Hub in Western Mumbai",
    shortIntro:
      "An empowered autonomous campus in Malad West housing modern biochemistry and nutrition laboratories, interactive smart classrooms, an expansive knowledge resource centre, and vibrant student spaces.",
    fullIntro:
      "Situated in the heart of Malad West, the MKES Nagindas Khandwala College campus blends decades of academic rigour with LSI's contemporary integrative nutrition curriculum. Students train inside well-equipped biochemistry and food science laboratories, collaborate in digital learning commons, and participate in clinical case reviews led by practising dietitians and researchers.",
    partnerLogo: "/images/about-us/collaboration-partners/mkes.webp",
    heroImage:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=85",
    heroImageAlt: "MKES Nagindas Khandwala College Campus Architecture, Malad West",
    secondaryImage:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
    secondaryImageAlt: "Biochemistry and Nutritional Science Laboratory at MKES Malad",
    secondaryCaption: "Biochemistry & Clinical Nutrition Laboratory",
    quickMetrics: [
      { label: "Location", value: "Malad West, Mumbai" },
      { label: "Status", value: "Empowered Autonomous" },
      { label: "Affiliation", value: "University of Mumbai" },
      { label: "Programmes", value: "4 Programmes Offered" },
    ],
    keyFacilitiesSummary: [
      "Biochemistry & Nutrition Assessment Labs",
      "ICT-Enabled Smart Lecture Classrooms",
      "Automated Central Library & Digital Archives",
      "Multi-Tier Auditorium & Seminar Halls",
      "Computer & Nutritional Data Analysis Lab",
      "Student Activity & Wellness Commons",
    ],
    facilities: [
      {
        id: "mkes-classrooms",
        title: "ICT-Enabled Smart Classrooms",
        category: "Academic Spaces",
        description:
          "Air-conditioned, acoustically balanced classrooms fitted with high-definition projection systems, interactive boards, and ergonomic tiered seating designed for case-based discussions and interactive lectures.",
        specs: [
          "HD Audio-Visual Projection",
          "High-Speed Campus Wi-Fi",
          "Collaborative Case-Study Layouts",
        ],
        image:
          "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Modern smart classroom at MKES Malad campus",
      },
      {
        id: "mkes-labs",
        title: "Biochemistry & Food Science Laboratories",
        category: "Specialized Laboratories",
        description:
          "Dedicated wet labs supporting nutrient profiling, food chemistry experiments, anthropometric evaluation, and clinical dietetics practicals under faculty supervision.",
        specs: [
          "Analytical Biochemistry Benchwork",
          "Diet Planning & Food Analysis Stations",
          "Clinical Assessment Instruments",
        ],
        image:
          "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Biochemistry and food science laboratory",
      },
      {
        id: "mkes-computer",
        title: "Computer & Nutrition Informatics Lab",
        category: "Technology Infrastructure",
        description:
          "High-performance computing lab equipped with statistical research software, dietary analysis tools, and digital research databases for undergraduate and postgraduate dissertation work.",
        specs: [
          "Dedicated Student Workstations",
          "Statistical & Dietary Analysis Software",
          "High-Speed Fiber Connectivity",
        ],
        image:
          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Computer and nutrition informatics laboratory",
      },
      {
        id: "mkes-library",
        title: "Central Library & Reading Room",
        category: "Knowledge Resource Centre",
        description:
          "Quiet, sunlit reading halls housing thousands of medical, nutritional, and life-sciences reference volumes alongside full access to international peer-reviewed journals and e-resources.",
        specs: [
          "Extensive Nutrition & Medical Reference Collection",
          "Digital Journal & E-Book Subscriptions",
          "Quiet Individual & Group Study Zones",
        ],
        image: "/images/about/about-card-1.jpg",
        imageAlt: "MKES Campus Library and Reading Room",
      },
      {
        id: "mkes-auditorium",
        title: "Auditorium & Seminar Conference Halls",
        category: "Events & Masterclasses",
        description:
          "Professional auditorium and seminar venues hosting guest masterclasses with industry leaders, national nutrition symposia, clinical panels, and student research presentations.",
        specs: [
          "Concert-Grade Acoustic Systems",
          "Live-Streaming & Recording Capability",
          "Dedicated Workshop & Panel Breakout Rooms",
        ],
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Auditorium and seminar hall for masterclasses",
      },
      {
        id: "mkes-recreation",
        title: "Student Activity Hub & Recreation Areas",
        category: "Campus Life",
        description:
          "Vibrant student lounges, indoor recreation rooms, and open courtyard spaces where nutrition clubs, wellness drives, and peer mentoring circles come alive between lectures.",
        specs: [
          "Student Club & Committee Workspaces",
          "Indoor Sports & Wellness Lounge",
          "Hygienic Campus Cafeteria",
        ],
        image:
          "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Student activity and recreation commons",
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
        alt: "MKES Malad Academic Wing",
        caption: "Academic Wing & Courtyard",
        span: "wide",
      },
      {
        src: "/images/about/about-card-1.jpg",
        alt: "Reading Room & Study Commons",
        caption: "Central Reading Room",
        span: "standard",
      },
      {
        src: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
        alt: "Mindful Eating Masterclass at MKES",
        caption: "Expert-Led Nutrition Masterclass",
        span: "standard",
      },
      {
        src: "/images/campus-activity/club-activity/Club-Activities-4.webp",
        alt: "Student Club Session at MKES",
        caption: "Student Nutrition Club Activities",
        span: "wide",
      },
    ],
    programs: [PROGRAMS.bsc, PROGRAMS.msc, PROGRAMS.pgDiploma, PROGRAMS.dhil],
    experience: {
      headline: "Where Clinical Science Meets Everyday Campus Energy",
      description:
        "Life at the Malad West campus balances disciplined laboratory practice with community health outreach, student-led wellness initiatives, and direct access to Western Mumbai's leading hospitals and wellness clinics.",
      highlights: [
        {
          title: "Clinical & Hospital Proximity",
          subtitle: "Western Suburbs Healthcare Corridor",
          description:
            "Seamless connectivity to multi-specialty hospitals and diagnostic centres across Malad, Goregaon, and Andheri for structured clinical rotations and internships.",
          image: "/images/campus-activity/workshop/First-Aid.webp",
          imageAlt: "Clinical and first-aid practical workshop",
        },
        {
          title: "Masterclasses & Industry Dialogues",
          subtitle: "Practitioner-Led Sessions",
          description:
            "Regular in-campus workshops on functional nutrition, millet culinary science, mindful eating, and clinical case workups with global practitioners.",
          image:
            "/images/campus-activity/masterclass/Millet-Masterclass-with-Priyanka-Vithlani.webp",
          imageAlt: "Millet masterclass session with industry expert",
        },
        {
          title: "Active Student Committees",
          subtitle: "Leadership & Community Outreach",
          description:
            "Student-driven nutrition awareness drives, National Nutrition Month exhibitions, food donation initiatives, and inter-collegiate wellness fests.",
          image: "/images/campus-activity/extra-curricular-events/Nutrition-Month.jpg",
          imageAlt: "National Nutrition Month celebration on campus",
        },
      ],
      environmentPoints: [
        {
          label: "Transit Access",
          detail: "10 minutes from Malad Station & Metro Line 2A",
        },
        {
          label: "Mentorship Ratio",
          detail: "Close faculty guidance for labs, projects & internships",
        },
        {
          label: "Campus Culture",
          detail: "Collaborative, research-curious & community-driven",
        },
      ],
    },
  },
  {
    slug: "rav-ghatkopar",
    index: "02",
    shortName: "RAV - Ghatkopar West",
    name: "Laxmichand Golwala College (Autonomous) - RAV Campus",
    institutionName:
      "Ramji Assar Vidyalaya Wadi Trust's Laxmichand Golwala College of Commerce & Economics (Autonomous)",
    accreditation: "Autonomous · University of Mumbai Affiliated · Heritage Educational Trust",
    location: "Ghatkopar West, Mumbai",
    area: "Ghatkopar West",
    city: "Mumbai, Maharashtra",
    nearestTransit: "5 mins from Ghatkopar Railway Station (Central Line) & Ghatkopar Metro",
    transitTags: ["Ghatkopar Station · 5 min", "Metro Line 1", "M.G. Road"],
    tagline: "Central Mumbai's Connected Hub for Practical Nutrition & Wellness Coaching",
    shortIntro:
      "Strategically located near Ghatkopar's rail and metro interchange, the RAV campus features practical dietary counselling studios, modern lecture spaces, seminar halls, and collaborative student learning zones.",
    fullIntro:
      "Backed by the esteemed Ramji Assar Vidyalaya Wadi Trust, the Laxmichand Golwala College campus in Ghatkopar West offers unmatched accessibility from Central, Harbour, and Western suburbs alike. Its focused academic environment supports hands-on dietary consultation training, interactive masterclasses, and intensive practical workshops.",
    partnerLogo: "/images/about-us/collaboration-partners/rav.webp",
    heroImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85",
    heroImageAlt: "RAV Laxmichand Golwala College Collaborative Learning Campus, Ghatkopar West",
    secondaryImage:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
    secondaryImageAlt: "Clinical Dietary Counselling & Practical Suite at RAV Ghatkopar",
    secondaryCaption: "Dietary Counselling & Practical Assessment Suite",
    quickMetrics: [
      { label: "Location", value: "Ghatkopar West, Mumbai" },
      { label: "Connectivity", value: "Metro & Central Rail Hub" },
      { label: "Affiliation", value: "University of Mumbai" },
      { label: "Programmes", value: "3 Programmes Offered" },
    ],
    keyFacilitiesSummary: [
      "Dietary Counselling & Consultation Practice Suites",
      "Modern Audio-Visual Classrooms",
      "Computer & Digital Health Analytics Lab",
      "Reference Library & Quiet Study Wing",
      "Interactive Seminar & Workshop Hall",
      "Student Lounge & Cultural Activity Spaces",
    ],
    facilities: [
      {
        id: "rav-classrooms",
        title: "Interactive Lecture & Case-Study Classrooms",
        category: "Academic Spaces",
        description:
          "Well-ventilated, contemporary classrooms designed for small-cohort mentorship, interactive clinical case discussions, and multimedia-assisted nutrition science instruction.",
        specs: [
          "Smart Projection & Audio Setup",
          "Small-Cohort Mentorship Format",
          "High-Speed Campus Connectivity",
        ],
        image:
          "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Interactive classroom at RAV Ghatkopar campus",
      },
      {
        id: "rav-counselling",
        title: "Clinical Consultation & Dietetics Practice Lab",
        category: "Specialized Facilities",
        description:
          "Dedicated simulation spaces where students practise patient history taking, body-composition evaluation, therapeutic meal planning, and holistic wellness coaching dialogues.",
        specs: [
          "Role-Play Consultation Stations",
          "Anthropometric & Lifestyle Assessment Tools",
          "Faculty-Observed Clinical Feedback",
        ],
        image:
          "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Clinical consultation and dietetics practice lab",
      },
      {
        id: "rav-tech",
        title: "Computer & Digital Nutrition Lab",
        category: "Technology Infrastructure",
        description:
          "Modern computer laboratory supporting nutrition software training, digital health documentation, presentation design, and evidence-based literature reviews.",
        specs: [
          "Updated Workstations & Software Suite",
          "Digital Health & Meal-Planning Tools",
          "Guided Research & Data Sessions",
        ],
        image:
          "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Computer and digital nutrition lab",
      },
      {
        id: "rav-library",
        title: "Library & Study Commons",
        category: "Knowledge Resource Centre",
        description:
          "Curated academic library stocked with integrative nutrition, physiology, and wellness coaching textbooks alongside calm study tables for exam preparation and research.",
        specs: [
          "Curated Nutrition & Wellness Titles",
          "Academic Periodicals & Case Compendiums",
          "Quiet Reading & Collaboration Desks",
        ],
        image:
          "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Campus library and quiet study commons",
      },
      {
        id: "rav-seminar",
        title: "Seminar & Masterclass Auditorium",
        category: "Events & Symposia",
        description:
          "Multi-purpose seminar hall hosting expert talks, wellness coaching demonstrations, industry orientation days, and student-led health awareness conferences.",
        specs: [
          "Stage & Presentation Lighting",
          "Interactive Q&A Audio Systems",
          "Flexible Workshop Seating",
        ],
        image:
          "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Seminar hall for workshops and guest talks",
      },
      {
        id: "rav-student-space",
        title: "Student Activity & Recreation Zone",
        category: "Campus Life",
        description:
          "Welcoming common areas supporting mindfulness workshops, yoga sessions, peer collaboration, and student committee planning.",
        specs: [
          "Dedicated Yoga & Mindfulness Activity Area",
          "Student Collaboration & Breakout Tables",
          "Clean Dining & Refreshment Space",
        ],
        image:
          "/images/campus-activity/extra-curricular-events/Yoga-Day.jpg",
        imageAlt: "Student yoga and wellness activity at RAV campus",
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
        alt: "Collaborative Learning Wing at RAV Ghatkopar",
        caption: "Collaborative Learning Wing",
        span: "wide",
      },
      {
        src: "/images/campus-activity/workshop/Meditation-and-Breathing-Techniques.jpg",
        alt: "Mindfulness and Breathing Workshop",
        caption: "Mindfulness & Breathwork Workshop",
        span: "standard",
      },
      {
        src: "/images/campus-activity/extra-curricular-events/Meet-Greet.jpg",
        alt: "Student Orientation and Meet & Greet",
        caption: "Cohort Orientation & Community",
        span: "standard",
      },
      {
        src: "/images/campus-activity/in-house-event/Samagra.webp",
        alt: "Samagra In-House Wellness Event",
        caption: "Samagra Annual Wellness Showcase",
        span: "wide",
      },
    ],
    programs: [PROGRAMS.bsc, PROGRAMS.pgDiploma, PROGRAMS.dhil],
    experience: {
      headline: "Effortless Connectivity, Intimate Mentorship",
      description:
        "Located minutes from Mumbai's busiest rail-metro junction, the Ghatkopar West campus draws a diverse cohort of students and working learners who value close faculty access, practical counselling drills, and active wellness clubs.",
      highlights: [
        {
          title: "Unmatched Transit Access",
          subtitle: "Central Line & Metro Line 1",
          description:
            "Direct 5-minute access from Ghatkopar Railway and Metro stations makes daily commutes effortless from Powai, Thane, Chembur, Andheri, and South Mumbai.",
          image: "/images/campus-activity/extra-curricular-events/Meet-Greet.jpg",
          imageAlt: "Student community gathering at Ghatkopar campus",
        },
        {
          title: "Applied Wellness Workshops",
          subtitle: "Holistic Lifestyle Practice",
          description:
            "Hands-on modules in breathwork, expressive art therapy, mindful eating, and coaching communication embedded directly into campus life.",
          image: "/images/campus-activity/workshop/Expressive-Art-Therapy (1).jpeg",
          imageAlt: "Expressive art therapy workshop",
        },
        {
          title: "Community Health Engagement",
          subtitle: "Service Beyond the Classroom",
          description:
            "Regular neighbourhood nutrition camps, blood and platelet donation drives, and public health literacy campaigns organised by students.",
          image: "/images/campus-activity/community-service/food-donation.webp",
          imageAlt: "Student community nutrition and food drive",
        },
      ],
      environmentPoints: [
        {
          label: "Transit Access",
          detail: "5 minutes from Ghatkopar Station & Metro interchange",
        },
        {
          label: "Learning Focus",
          detail: "Strong emphasis on consultation & coaching practice",
        },
        {
          label: "Cohort Diversity",
          detail: "Undergraduate learners & aspiring wellness practitioners",
        },
      ],
    },
  },
  {
    slug: "bkbc-kalyan",
    index: "03",
    shortName: "BKBC - Kalyan",
    name: "B.K. Birla College (Empowered Autonomous)",
    institutionName: "B.K. Birla College of Arts, Science & Commerce (Empowered Autonomous)",
    accreditation: "NAAC Re-accredited 'A++' Grade · College of Excellence (UGC)",
    location: "Kalyan West, Mumbai Metropolitan Region",
    area: "Kalyan West",
    city: "Thane / MMR, Maharashtra",
    nearestTransit: "10 mins from Kalyan Junction Railway Station (Central Line)",
    transitTags: ["Kalyan Junction · 10 min", "Central Line", "Birla College Rd"],
    tagline: "Sprawling 20-Acre Green Campus with Advanced Science & Sports Infrastructure",
    shortIntro:
      "A landmark 20-acre autonomous institution in Kalyan renowned for its NAAC A++ academic legacy, expansive life-sciences laboratories, massive central library, sports complex, and lush green campus grounds.",
    fullIntro:
      "Recognised as a UGC College of Excellence with NAAC 'A++' accreditation, B.K. Birla College in Kalyan offers LSI students an extraordinary collegiate experience across a 20-acre green campus. From advanced food science and microbiology labs to an expansive athletics ground and state-of-the-art auditoriums, every space inspires rigorous inquiry and holistic student growth.",
    partnerLogo: "/images/about-us/collaboration-partners/bkbc.webp",
    heroImage:
      "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1600&q=85",
    heroImageAlt: "B.K. Birla College Expansive Green Campus, Kalyan",
    secondaryImage:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
    secondaryImageAlt: "Athletics and Sports Performance Complex at BKBC Kalyan",
    secondaryCaption: "Athletics Track & Sports Nutrition Ground",
    quickMetrics: [
      { label: "Location", value: "Kalyan West, MMR" },
      { label: "Accreditation", value: "NAAC 'A++' · Autonomous" },
      { label: "Campus Scale", value: "20-Acre Green Campus" },
      { label: "Programmes", value: "3 Programmes Offered" },
    ],
    keyFacilitiesSummary: [
      "Advanced Life-Sciences & Food Science Labs",
      "Smart Digital Classrooms & Lecture Theatres",
      "Multi-Floor Library & Research Repository",
      "Grand Auditorium & International Conference Centre",
      "Sports Complex, Gymkhana & Athletics Ground",
      "Botanical Garden & Eco-Campus Walkways",
    ],
    facilities: [
      {
        id: "bkbc-classrooms",
        title: "Lecture Theatres & Digital Classrooms",
        category: "Academic Spaces",
        description:
          "Spacious, natural-light lecture theatres and ICT-equipped classrooms designed to foster collaborative inquiry, faculty presentations, and interactive seminars.",
        specs: [
          "Large-Format Lecture Theatres",
          "Interactive Digital Teaching Boards",
          "Campus-Wide High-Speed Wi-Fi",
        ],
        image:
          "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Lecture theatre at B.K. Birla College Kalyan",
      },
      {
        id: "bkbc-labs",
        title: "Life Sciences, Microbiology & Food Labs",
        category: "Research Laboratories",
        description:
          "Institutional-grade laboratories supporting food microbiology, biochemical analysis, clinical nutrition assays, and undergraduate/postgraduate research projects.",
        specs: [
          "Microbiology & Food Safety Instruments",
          "Biochemical & Nutrient Assay Benches",
          "Dedicated Research Project Workspaces",
        ],
        image:
          "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Life sciences and food research laboratory",
      },
      {
        id: "bkbc-library",
        title: "Expansive Central Library & E-Resource Hub",
        category: "Knowledge Resource Centre",
        description:
          "One of the largest collegiate libraries in the region, featuring tens of thousands of print volumes, research thesis archives, and digital journal access for deep academic study.",
        specs: [
          "Extensive Scientific & Medical Holdings",
          "Dedicated Postgraduate Research Reading Area",
          "INFLIBNET & Digital Journal Portals",
        ],
        image:
          "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Multi-floor central library at BKBC Kalyan",
      },
      {
        id: "bkbc-conference",
        title: "Grand Auditorium & Conference Halls",
        category: "Conferences & Symposia",
        description:
          "Air-conditioned auditoriums and seminar suites hosting national conferences, industry summits, nutrition exhibitions, and cultural showcases.",
        specs: [
          "Large-Capacity Main Auditorium",
          "Multiple Air-Conditioned Seminar Rooms",
          "Full AV & Conference Broadcast Setup",
        ],
        image:
          "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Grand auditorium and conference hall",
      },
      {
        id: "bkbc-sports",
        title: "Sports Complex, Gymkhana & Athletics Ground",
        category: "Sports & Recreation",
        description:
          "Expansive outdoor fields, athletics track, indoor gymkhana, and fitness facilities-ideal for hands-on sports nutrition fieldwork and student wellbeing.",
        specs: [
          "Full-Size Outdoor Athletics Ground",
          "Indoor Sports & Fitness Gymkhana",
          "Applied Sports Nutrition Field Observation",
        ],
        image:
          "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Sports complex and athletics track",
      },
      {
        id: "bkbc-green",
        title: "20-Acre Green Campus & Botanical Spaces",
        category: "Campus Environment",
        description:
          "Tree-lined walkways, medicinal and botanical gardens, shaded seating plazas, and eco-conscious campus architecture that embody integrative wellness.",
        specs: [
          "Medicinal & Herb Garden",
          "Open-Air Student Plazas & Cafeteria",
          "Sustainable Eco-Campus Practices",
        ],
        image:
          "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Green campus grounds and walkways",
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1200&q=80",
        alt: "BKBC Kalyan Main Academic Building",
        caption: "20-Acre Green Campus",
        span: "wide",
      },
      {
        src: "/images/campus-activity/in-house-event/Sports-Day.jpg",
        alt: "Annual Sports Day at BKBC Campus",
        caption: "Sports Day & Athletics",
        span: "standard",
      },
      {
        src: "/images/campus-activity/industry-visit/Amul-Factory-Visit.webp",
        alt: "Food Science Industry Visit",
        caption: "Industry Exposure & Field Visits",
        span: "standard",
      },
      {
        src: "/images/campus-activity/community-service/The-Platelet-Donation-Drive.jpg",
        alt: "Community Healthcare Drive by BKBC Students",
        caption: "Community Healthcare Initiatives",
        span: "wide",
      },
    ],
    programs: [PROGRAMS.bsc, PROGRAMS.msc, PROGRAMS.dhil],
    experience: {
      headline: "Traditional Collegiate Scale, Contemporary Wellness Science",
      description:
        "At B.K. Birla College, students experience the full vibrancy of a 20-acre multidisciplinary university campus-combining deep laboratory research, inter-collegiate sports, and rich community engagement.",
      highlights: [
        {
          title: "Applied Sports & Athletics Ecosystem",
          subtitle: "Real-World Performance Nutrition",
          description:
            "With active collegiate athletes and full sports infrastructure on campus, nutrition students observe hydration, recovery, and performance fueling first-hand.",
          image: "/images/campus-activity/in-house-event/Sports-Day.jpg",
          imageAlt: "Students participating in campus sports day",
        },
        {
          title: "Industry Visits & Food Labs",
          subtitle: "Farm-to-Formulation Exposure",
          description:
            "Structured visits to National Food Laboratories, dairy processing plants, and food-tech facilities connect lab theory directly to industry standards.",
          image: "/images/campus-activity/industry-visit/National-Food-Laboratory-Visit.webp",
          imageAlt: "Students on National Food Laboratory industry visit",
        },
        {
          title: "Multidisciplinary Research Culture",
          subtitle: "NAAC 'A++' Academic Ecosystem",
          description:
            "Cross-departmental seminars with biotechnology, microbiology, and environmental science faculties enrich student research dissertations.",
          image:
            "/images/campus-activity/masterclass/Paushticon-E-Conference-briefing-with-Dr.-Anuradha-Shekhar.webp",
          imageAlt: "Academic research briefing and conference",
        },
      ],
      environmentPoints: [
        {
          label: "Campus Footprint",
          detail: "20-acre landscaped campus in Kalyan West",
        },
        {
          label: "Academic Distinction",
          detail: "NAAC 'A++' Grade & UGC College of Excellence",
        },
        {
          label: "Student Life",
          detail: "Sports, cultural festivals, NSS & research forums",
        },
      ],
    },
  },
  {
    slug: "bcp-santacruz",
    index: "04",
    shortName: "BCP - Kalina, Santacruz",
    name: "Bombay College of Pharmacy (Autonomous)",
    institutionName: "The IPA-MSB's Bombay College of Pharmacy (Autonomous)",
    accreditation: "Autonomous · AICTE & PCI Approved · Premier Research Institution",
    location: "Kalina, Santacruz East, Mumbai",
    area: "Kalina, Santacruz East",
    city: "Mumbai, Maharashtra",
    nearestTransit: "10 mins from Santacruz & Kurla Stations · Near BKC & Mumbai University Kalina",
    transitTags: ["Santacruz / Kurla · 10 min", "Near BKC", "MU Kalina Precinct"],
    tagline: "Premier Pharmaceutical, Nutraceutical & Clinical Research Campus in Kalina",
    shortIntro:
      "Located in Mumbai's Kalina academic enclave near BKC and the University of Mumbai campus, Bombay College of Pharmacy offers specialized research laboratories, instrumentation centres, and clinical science depth.",
    fullIntro:
      "Established by the Indian Pharmaceutical Association (Maharashtra State Branch), Bombay College of Pharmacy (Autonomous) is one of India's most respected health-sciences institutions. Partnering with LSI in Kalina, Santacruz East, it brings together pharmaceutical rigour, nutraceutical formulation labs, and evidence-based integrative nutrition education.",
    partnerLogo: "/images/about-us/collaboration-partners/bombay.png",
    heroImage:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1600&q=85",
    heroImageAlt: "Bombay College of Pharmacy Research & Clinical Science Campus, Kalina Santacruz",
    secondaryImage:
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80",
    secondaryImageAlt: "Analytical Instrumentation and Nutraceutical Lab at BCP Kalina",
    secondaryCaption: "Nutraceutical & Analytical Instrumentation Lab",
    quickMetrics: [
      { label: "Location", value: "Kalina, Santacruz East" },
      { label: "Status", value: "Autonomous Institution" },
      { label: "Affiliation", value: "University of Mumbai" },
      { label: "Programmes", value: "3 Programmes Offered" },
    ],
    keyFacilitiesSummary: [
      "Nutraceutical & Clinical Research Laboratories",
      "Sophisticated Analytical Instrumentation Centre",
      "Modern Tiered Lecture & Seminar Classrooms",
      "Health-Sciences Research Library & Archives",
      "Computer & Bioinformatics Lab",
      "Conference Hall & Student Collaboration Lounge",
    ],
    facilities: [
      {
        id: "bcp-research-labs",
        title: "Nutraceutical & Clinical Science Labs",
        category: "Research Infrastructure",
        description:
          "High-precision laboratories enabling students to study bioactive food compounds, supplement formulation, metabolic biochemistry, and therapeutic nutrient interactions.",
        specs: [
          "Analytical & Formulation Equipment",
          "Clinical Biochemistry & Metabolism Benches",
          "Strict GLP-Aligned Safety Protocols",
        ],
        image:
          "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Nutraceutical and clinical science laboratory",
      },
      {
        id: "bcp-classrooms",
        title: "Modern Academic Classrooms",
        category: "Academic Spaces",
        description:
          "Purpose-built lecture rooms equipped with digital teaching aids, clear acoustics, and collaborative seating suited for clinical case analysis and pharmacology-nutrition crossover seminars.",
        specs: [
          "Digital Projection & Smart Boards",
          "Climate-Controlled Lecture Rooms",
          "Interactive Seminar Configurations",
        ],
        image:
          "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Modern academic classroom at BCP Kalina",
      },
      {
        id: "bcp-instrumentation",
        title: "Analytical & Computer Bioinformatics Lab",
        category: "Technology & Data",
        description:
          "Dedicated computing and analytical suite for nutritional epidemiology, clinical trial data interpretation, nutrigenetics workshops, and scientific publishing.",
        specs: [
          "Research Computing Terminals",
          "Biostatistics & Literature Databases",
          "Scientific Writing & Poster Support",
        ],
        image:
          "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Analytical and bioinformatics laboratory",
      },
      {
        id: "bcp-library",
        title: "Health-Sciences Library & Digital Archive",
        category: "Knowledge Resource Centre",
        description:
          "Specialized library offering deep collections across pharmacology, clinical nutrition, toxicology, and life sciences, with digital subscriptions to international medical journals.",
        specs: [
          "Specialized Biomedical & Nutrition Journals",
          "Quiet Research Carrels & Study Rooms",
          "Digital Thesis & Reference Repository",
        ],
        image:
          "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Health-sciences research library",
      },
      {
        id: "bcp-auditorium",
        title: "Conference Hall & Symposium Auditorium",
        category: "Academic Events",
        description:
          "Refined conference venue hosting scientific symposia, pre-conference nutrigenetics workshops, clinical research colloquiums, and industry-academia roundtables.",
        specs: [
          "Dedicated Scientific Symposium Venue",
          "Full Audio-Visual & Recording Suite",
          "Guest Speaker & Poster Presentation Foyer",
        ],
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Conference hall and symposium auditorium",
      },
      {
        id: "bcp-commons",
        title: "Student Commons & Campus Grounds",
        category: "Campus Life",
        description:
          "Calm academic grounds in Kalina offering shaded student seating, peer study zones, and easy access to the neighbouring University of Mumbai academic precinct.",
        specs: [
          "Peaceful Kalina Academic Precinct",
          "Student Discussion & Project Lounges",
          "Proximity to BKC Healthcare & Corporate Hubs",
        ],
        image:
          "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Student commons and academic grounds",
      },
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80",
        alt: "BCP Kalina Research Laboratory",
        caption: "Clinical & Nutraceutical Research Labs",
        span: "wide",
      },
      {
        src: "/images/campus-activity/workshop/Breastfeeding-week-Workshop-Dr.-Pooja-Singhania.jpg",
        alt: "Clinical Nutrition Workshop with Specialist",
        caption: "Clinical Specialist Workshops",
        span: "standard",
      },
      {
        src: "/images/campus-activity/industry-visit/Go-Cheese.jpeg",
        alt: "Food Processing & Quality Industry Visit",
        caption: "Food Quality & Industry Visits",
        span: "standard",
      },
      {
        src: "/images/campus-activity/community-service/Cleaning-Drive.jpg",
        alt: "Campus Community & Sustainability Drive",
        caption: "Sustainability & Community Initiatives",
        span: "wide",
      },
    ],
    programs: [PROGRAMS.bsc, PROGRAMS.msc, PROGRAMS.pgDiploma],
    experience: {
      headline: "Evidence-First Scientific Depth in Mumbai's Academic Precinct",
      description:
        "Adjacent to the University of Mumbai's Kalina campus and Bandra-Kurla Complex, the BCP campus immerses students in a high-trust scientific environment bridging clinical pharmacology, nutraceuticals, and holistic patient care.",
      highlights: [
        {
          title: "Research-Driven Academic Culture",
          subtitle: "Evidence & Publication Focus",
          description:
            "Students engage closely with research faculty on clinical case studies, functional food evaluation, and scientific conference presentations.",
          image:
            "/images/campus-activity/workshop/Breastfeeding-week-Workshop-Dr.-Pooja-Singhania.jpg",
          imageAlt: "Clinical specialist workshop at BCP",
        },
        {
          title: "Strategic BKC & Hospital Access",
          subtitle: "Central Healthcare & Corporate Hub",
          description:
            "Minutes from leading tertiary hospitals and corporate wellness headquarters in BKC, Santacruz, and Bandra for high-impact internships.",
          image: "/images/campus-activity/industry-visit/Go-Cheese.jpeg",
          imageAlt: "Food and nutrition industry exposure visit",
        },
        {
          title: "Interdisciplinary Health Perspective",
          subtitle: "Nutrition Meets Pharmaceutical Science",
          description:
            "Unique exposure to drug-nutrient interactions, nutraceuticals, and preventive healthcare frameworks rarely available in conventional nutrition colleges.",
          image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
          imageAlt: "Interdisciplinary nutrition masterclass",
        },
      ],
      environmentPoints: [
        {
          label: "Academic Precinct",
          detail: "Kalina, Santacruz East - beside University of Mumbai",
        },
        {
          label: "Core Strength",
          detail: "Clinical research, nutraceuticals & analytical rigor",
        },
        {
          label: "Industry Proximity",
          detail: "Minutes from BKC, Bandra & tertiary hospital networks",
        },
      ],
    },
  },
];

export function getCampusBySlug(slug: string): CampusData | undefined {
  return campusesData.find((c) => c.slug === slug);
}

export function getAllCampusSlugs(): string[] {
  return campusesData.map((c) => c.slug);
}
