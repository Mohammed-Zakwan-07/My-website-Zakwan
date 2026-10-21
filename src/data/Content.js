// All editable content lives here — swap copy, links, and figures
// without touching any component markup.

export const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
];

export const PROJECTS = [
  {
    name: "RentIt",
    kicker: "Full-stack application",
    description:
      "End-to-end vehicle rental platform — authentication, live booking flow, admin dashboard. React frontend talks to a Node/Express API backed by a relational MySQL schema for bookings, vehicles, and users.",
    detail:
      "Designed the booking state machine to handle concurrent reservations without double-booking — a race condition problem solved with row-level locking in MySQL transactions.",
    tech: ["React", "Node.js", "Express", "MySQL"],
    code: "https://github.com/Mohammed-Zakwan-07/Rentit",
    layout: "featured",
  },
  {
    name: "Cancer Classification",
    kicker: "Supervised ML",
    description:
      "Compares Logistic Regression, Decision Tree, KNN, and XGBoost on the Wisconsin Breast Cancer dataset. Feature selection, cross-validation, and hyperparameter tuning across four model families — XGBoost won on F1.",
    detail:
      "Explored the bias-variance tradeoff by contrasting Decision Tree overfitting against regularised XGBoost, using stratified k-fold to ensure balanced class representation in every split.",
    tech: ["Python", "Scikit-learn", "XGBoost"],
    code: "https://github.com/Mohammed-Zakwan-07/AI-ML-programs/blob/main/Cancer-classification.py",
    layout: "wide",
  },
  {
    name: "Computer Price Prediction",
    kicker: "Regression modelling",
    description:
      "Predicts computer prices from hardware specs. Explored multicollinearity, applied polynomial and regularised regression to improve generalisation.",
    detail:
      "Diagnosed multicollinearity with VIF and addressed it through Ridge regularisation, reducing prediction error on held-out data.",
    tech: ["Python", "Pandas", "Regression"],
    code: "https://github.com/Mohammed-Zakwan-07/AI-ML-programs",
    layout: "compact",
  },
  {
    name: "LeetCode Log",
    kicker: "Problem-solving practice",
    description:
      "Every solved problem, tracked — organised by pattern (sliding window, two pointer, dynamic programming) rather than difficulty, to build transferable intuition.",
    detail:
      "Pattern-first organisation rather than difficulty-first — grouping problems by technique makes it easier to recognise the same structure in new problems.",
    tech: ["DSA", "Problem Solving"],
    code: "https://github.com/Mohammed-Zakwan-07/My-LeetCode",
    layout: "compact",
  },
];

export const SKILLS = [
  {
    category: "Languages",
    items: ["Python", "Java", "C / C++", "JavaScript", "SQL"],
  },
  {
    category: "Data & ML",
    items: ["Pandas", "NumPy", "Scikit-learn", "XGBoost", "Matplotlib", "Power BI"],
  },
  {
    category: "Web",
    items: ["React", "Node.js", "Express", "Tailwind CSS"],
  },
  {
    category: "Databases",
    items: ["MySQL"],
  },
  {
    category: "Tools",
    items: ["Git", "Figma", "DSA"],
  },
];

export const TIMELINE = [
  {
    year: "2024",
    title: "Started the BCA at St. Joseph's University",
    note: "Bengaluru — first real contact with code, and it stuck.",
  },
  {
    year: "2025",
    title: "Went deeper into ML and DSA",
    note: "Completed a Machine Learning course, shipped Cancer Classification and Computer Price Prediction, started the LeetCode log.",
  },
  {
    year: "2026",
    title: "Went full-stack",
    note: "Built RentIt end-to-end — React frontend, Node/Express API, MySQL database.",
  },
  {
    year: "Now",
    title: "Sharpening both tracks",
    note: "CGPA 8.39/10, building across ML and frontend, open to internships.",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "St. Joseph's University, Bengaluru",
  period: "2024 – 2027",
  grade: { label: "Latest (Sem 4)", score: "8.23 / 10" },
  cgpa: "8.39",
  cgpaOutOf: "10",
  semesters: [
    { label: "Sem 1", score: "8.08" },
    { label: "Sem 2", score: "8.73" },
    { label: "Sem 3", score: "8.53" },
    { label: "Sem 4", score: "8.23" },
  ],
  coursework: [
    "Data Structures",
    "Algorithms",
    "Database Management",
    "Blockchain",
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Probability & Statistics",
    "Operating Systems",
    "Computer Networks",
    "Cloud Computing (AWS)",
    "UI/UX",
  ],
};

export const CERTIFICATIONS = [
  {
    title: "Machine Learning Course",
    issuer: "St. Joseph's University, Bengaluru",
    note: "Hands-on training in data cleaning, preprocessing, feature engineering, and building regression/classification models with Python and Scikit-learn.",
  },
];

export const CONTACT = {
  email: "zakwanmd16@gmail.com",
  phone: "+91 91089 58963",
  github: "https://github.com/Mohammed-Zakwan-07",
  linkedin: "https://www.linkedin.com/in/mohammed-zakwan-c67",
};
