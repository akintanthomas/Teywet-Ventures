import { ADDRESS_SHORT } from "@/lib/contactInfo";

export type LmsModule = {
  id: string;
  title: string;
  lessonTitle: string;
  duration: string;
  summary: string;
  manualTitle: string;
  manualLines: string[];
  quiz: {
    question: string;
    options: string[];
    correctOption: number;
  };
};

export const lmsCourses = [
  {
    id: "autocad-industrial-design",
    title: "Professional AutoCAD & 3D Industrial Design",
    completion: 68,
    nextWorkshop: "18 January 2027",
    workshopLocation: ADDRESS_SHORT,
    instructorAnnouncement:
      "Bring your drawing set and review the layer-management checklist before the next CAD practical.",
    modules: [
      {
        id: "safety-standards",
        title: "Module 1: Safety & Standards",
        lessonTitle: "Workshop Induction and Drawing Standards",
        duration: "24 min",
        summary:
          "Review workshop induction, drawing conventions, revision control, and safe use of digital and physical workstations.",
        manualTitle: "TETA Module 1 - Safety and Standards",
        manualLines: [
          "Workshop access requires an induction and task-specific safety briefing.",
          "Use approved drawing templates, units, title blocks, and revision identifiers.",
          "Keep technical files in the assigned course workspace and follow version control.",
          "Stop work and report unsafe conditions to the instructor.",
        ],
        quiz: {
          question:
            "What should you do before beginning a new workshop task?",
          options: [
            "Start immediately and ask for help later",
            "Review the task briefing and applicable safety controls",
            "Copy the previous learner's drawing",
          ],
          correctOption: 1,
        },
      },
      {
        id: "blueprint-reading",
        title: "Module 2: Technical Blueprint Reading",
        lessonTitle: "Drawing Views, Dimensions, and Annotations",
        duration: "31 min",
        summary:
          "Interpret orthographic views, dimensions, line types, symbols, and drawing notes before building or modifying a CAD model.",
        manualTitle: "TETA Module 2 - Blueprint Reading",
        manualLines: [
          "Confirm drawing number, revision, units, and scale before interpretation.",
          "Compare plan, elevation, and section views to understand component geometry.",
          "Read dimensions and tolerances from the drawing; do not infer missing values.",
          "Raise unclear symbols or conflicting notes for instructor review.",
        ],
        quiz: {
          question:
            "Which drawing information should you confirm before interpreting dimensions?",
          options: [
            "Drawing revision and units",
            "The colour of the title block",
            "The file creation date only",
          ],
          correctOption: 0,
        },
      },
      {
        id: "practical-assessment",
        title: "Module 3: Practical Assessment",
        lessonTitle: "Build, Check, and Submit a CAD Drawing Set",
        duration: "42 min",
        summary:
          "Apply drafting and modelling skills to a guided exercise, check the submission against requirements, and prepare clear deliverables.",
        manualTitle: "TETA Module 3 - Practical Assessment",
        manualLines: [
          "Read the assessment brief and identify required drawing deliverables.",
          "Build the drawing using the supplied dimensions and approved conventions.",
          "Check file names, units, annotations, and revision details before submission.",
          "Submit the native file and required PDF export through the course workflow.",
        ],
        quiz: {
          question:
            "What is a useful final check before submitting a drawing set?",
          options: [
            "Verify file names, units, annotations, and required exports",
            "Delete all revision information",
            "Submit only a screenshot of the drawing",
          ],
          correctOption: 0,
        },
      },
    ] satisfies LmsModule[],
  },
] as const;

export type LmsCourse = (typeof lmsCourses)[number];

export function getLmsCourse(courseId: string) {
  return lmsCourses.find((course) => course.id === courseId);
}
