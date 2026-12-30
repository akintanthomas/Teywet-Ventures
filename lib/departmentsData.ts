export const departments = [
  {
    slug: "engineering-design-autocad",
    name: "Engineering Design & AutoCAD",
    summary:
      "Engineering design and technical documentation supporting concept development, detailed design, and project delivery.",
    services: [
      "2D drafting and production drawings",
      "3D CAD modelling and design visualisation",
      "Structural detailing and connection drawings",
      "Piping and Instrumentation Diagrams (P&ID)",
      "Reverse engineering and as-built documentation",
    ],
    standards: [
      "COREN-aligned engineering practice and applicable Nigerian requirements",
      "Project-specified structural codes and design criteria",
      "Drawing control, revision management, and document review",
    ],
    softwareEquipment: [
      "AutoCAD for 2D drafting and P&ID documentation",
      "SolidWorks for 3D mechanical modelling",
      "Tekla Structures for structural modelling and detailing",
      "Design review and drawing coordination workflows",
    ],
  },
  {
    slug: "welding-metal-fabrication",
    name: "Welding & Metal Fabrication",
    summary:
      "Fabrication and welding services for structural, pressure, piping, and heavy industrial applications.",
    services: [
      "Structural steelwork and fabrication",
      "Pressure vessel fabrication support",
      "Industrial piping fabrication and assembly",
      "Heavy metal fabrication and fit-up",
      "Weld inspection coordination and fabrication records",
    ],
    standards: [
      "ASME Boiler and Pressure Vessel Code requirements, where specified",
      "AWS D1.1 structural welding provisions, where applicable",
      "Approved project welding procedures and inspection requirements",
    ],
    softwareEquipment: [
      "SMAW (Shielded Metal Arc Welding)",
      "GTAW (Gas Tungsten Arc Welding)",
      "GMAW (Gas Metal Arc Welding)",
      "Fabrication, fit-up, cutting, and dimensional inspection equipment",
    ],
  },
  {
    slug: "engineering-consultancy",
    name: "Engineering Consultancy",
    summary:
      "Technical advisory and project services to support informed decisions, controlled execution, and accountable delivery.",
    services: [
      "Project management and coordination",
      "Feasibility studies and technical options assessment",
      "QA/QC inspection planning and coordination",
      "Technical audits and gap assessments",
      "Engineering reviews and implementation support",
    ],
    standards: [
      "Applicable regulatory requirements and client engineering specifications",
      "Project quality plans and inspection and test plans",
      "Risk-based review, verification, and reporting practices",
    ],
    softwareEquipment: [
      "Project planning and progress-control tools",
      "CAD and document review platforms",
      "Inspection checklists and QA/QC reporting templates",
      "Field inspection and measurement instruments, as project-scoped",
    ],
  },
  {
    slug: "building-construction",
    name: "Building & Construction",
    summary:
      "Civil and building construction services for industrial, commercial, and supporting infrastructure projects.",
    services: [
      "Civil works and site preparation",
      "Industrial warehouses and facility structures",
      "Commercial building structures",
      "Construction coordination and site supervision",
      "Progress, quality, and HSE monitoring",
    ],
    standards: [
      "Applicable Nigerian building regulations and authority requirements",
      "Project-specified structural and construction standards",
      "Approved construction drawings, specifications, and method statements",
    ],
    softwareEquipment: [
      "AutoCAD and Tekla Structures for drawing and coordination review",
      "Construction scheduling and progress tracking tools",
      "Surveying and site measurement equipment, as project-scoped",
      "Construction plant and equipment selected for approved work methods",
    ],
  },
] as const;

export type Department = (typeof departments)[number];

export function getDepartmentBySlug(slug: string) {
  return departments.find((department) => department.slug === slug);
}
