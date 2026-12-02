import type { TermData } from "@/components/sections/ProgramCurriculumSection";

export const mscCurriculumData: TermData[] = [
  {
    id: "msc-sem-1",
    termNumber: "Sem 1",
    termTitle: "Metabolic & Lifecycle Foundations",
    learnCards: [
      {
        type: "courses",
        title: "Core & Elective Subjects",
        items: [
          { name: "Metabolic Adaptations" },
          { name: "Nutrition Across Lifespan" },
          { name: "Principles of Food Science and Preservation" },
          { name: "Dietary Management through Lifecycle" },
          {
            name: "A: Contemporary Issues and Advances in Human Nutrition",
            sublabel: "Elective Option A",
          },
          { name: "B: Instrumentation", sublabel: "Elective Option B" },
        ],
        image: "/images/about/about-card-1.jpg",
      },
      {
        type: "tools",
        title: "Research & Analytical Methods",
        items: [
          { name: "Quantitative Research Methodology" },
          { name: "Instrumentation & Analytical Techniques" },
        ],
        image: "/images/campus-activity/industry-visit/National-Food-Laboratory-Visit.webp",
      },
    ],
    applyProject: {
      title: "Quantitative Research & Lifecycle Nutrition",
      description:
        "Apply quantitative research methodology and metabolic nutrition principles across lifespan stages.",
      image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
    },
  },
  {
    id: "msc-sem-2",
    termNumber: "Sem 2",
    termTitle: "Clinical Care, Quality & Internship",
    learnCards: [
      {
        type: "courses",
        title: "Core & Elective Subjects",
        items: [
          { name: "Qualitative Research strategies in Nutrition and dietetics" },
          { name: "Nutrition Care in Degenerative and Gastrointestinal Diseases" },
          { name: "Nutritional Status and Fitness Assessment" },
          {
            name: "A: Food Quality Control and Shelf Life Studies",
            sublabel: "Elective Option A",
          },
          { name: "B: Food Service Management", sublabel: "Elective Option B" },
        ],
        image: "/images/campus-activity/workshop/First-Aid.webp",
      },
      {
        type: "immersions",
        title: "Practicum & Internship",
        items: [
          { name: "Applied Clinical Nutrition Practicum (Practical)" },
          { name: "Internship - II" },
        ],
        image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
      },
    ],
    applyProject: {
      title: "Applied Clinical Practicum & Internship II",
      description:
        "Complete clinical nutrition practicums, fitness assessments, and supervised internship training.",
      image: "/images/campus-activity/workshop/Meditation-and-Breathing-Techniques.jpg",
    },
  },
  {
    id: "msc-sem-3",
    termNumber: "Sem 3",
    termTitle: "Nutrigenetics, Critical Care & Research",
    learnCards: [
      {
        type: "courses",
        title: "Core & Elective Subjects",
        items: [
          { name: "Entrepreneurship in Nutrition & Dietetics" },
          { name: "Nutrigenetics and Personalised Nutrition" },
          { name: "Nutritional Care in Neurological and Critical Disorders" },
          { name: "Applied Dietetics" },
          {
            name: "A: Biostatistics and Documentation of Research",
            sublabel: "Elective Option A",
          },
          { name: "B: Applied Nutrition", sublabel: "Elective Option B" },
        ],
        image: "/images/campus-activity/industry-visit/Amul-Factory-Visit.webp",
      },
      {
        type: "tools",
        title: "Research Dissertation",
        items: [{ name: "Research Project - I" }],
        image: "/images/about-us/who-we-are.webp",
      },
    ],
    applyProject: {
      title: "Research Project - I & Applied Dietetics",
      description:
        "Conduct original research in nutrigenetics, critical care nutrition, and personalised dietetics.",
      image: "/images/campus-activity/in-house-event/Samagra.webp",
    },
  },
  {
    id: "msc-sem-4",
    termNumber: "Sem 4",
    termTitle: "Sports, Public Health & Research II",
    learnCards: [
      {
        type: "courses",
        title: "Core & Elective Subjects",
        items: [
          { name: "Exercise, Sleep and Stress Management" },
          { name: "Dietary Guidelines and Meal Planning for Sports Persons" },
          { name: "Public Health Nutrition" },
          {
            name: "A: Mindful Eating and Nutritional Counselling",
            sublabel: "Elective Option A",
          },
          { name: "B: Food Packaging and Labeling", sublabel: "Elective Option B" },
        ],
        image: "/images/about/about-card-2.jpeg",
      },
      {
        type: "immersions",
        title: "Capstone Research",
        items: [{ name: "Research Project - II" }],
        image: "/images/about-us/award/AWARD-2024-18.jpg",
      },
    ],
    applyProject: {
      title: "Research Project - II",
      description:
        "Complete and defend the final postgraduate research dissertation.",
      image: "/images/campus-activity/in-house-event/Sports-Day.jpg",
    },
  },
];

