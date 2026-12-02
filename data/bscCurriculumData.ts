import type { TermData } from "@/components/sections/ProgramCurriculumSection";

export const bscCurriculumData: TermData[] = [
  {
    id: "sem-1",
    termNumber: "Sem 1",
    termTitle: "Foundations of Nutrition & Physiology",
    learnCards: [
      {
        type: "courses",
        title: "Core & Elective Subjects",
        items: [
          { name: "Basic Nutrition - Energy and Macronutrients" },
          { name: "Human Physiology - I" },
          { name: "A: International Sports Management - I", sublabel: "Elective Option A" },
          { name: "B: India Socio Political Economics System & Current Affairs", sublabel: "Elective Option B" },
          { name: "A: World Cultures - I", sublabel: "Elective Option A" },
          { name: "B: Business Mathematics & Statistics - I", sublabel: "Elective Option B" },
        ],
        image: "/images/about/about-card-1.jpg",
      },
      {
        type: "immersions",
        title: "Practicals & Foundation Courses",
        items: [
          { name: "Food Analysis", sublabel: "Qualitative & quantitative macronutrient analysis" },
          { name: "Physiology", sublabel: "CBC, haemoglobin, heart rate & BP assessment" },
          { name: "Functional English - I" },
          { name: "Environmental Studies" },
          { name: "Constitution of India & Human Rights" },
          { name: "Basics of Yoga – I / NSS / NCC" },
        ],
        image: "/images/campus-activity/industry-visit/National-Food-Laboratory-Visit.webp",
      },
    ],
    applyProject: {
      title: "Food Analysis & Human Physiology Practicum",
      description:
        "Apply foundational nutrition and physiology concepts in the lab through qualitative and quantitative food analysis for macronutrients, blood cell identification, CBC interpretation, haemoglobin estimation, and measuring exercise impact on heart rate and blood pressure.",
      image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
    },
  },
  {
    id: "sem-2",
    termNumber: "Sem 2",
    termTitle: "Food Science, Micronutrients & Meal Planning",
    learnCards: [
      {
        type: "courses",
        title: "Core & Elective Subjects",
        items: [
          { name: "Food Science and Food Chemistry" },
          { name: "Basic Nutrition - Micronutrients" },
          { name: "Microbial Food Spoilage" },
          { name: "International Sports Management - II" },
          { name: "Indian Economy" },
          { name: "World Cultures - II" },
          { name: "Business Mathematics and Statistics – II" },
        ],
        image: "/images/campus-activity/workshop/First-Aid.webp",
      },
      {
        type: "immersions",
        title: "Practicals & Skill Development",
        items: [
          { name: "Meal Planning", sublabel: "Balanced diet planning & portion control" },
          { name: "Food Science", sublabel: "Composition & properties of food groups" },
          { name: "Functional English - II" },
          { name: "Personal Effectiveness at Workplace" },
          { name: "Basics of Yoga – II / NSS / NCC / Sports / Cultural" },
        ],
        image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
      },
    ],
    applyProject: {
      title: "Applied Meal Planning & Food Science Lab",
      description:
        "Translate micronutrient and food chemistry principles into practical meal plans while studying food spoilage, preservation, and workplace effectiveness.",
      image: "/images/campus-activity/workshop/Meditation-and-Breathing-Techniques.jpg",
    },
  },
  {
    id: "sem-3",
    termNumber: "Sem 3",
    termTitle: "Lifecycle Nutrition & Lifestyle Pillars",
    learnCards: [
      {
        type: "courses",
        title: "Core Subjects",
        items: [
          { name: "Lifecycle Nutrition - I" },
          { name: "Food Processing" },
          { name: "Human Physiology - II" },
          { name: "Corporate Communication and Public Relations - I" },
          { name: "Quantitative Techniques - I" },
          { name: "Hindi - I" },
        ],
        image: "/images/campus-activity/industry-visit/Amul-Factory-Visit.webp",
      },
      {
        type: "immersions",
        title: "Practicals & Lifestyle Studies",
        items: [
          { name: "Lifecycle Nutrition - I (Practical)" },
          { name: "Healthy Cooking Practices (Practical)" },
          { name: "Lifestyle Pillars - I", sublabel: "Integrative wellness & daily habits" },
        ],
        image: "/images/campus-activity/industry-visit/Go-Cheese.jpeg",
      },
    ],
    applyProject: {
      title: "Healthy Cooking & Lifecycle Diet Practicals",
      description:
        "Design and prepare nutrient-preserving recipes through Healthy Cooking Practices (Practical) and apply Lifecycle Nutrition - I protocols across developmental stages.",
      image: "/images/campus-activity/community-service/food-donation.webp",
    },
  },
  {
    id: "sem-4",
    termNumber: "Sem 4",
    termTitle: "Biochemistry & Community Nutrition",
    learnCards: [
      {
        type: "courses",
        title: "Core Subjects",
        items: [
          { name: "Lifecycle Nutrition - II" },
          { name: "Biochemistry" },
          { name: "Community Nutrition" },
          { name: "Nutritional and Clinical Biochemistry" },
          { name: "Corporate Communication and Public Relations - II" },
          { name: "Quantitative Techniques - II" },
          { name: "Hindi - II" },
        ],
        image: "/images/about/about-card-2.jpeg",
      },
      {
        type: "immersions",
        title: "Practicals & Lifestyle Studies",
        items: [
          { name: "Lifecycle Nutrition - II (Practical)" },
          {
            name: "Awareness of Food Hygiene and Sanitation in the Community and Nutritional Assessment (Practical)",
          },
          { name: "Lifestyle Pillars - II", sublabel: "Holistic lifestyle integration" },
        ],
        image: "/images/about-us/who-we-are.webp",
      },
    ],
    applyProject: {
      title: "Community Nutritional Assessment & Hygiene",
      description:
        "Conduct community-level nutritional assessments and food hygiene & sanitation audits alongside Lifecycle Nutrition - II practicals.",
      image: "/images/campus-activity/in-house-event/Samagra.webp",
    },
  },
  {
    id: "sem-5",
    termNumber: "Sem 5",
    termTitle: "Metabolic Disorders & Counselling",
    learnCards: [
      {
        type: "courses",
        title: "Core & Elective Subjects",
        items: [
          { name: "Nutrition in Metabolic and Endocrine Disorders" },
          { name: "Nutritional Care Process and Special Feeding Techniques" },
          { name: "A: Food preservation (Theory)", sublabel: "Elective Option A" },
          { name: "B: Nutrition in Adverse Climatic Conditions", sublabel: "Elective Option B" },
          { name: "Food Psychology" },
          { name: "Nutritional Counselling (Theory)" },
        ],
        image: "/images/about-us/why-choose-bg.webp",
      },
      {
        type: "immersions",
        title: "Therapeutics & Career Readiness",
        items: [
          { name: "Diet Therapy - I", sublabel: "Clinical therapeutic diet planning" },
          { name: "Holistic Skill Development for Career Readiness" },
        ],
        image: "/images/campus-activity/in-house-event/new-event.jpg",
      },
    ],
    applyProject: {
      title: "Diet Therapy - I & Nutritional Counselling",
      description:
        "Apply the Nutritional Care Process to metabolic and endocrine disorders, integrating food psychology and counselling techniques for patient adherence.",
      image: "/images/about-us/award/AWARD-2024-18.jpg",
    },
  },
  {
    id: "sem-6",
    termNumber: "Sem 6",
    termTitle: "Critical Care, Fitness & Internship I",
    learnCards: [
      {
        type: "courses",
        title: "Core & Elective Subjects",
        items: [
          { name: "Nutrition for Gastrointestinal and Renal Diseases" },
          { name: "Critical Care Nutrition" },
          { name: "A: Food Product Development and Entrepreneurship", sublabel: "Elective Option A" },
          { name: "B: Sports Psychology", sublabel: "Elective Option B" },
          { name: "Nutrition for Exercise and Fitness" },
        ],
        image: "/images/about/about-card-1.jpg",
      },
      {
        type: "immersions",
        title: "Practicals & Internship",
        items: [
          { name: "Diet Therapy - II (Practical)" },
          { name: "Internship / Project Work - I", sublabel: "Supervised industry or clinical placement" },
        ],
        image: "/images/campus-activity/in-house-event/Sports-Day.jpg",
      },
    ],
    applyProject: {
      title: "Diet Therapy - II & Internship / Project Work - I",
      description:
        "Gain hands-on clinical and industry experience through Internship / Project Work - I while mastering therapeutic diets for gastrointestinal, renal, and critical care patients.",
      image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
    },
  },
  {
    id: "sem-7",
    termNumber: "Sem 7",
    termTitle: "Honours Research & Advanced Nutrition",
    learnCards: [
      {
        type: "courses",
        title: "Advanced Core Subjects",
        items: [
          { name: "Metabolic Adaptations" },
          { name: "Nutrition Across Lifespan" },
          { name: "Principles of Food Science and Preservation" },
          { name: "Dietary Management through Lifecycle" },
          { name: "Contemporary Issues and Advances in Human Nutrition" },
        ],
        image: "/images/campus-activity/industry-visit/National-Food-Laboratory-Visit.webp",
      },
      {
        type: "tools",
        title: "Instrumentation & Research",
        items: [
          {
            name: "Instrumentation (Theory)",
            sublabel: "Colorimetry, spectrophotometry, chromatography, electrophoresis & analysers",
          },
          {
            name: "Quantitative Research Methodology",
            sublabel: "Research design, sampling, data collection & scientific writing",
          },
        ],
        image: "/images/about-us/who-we-are.webp",
      },
    ],
    applyProject: {
      title: "Quantitative Research & Instrumentation",
      description:
        "Design quantitative nutrition research studies using validated sampling and measurement tools while understanding analytical instrumentation including chromatography and spectrophotometry.",
      image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
    },
  },
  {
    id: "sem-8",
    termNumber: "Sem 8",
    termTitle: "Public Health, Practicum & Internship II",
    learnCards: [
      {
        type: "courses",
        title: "Core Honours Subjects",
        items: [
          { name: "Public Health Nutrition (Theory)" },
          { name: "Qualitative Research strategies in Nutrition and dietetics" },
          { name: "Nutrition Care in Degenerative and Gastrointestinal Diseases" },
          { name: "Food Quality Control and Shelf Life Studies" },
          { name: "Food Service Management" },
        ],
        image: "/images/campus-activity/workshop/First-Aid.webp",
      },
      {
        type: "immersions",
        title: "Clinical Practicum & Internship II",
        items: [
          { name: "Applied Clinical Nutrition Practicum (Practical)" },
          { name: "Nutritional Status and Fitness Assessment" },
          { name: "Internship - II", sublabel: "Final clinical / industry residency" },
        ],
        image: "/images/campus-activity/in-house-event/Samagra.webp",
      },
    ],
    applyProject: {
      title: "Applied Clinical Practicum & Internship - II",
      description:
        "Complete the final Applied Clinical Nutrition Practicum, Nutritional Status and Fitness Assessment, and Internship - II to transition into professional dietetics, research, or wellness practice.",
      image: "/images/about-us/award/AWARD-2024-18.jpg",
    },
  },
];
