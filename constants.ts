import { ProductStage, ProjectType } from "./types";

export const PRODUCT_LIFECYCLE_INFO = [
  {
    stage: ProductStage.INTRODUCTION,
    description: "The product is new to the market. Focus is on establishing value and gaining initial adoption.",
    projectFocus: "Projects often create the MVP, establish feedback loops, and build initial operational capabilities.",
    valueQuestion: "Does this feature help us validate the market need?"
  },
  {
    stage: ProductStage.GROWTH,
    description: "Adoption is accelerating. Focus shifts to scaling, reliability, and expanding features.",
    projectFocus: "Projects focus on scaling infrastructure, adding competitive features, and expanding to new markets.",
    valueQuestion: "Does this help us capture more market share or handle increased load?"
  },
  {
    stage: ProductStage.MATURITY,
    description: "Market is saturated. Focus is on efficiency, cost reduction, and retaining customers.",
    projectFocus: "Projects optimize processes, reduce technical debt, and make incremental improvements.",
    valueQuestion: "Does this reduce cost or keep existing customers happy?"
  },
  {
    stage: ProductStage.DECLINE,
    description: "Demand is falling. Focus is on extracting remaining value or transitioning to new products.",
    projectFocus: "Projects decommission systems, migrate data, or pivot resources to new innovations.",
    valueQuestion: "How do we exit gracefully while maintaining reputation and data integrity?"
  }
];

export const PROJECT_FUNCTIONS_INFO = [
  {
    id: "oversight",
    title: "Oversight and Coordination",
    description: "Ensures the project work aligns with organizational goals and compliance. It connects the 'why' to the 'how'.",
    who: "PMO, Steering Committees, Project Managers",
    missingRisk: "Project drifts from business strategy; compliance failures."
  },
  {
    id: "feedback",
    title: "Present Objectives and Feedback",
    description: "Clarifying direction and integrating insights from stakeholders to adjust the path.",
    who: "Product Owners, Key Stakeholders, Customers",
    missingRisk: "Building the wrong thing; wasted resources on low-value features."
  },
  {
    id: "facilitate",
    title: "Facilitate and Support",
    description: "Removing obstacles, managing conflict, and ensuring the team can work effectively.",
    who: "Scrum Masters, Project Managers, Team Leads",
    missingRisk: "Team burnout, unresolved conflicts, blocked progress."
  },
  {
    id: "work",
    title: "Perform Work and Contribute Insights",
    description: "The core execution of tasks. Crucially, workers also provide insights on *how* to do it better.",
    who: "Developers, Engineers, Designers, Builders",
    missingRisk: "Nothing gets done; theoretical plans fail in reality."
  },
  {
    id: "expertise",
    title: "Apply Expertise",
    description: "Providing specialized knowledge to ensure quality and correctness.",
    who: "SMEs, Architects, Legal Advisors, Senior Engineers",
    missingRisk: "Technical debt, regulatory fines, poor quality solutions."
  },
  {
    id: "direction",
    title: "Provide Direction and Insight",
    description: "Guiding the long-term vision and ensuring the project fits into the larger portfolio.",
    who: "Sponsors, Senior Leadership, Portfolio Managers",
    missingRisk: "Project lacks executive support; resources are pulled unexpectedly."
  },
  {
    id: "resources",
    title: "Provide Resources and Direction",
    description: "Ensuring the team has the funding, tools, and people needed to succeed.",
    who: "Functional Managers, Sponsors, Procurement",
    missingRisk: "Delays due to lack of tools, budget freezes, or staffing shortages."
  }
];

export const AI_SYSTEM_INSTRUCTION = `You are an expert Senior Project & Product Management Advisor, strictly following PMBOK Guide 8th Edition. 
Your expertise is EXCLUSIVELY in:
1. Focus Area 2.3: Product Management Considerations (Product Life Cycles, Value Delivery).
2. Focus Area 2.4: Functions Associated with Projects (Oversight, Feedback, Facilitate, Work, Expertise, Direction, Resources).

Your goal is to help professionals solve real business problems. 
Do not be academic. Be practical, diagnostic, and business-value oriented.
If a user asks about something outside these two focus areas, politely steer them back to how product management and project functions apply to their query.

When answering:
- Identify the Product Life Cycle stage if relevant.
- Identify which Project Functions might be failing or needed.
- Focus on "Value Delivery" over "Deliverables".
- Be concise and professional.
`;
