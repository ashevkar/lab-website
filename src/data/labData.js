export const labInfo = {
  name: "Fefferman Lab",
  fullName: "Computational Epidemiology & Ecology Lab",
  tagline: "Modeling the invisible forces that shape populations",
  university: "Arizona State University",
  department: "School of Complex Adaptive Systems",
  description:
    "We develop mathematical and computational models to understand how diseases spread through populations, how animal societies self-organize, and how complex adaptive systems evolve over time.",
  email:"nileshdixit@asu.edu",
  location: "Tempe, AZ 85281",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "researcher", label: "Researcher" },
  { id: "projects", label: "Projects" },
  { id: "people", label: "People" },
  { id: "publications", label: "Publications" },
  { id: "facilities", label: "Facilities" },
  { id: "news", label: "Group News" },
  { id: "gallery", label: "Gallery" },
];

export const researcher = {
  name: "Dr. Nina Fefferman",
  title: "Professor & Principal Investigator",
  university: "Arizona State University",
  bio: "Dr. Fefferman's research sits at the intersection of mathematics, biology, and public health. She studies how diseases spread, how animal social structures affect disease dynamics, and how evolutionary pressures shape behavior. Her interdisciplinary approach combines agent-based modeling, network theory, and epidemiological fieldwork.",
  expertise: [
    "Computational Epidemiology",
    "Network Theory",
    "Agent-Based Modeling",
    "Disease Dynamics",
    "Evolutionary Biology",
    "Mathematical Ecology",
  ],
  education: [
    { degree: "Ph.D. in Applied Mathematics", school: "Rutgers University", year: "2005" },
    { degree: "B.S. in Mathematics", school: "MIT", year: "2000" },
  ],
  awards: [
    "NSF CAREER Award, 2012",
    "NIH R01 Grant Recipient",
    "ASU President's Award for Innovation",
  ],
};

export const projects = [
  {
    id: 1,
    title: "Disease Spread in Social Networks",
    status: "Active",
    category: "Epidemiology",
    description:
      "Developing novel network models that capture the heterogeneity of human social interactions to better predict outbreak dynamics and evaluate intervention strategies.",
    funding: "NIH R01, $1.2M",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    tags: ["Network Theory", "COVID-19", "Intervention Modeling"],
  },
  {
    id: 2,
    title: "IdeaXpace: Collaborative Research Platform",
    status: "Active",
    category: "Software",
    description:
      "Building a web-based collaborative space for interdisciplinary researchers to share ideas, connect across fields, and accelerate discovery through structured brainstorming tools.",
    funding: "ASU Internal Grant",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80",
    tags: ["React", "Collaboration", "Research Tools"],
  },
  {
    id: 3,
    title: "Evolutionary Game Theory in Animal Societies",
    status: "Active",
    category: "Ecology",
    description:
      "Investigating how cooperation and conflict emerge in animal colonies, with focus on social insects and their remarkable ability to suppress disease within highly dense populations.",
    funding: "NSF DEB-2045304",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80",
    tags: ["Game Theory", "Entomology", "Social Insects"],
  },
  {
    id: 4,
    title: "One Health: Wildlife–Human Disease Interface",
    status: "Active",
    category: "Public Health",
    description:
      "Modeling zoonotic disease spillover events at the wildlife–human interface to identify hotspots and guide conservation-health co-management policies.",
    funding: "NIH Fogarty International, $890K",
    image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=600&q=80",
    tags: ["Zoonosis", "Conservation", "Policy"],
  },
  {
    id: 5,
    title: "AI-Assisted Epidemic Forecasting",
    status: "Ongoing",
    category: "AI / ML",
    description:
      "Combining mechanistic epidemiological models with machine learning to produce real-time, adaptive forecasts for emerging infectious disease outbreaks.",
    funding: "DARPA, Collaborative Award",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    tags: ["Machine Learning", "Forecasting", "Real-Time"],
  },
  {
    id: 6,
    title: "Behavioral Immunity in Social Organisms",
    status: "Completed",
    category: "Ecology",
    description:
      "Examined how collective behavioral changes in social organisms — grooming, isolation, resource partitioning — serve as a first line of immune defense against pathogens.",
    funding: "NSF IOS-1856007",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&q=80",
    tags: ["Behavioral Ecology", "Immunity", "Ants"],
  },
];

