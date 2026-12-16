import toolkitSnapshot from "@/content/projects/autonomous-ml-toolkit/snapshot.json";
import fashionSnapshot from "@/content/projects/ai-fashion-assistant/snapshot.json";
import type { ReadmeSnapshot } from "@/types/readme";

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  github?: string;
  githubPrivate?: boolean;
  image?: { src: string; alt: string; width?: number; height?: number };
  readme?: ReadmeSnapshot;
  caseStudy?: {
    imageCaption: string;
    driveVideoId?: string;
    facts: { label: string; value: string }[];
    sections: { title: string; body: string }[];
  };
};

export const invigilatorAssignmentPeriod = {
  startDate: "2026-08-24",
  endDate: "2026-12-13",
  dateLabel: "Aug – Dec 2026",
  period: "Aug 24 – Dec 13, 2026",
  duration: "111 days (nearly 16 weeks)",
};

export const invigilatorAssignment = {
  slug: "invigilator-assignment",
  title: "Invigilator Assignment Problem",
  subtitle: "Mathematical Modeling (CO2011) · HCMUT",
  description:
    "A team project that builds exam invigilation schedules, balances workload, and checks rules across days using SAT, integer programming, finite automata, and discrete dynamical systems.",
  technologies: ["Python", "PySAT", "PuLP / CBC", "Streamlit"],
  github: "https://github.com/trietminhh/CO2011-261-L-2510223",
  githubPrivate: true,
  image: {
    src: "/projects/invigilator-assignment/presentation-thumbnail.webp",
    alt: "Opening slide of the Invigilator Assignment Problem presentation with the VNU-HCM and HCMUT logos",
    width: 768,
    height: 432,
  },
  caseStudy: {
    imageCaption: "Opening slide from the team’s presentation video at 00:05.",
    driveVideoId: "1Ekdtb2oEqVqK5rv_8szGMlQmj8OkqZ73",
    facts: [
      {
        label: "Course",
        value: "Mathematical Modeling (CO2011) · Class L01 · Semester 261 (2026–2027)",
      },
      {
        label: "University",
        value:
          "Ho Chi Minh City University of Technology (HCMUT), VNU-HCM · Faculty of Computer Science and Engineering",
      },
      { label: "Supervisor", value: "ThS. Mai Xuân Toàn" },
      {
        label: "Project duration",
        value: `${invigilatorAssignmentPeriod.period} · ${invigilatorAssignmentPeriod.duration}, from the first commit to final submission.`,
      },
    ],
    sections: [
      {
        title: "Team",
        body: "Trần Tấn Thịnh (team lead), Trần Vĩnh Gia Tấn, Nguyễn Cường Thịnh, and Hồ Minh Triết completed the project. Dương Nguyễn Minh Khang contributed to the logic and integer programming modules during the early stages.",
      },
      {
        title: "My contribution",
        body: "I led project coordination, implemented the workload-balancing objective and baseline evaluation, worked on automata minimization and stability analysis, and integrated the modules through a shared validation service.",
      },
      {
        title: "Results",
        body: "The integer programming model produced 769 assignments across 83 exam sessions for 73 invigilators. It reduced the highest individual workload from 19 to 11 assignments compared with the baseline. The Streamlit dashboard lets users inspect validated schedules and run smaller scheduling scenarios.",
      },
    ],
  },
} satisfies Project;

export const projects: Project[] = [
  invigilatorAssignment,
  {
    slug: "autonomous-ml-toolkit",
    title: "autonomous-ml-toolkit",
    subtitle: "ML Experiment & Evaluation Toolkit",
    description:
      "A YAML-driven toolkit for tabular classification and regression experiments, with scikit-learn pipelines, training-only cross-validation, MLflow tracking, and Markdown reports.",
    technologies: ["Python", "scikit-learn", "MLflow", "YAML"],
    github: "https://github.com/ThinhTran2208/autonomous-ml-toolkit",
    image: {
      src: Object.values(toolkitSnapshot.images)[0],
      alt: "MLflow interface comparing Iris experiment runs by cross-validation accuracy",
    },
    readme: toolkitSnapshot,
  },
  {
    slug: "ai-fashion-assistant",
    title: "outfit-compatibility-system",
    description:
      "A modular outfit compatibility pipeline with frozen FashionCLIP embeddings, leave-one-out diagnosis, and grounded VLM explanations. Replacement recommendations remain future work.",
    technologies: ["Python", "PyTorch", "FashionCLIP", "Qwen3-VL"],
    github: "https://github.com/ThinhTran2208/outfit-compatibility-system",
    image: {
      src: "/projects/ai-fashion-assistant/team-presentation.jpg",
      alt: "Fashion Outfit Compatibility System project team in front of a presentation screen",
      width: 2048,
      height: 1365,
    },
    readme: fashionSnapshot,
  },
];