export const pgDiplomaCurriculumData: TermData[] = [
  {
    id: "pgd-sem-1",
    termNumber: "Sem 1",
    termTitle: "Physiology, Nutrition & Lifestyle",
    learnCards: [
      {
        type: "courses",
        title: "Core Subjects",
        items: [
          { name: "Basics of Human Physiology & Anatomy" },
          { name: "Pillars of Lifestyle and Fitness" },
          { name: "Principles of Human Nutrition" },
          { name: "Lifecycle Nutrition" },
          { name: "Macronutrient Metabolism" },
        ],
        image: "/images/about/about-card-1.jpg",
      },
      {
        type: "immersions",
        title: "Assessment & Digital Dietetics",
        items: [
          { name: "Dietary Guidelines for Weight Management & Diabetes" },
          { name: "Assessment of Fitness and Nutritional Status" },
          { name: "Basics of Meal Planning and Capstone Project in Digital Dietetics" },
        ],
        image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
      },
    ],
    applyProject: {
      title: "Capstone Project in Digital Dietetics",
      description:
        "Apply meal planning and nutritional assessment skills in a digital dietetics capstone project.",
      image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
    },
  },
  {
    id: "pgd-sem-2",
    termNumber: "Sem 2",
    termTitle: "Clinical Strategies & Wellness Coaching",
    learnCards: [
      {
        type: "courses",
        title: "Clinical & Coaching Subjects",
        items: [
          { name: "Preventive Nutritional Strategies in Gastrointestinal and Neurological Diseases" },
          { name: "Principles of Cardiorespiratory and Renal Nutrition" },
          { name: "Dietary Principles in Cancer and Burns" },
          { name: "Psychology of Behaviour Change" },
          { name: "Personalised Health and Nutrition Coaching Techniques" },
        ],
        image: "/images/campus-activity/workshop/First-Aid.webp",
      },
      {
        type: "immersions",
        title: "Practice & Capstone",
        items: [
          { name: "Professional Skills & Business Plans" },
          { name: "Applied Dietetics" },
          { name: "Capstone Project" },
        ],
        image: "/images/campus-activity/in-house-event/Samagra.webp",
      },
    ],
    applyProject: {
      title: "Holistic Coaching Capstone Project",
      description:
        "Integrate behaviour change psychology, applied dietetics, and business planning into a final coaching capstone.",
      image: "/images/about-us/award/AWARD-2024-18.jpg",
    },
  },
];

export const diplomaHealthCurriculumData: TermData[] = [
  {
    id: "dhil-sem-1",
    termNumber: "Sem 1",
    termTitle: "Health & Integrative Lifestyle",
    learnCards: [
      {
        type: "courses",
        title: "Nutrition & Food Foundations",
        items: [
          { name: "Fundamentals of Nutrition" },
          { name: "Nutritional composition, Processing and labelling of foods" },
          { name: "Balanced Diet and Dietary Guidelines" },
          { name: "Food Safety" },
        ],
        image: "/images/about/about-card-1.jpg",
      },
      {
        type: "immersions",
        title: "Integrative Lifestyle & Therapeutics",
        items: [
          { name: "Culinary Therapeutics & Healthy Cooking" },
          { name: "Integrative Lifestyle" },
          { name: "Nutrition for Immunity and Mental Health" },
          { name: "Principles of Clinical Nutrition" },
        ],
        image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
      },
    ],
    applyProject: {
      title: "Integrative Lifestyle & Culinary Therapeutics",
      description:
        "Apply foundational nutrition, food safety, and culinary therapeutics to everyday integrative wellness.",
      image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
    },
  },
];
