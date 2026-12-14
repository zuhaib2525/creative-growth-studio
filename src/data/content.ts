export const capabilities = [
  { title: "Creative Intelligence Lab", text: "Competitor research, customer objections, product positioning and the creative opportunities hiding in plain sight.", tag: "Research" },
  { title: "Concept & Script Studio", text: "Hooks, scripts, story structures and direct-response ideas shaped around what makes the product matter.", tag: "Strategy" },
  { title: "Cinematic AI Production", text: "Product films, lifestyle sequences, macro details and considered visual worlds, guided by human creative direction.", tag: "Film" },
  { title: "UGC & Creator-Style Production", text: "Creator-style ads, product demonstrations and spokesperson formats built for a natural, platform-aware voice.", tag: "Creator" },
  { title: "Motion & Visual Experimentation", text: "CGI-inspired animation, 3D product storytelling, motion graphics and clear product explainers.", tag: "Motion" },
  { title: "Creative Variation Factory", text: "Alternate hooks, opening scenes, calls to action, aspect ratios and campaign adaptations from an approved master.", tag: "Variation" },
  { title: "Performance Intelligence", text: "A review of supplied campaign data, testing observations, creative fatigue and practical next iterations.", tag: "Iteration" },
  { title: "Dedicated Client Experience", text: "A clear roadmap, one point of contact, predictable production stages and organized delivery.", tag: "Partnership" },
];

export const processStages = [
  { number: "01", title: "Discover", text: "We learn the product, the audience, the brand and the business objective." },
  { number: "02", title: "Intelligence", text: "We map the competitive landscape, customer motivations and creative openings." },
  { number: "03", title: "Concept", text: "We shape hooks, scripts, visual directions and clear creative hypotheses." },
  { number: "04", title: "Produce", text: "We make the work through an AI-native production workflow with human direction." },
  { number: "05", title: "Iterate", text: "Where data is available, we use it to guide the next set of creative variations." },
];

export const concepts = [
  { id: "skin", category: "Beauty", title: "Soft Focus", format: "Barrier-care product study", note: "Speculative creative concept" },
  { id: "object", category: "Product", title: "The Modern Object", format: "Consumer technology film study", note: "Speculative creative concept" },
  { id: "scent", category: "Beauty", title: "After Hours", format: "Fragrance visual direction", note: "Speculative creative concept" },
  { id: "ritual", category: "Lifestyle", title: "Daily Ritual", format: "Lifestyle campaign direction", note: "Speculative creative concept" },
];

export const conceptCategories = ["All concepts", "Beauty", "Product", "Lifestyle"] as const;
export type ConceptCategory = (typeof conceptCategories)[number];

export const packages = [
  {
    name: "Creative Launch",
    price: "$749",
    description: "A thoughtful first step into a consistent creative pipeline.",
    features: ["4 original concepts", "8 finished video deliverables", "2 UGC-style ads", "1 cinematic product concept", "1 animated or educational concept", "8 alternative hooks or openings", "3 static creatives", "Monthly competitor review", "Creative testing recommendations", "Shared project dashboard", "2 consolidated revision rounds per concept"],
  },
  {
    name: "Creative Growth",
    price: "$1,490",
    description: "A connected monthly system for brands ready to test new angles.",
    featured: true,
    features: ["6 original concepts", "12 finished video deliverables", "3 UGC-style advertisements", "2 cinematic product commercials", "1 animated or educational advertisement", "12 alternative hooks", "6 static ad creatives", "Up to 3 aspect-ratio adaptations per suitable approved master", "Competitor advertising analysis", "Customer objection and messaging research", "Creative testing matrix", "Performance review using supplied campaign data", "Weekly progress updates", "Dedicated creative roadmap", "2 consolidated revision rounds per concept", "Priority production queue"],
  },
  {
    name: "Creative Domination",
    price: "$2,490",
    description: "A higher-volume creative engine for multiple campaign directions.",
    features: ["10 original creative concepts", "20 finished video deliverables", "UGC, cinematic, animation and product-focused advertising", "20 alternative hooks", "10 static advertising creatives", "Multiple campaign angles and audience hypotheses", "Advanced competitor research", "Weekly performance review", "Monthly strategy meeting", "Priority production queue", "Shared asset library", "Creative fatigue monitoring", "2 consolidated revision rounds per concept"],
  },
];

export const principles = [
  "Transparent monthly pricing",
  "No compulsory long-term lock-ins",
  "Defined deliverables and revision policies",
  "No surprise production charges",
  "One point of contact",
  "Structured weekly updates",
  "Organized delivery",
  "Client ownership of paid-for final deliverables, subject to agreed rights and licensing",
];