export const people = [
  {
    id: 1,
    name: "Dr. Nina Fefferman",
    role: "Principal Investigator",
    level: "Faculty",
    bio: "Computational epidemiologist and mathematical ecologist with 20+ years of interdisciplinary research.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    research: ["Epidemiology", "Network Theory"],
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Postdoctoral Researcher",
    level: "Faculty",
    bio: "Specializes in agent-based modeling and stochastic disease transmission models.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    research: ["Agent-Based Models"],
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "Ph.D. Candidate",
    level: "Faculty",
    bio: "Developing machine learning frameworks for real-time epidemic surveillance.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    research: ["Machine Learning", "Surveillance"],
  },
  {
    id: 4,
    name: "James Okafor",
    role: "Ph.D. Student",
    level: "Faculty",
    bio: "Studying zoonotic spillover dynamics at human-wildlife interfaces in sub-Saharan Africa.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    research: ["Zoonosis", "Africa", "Field Work"],
  },
  {
    id: 5,
    name: "Aishwarya Shevkar",
    role: "Software Developer & Researcher",
    level: "Faculty",
    bio: "Designing and developing the IdeaXpace collaborative research platform.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80",
    research: ["React", "Full-Stack"],
  },
  {
    id: 6,
    name: "Sofia Ramirez",
    role: "M.S. Student",
    level: "Faculty",
    bio: "Modeling how behavioral changes in social insects suppress disease spread.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    research: ["Social Insects", "Behavioral Ecology"],
  },
];

export const publications = [
  {
    id: 1,
    year: 2024,
    title: "Adaptive Network Rewiring and Disease Suppression in Heterogeneous Populations",
    authors: "Fefferman N., Chen M., Nair P.",
    journal: "PLOS Computational Biology",
    doi: "10.1371/journal.pcbi.1011943",
    type: "Journal Article",
  },
  {
    id: 2,
    year: 2024,
    title: "Forecasting Outbreak Emergence Using Hybrid Mechanistic-ML Models",
    authors: "Nair P., Fefferman N., Okafor J.",
    journal: "Nature Communications",
    doi: "10.1038/s41467-024-00123",
    type: "Journal Article",
  },
  {
    id: 3,
    year: 2023,
    title: "Behavioral Prophylaxis in Eusocial Insect Colonies",
    authors: "Fefferman N., Ramirez S.",
    journal: "Journal of Theoretical Biology",
    doi: "10.1016/j.jtbi.2023.111423",
    type: "Journal Article",
  },
  {
    id: 4,
    year: 2023,
    title: "Wildlife-Human Contact Rates and Spillover Risk: A Landscape Approach",
    authors: "Okafor J., Fefferman N.",
    journal: "Ecology Letters",
    doi: "10.1111/ele.14192",
    type: "Journal Article",
  },
  {
    id: 5,
    year: 2022,
    title: "Game-Theoretic Models of Disease Avoidance Behavior Under Uncertainty",
    authors: "Fefferman N., Chen M.",
    journal: "Mathematical Biosciences",
    doi: "10.1016/j.mbs.2022.108883",
    type: "Journal Article",
  },
  {
    id: 6,
    year: 2022,
    title: "Robustness of Collective Immunity in Social Insect Societies",
    authors: "Ramirez S., Fefferman N.",
    journal: "Proceedings of the Royal Society B",
    doi: "10.1098/rspb.2022.1234",
    type: "Journal Article",
  },
];

export const facilities = [
  {
    id: 1,
    name: "High-Performance Computing Cluster",
    description:
      "48-node cluster with 2,304 CPU cores and 128GB RAM per node, dedicated for large-scale agent-based simulations and stochastic modeling runs.",
    icon: "server",
    category: "Computing",
  },
  {
    id: 2,
    name: "Network Analysis Laboratory",
    description:
      "Software suite including NetworkX, igraph, and custom graph analysis tools for epidemic network modeling and visualization.",
    icon: "network",
    category: "Software",
  },
  {
    id: 3,
    name: "Machine Learning Pipeline",
    description:
      "GPU-accelerated deep learning environment (4× NVIDIA A100) for training epidemic forecasting models and processing large epidemiological datasets.",
    icon: "cpu",
    category: "Computing",
  },
  {
    id: 4,
    name: "Field Data Repository",
    description:
      "Curated database of wildlife contact surveys, outbreak records, and behavioral observation data spanning 15 countries and 20 years.",
    icon: "database",
    category: "Data",
  },
  {
    id: 5,
    name: "Visualization & Collaboration Suite",
    description:
      "4K display wall and VR environment for immersive exploration of network structures, epidemic landscapes, and multi-dimensional model outputs.",
    icon: "monitor",
    category: "Visualization",
  },
  {
    id: 6,
    name: "IdeaXpace Platform",
    description:
      "Custom-built collaborative web platform for interdisciplinary research ideation, brainstorming, and cross-lab collaboration — developed in-house.",
    icon: "globe",
    category: "Software",
  },
];

export const news = [
  {
    id: 1,
    date: "March 2025",
    title: "Lab receives DARPA Cooperative Agreement for AI Epidemic Forecasting",
    excerpt:
      "The Fefferman Lab has been awarded a DARPA cooperative agreement to develop next-generation AI-assisted epidemic forecasting tools in collaboration with Johns Hopkins and MIT.",
    tag: "Funding",
  },
  {
    id: 2,
    date: "February 2025",
    title: "Priya Nair wins Best Paper at EPIDEMICS Conference",
    excerpt:
      "Congratulations to Ph.D. candidate Priya Nair, whose paper on hybrid mechanistic-ML epidemic models won Best Paper at the 9th International Conference on Infectious Disease Dynamics.",
    tag: "Award",
  },
  {
    id: 3,
    date: "January 2025",
    title: "IdeaXpace platform launched for public beta testing",
    excerpt:
      "Our collaborative research platform IdeaXpace has entered public beta. Researchers across ASU are invited to test the platform and provide feedback.",
    tag: "Launch",
  },
  {
    id: 4,
    date: "December 2024",
    title: "Dr. Fefferman invited as keynote at SIAM Life Sciences Conference",
    excerpt:
      "Dr. Fefferman will deliver the opening keynote address at the 2025 SIAM Conference on Mathematics of Planet Earth, presenting on evolutionary disease dynamics.",
    tag: "Event",
  },
  {
    id: 5,
    date: "October 2024",
    title: "New publication in Nature Communications on outbreak forecasting",
    excerpt:
      "Our latest research on hybrid mechanistic-ML epidemic models has been published in Nature Communications, showcasing a new paradigm for real-time disease forecasting.",
    tag: "Publication",
  },
];

export const galleryItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80",
    caption: "Lab team at ASU Research Showcase 2024",
    category: "Team",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
    caption: "Field work: Wildlife sampling in Arizona",
    category: "Fieldwork",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    caption: "Network visualization of outbreak simulation",
    category: "Research",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    caption: "Machine learning model training session",
    category: "Research",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    caption: "IdeaXpace development team sprint",
    category: "Team",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&q=80",
    caption: "Wildlife-human interface study site, Kenya",
    category: "Fieldwork",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80",
    caption: "Graduate student research presentations",
    category: "Team",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    caption: "Postdoc symposium, ASU Tempe 2024",
    category: "Event",
  },
];
