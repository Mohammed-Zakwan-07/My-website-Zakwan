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
    name: "Cancer Classification",
    kicker: "Supervised classification",
    description:
      "Four classifiers — logistic regression, XGBoost, a pruned decision tree, and KNN — benchmarked on the Wisconsin Breast Cancer dataset.",
    detail:
      "Every model was scored on the same 20% holdout. The decision tree was capped at depth 5 with a minimum of 10 samples per split to keep it from memorising the training set, and the four results were ranked side by side.",
    tech: ["Python", "Scikit-learn", "XGBoost", "Matplotlib"],
    code: "https://github.com/Mohammed-Zakwan-07/AI-ML-programs/blob/main/Cancer-classification.py",
    layout: "lead",
  },
  {
    name: "Computer Price Prediction",
    kicker: "Regression modelling",
    description:
      "Predicts computer prices from hardware specifications, comparing a linear baseline against a configured XGBoost regressor.",
    detail:
      "Boolean hardware flags were encoded by hand, then residuals and coefficients were inspected to see where the linear model broke down. XGBoost was configured with 300 estimators, depth 4, and a 0.05 learning rate.",
    tech: ["Python", "Pandas", "Scikit-learn", "XGBoost"],
    code: "https://github.com/Mohammed-Zakwan-07/AI-ML-programs/blob/main/computer_price_prediction.py",
    layout: "compact",
  },
  {
    name: "Telecom Churn Prediction",
    kicker: "Churn classification",
    description:
      "Flags customers likely to churn from call-usage, plan, and state-level data using an XGBoost classifier.",
    detail:
      "Plan flags were binary-encoded and states one-hot encoded before training. Because churn is the minority class, the confusion matrix and per-class precision and recall were read alongside accuracy.",
    tech: ["Python", "Pandas", "XGBoost", "Seaborn"],
    code: "https://github.com/Mohammed-Zakwan-07/AI-ML-programs/blob/main/telecom_churn_prediction.py",
    layout: "compact",
  },
  {
    name: "Titanic Survival Prediction",
    kicker: "Model comparison",
    description:
      "Two takes on Titanic survival — a depth-limited decision tree and a regularised XGBoost model — with missing ages and ports imputed first.",
    detail:
      "XGBoost used 300 estimators, depth 4, subsampling, and L1/L2 penalties; the decision tree's splits were plotted to check what it had learned. Both were scored on the same holdout, then used to classify a sample passenger.",
    tech: ["Python", "Scikit-learn", "XGBoost", "Seaborn"],
    code: "https://github.com/Mohammed-Zakwan-07/AI-ML-programs/blob/main/titanic_survival_prediction_XGboost.py",
    layout: "compact",
  },
];

export const PRACTICE = {
  name: "LeetCode Log",
  description:
    "Solved problems organised by pattern — sliding window, two pointers, dynamic programming — rather than by difficulty.",
  code: "https://github.com/Mohammed-Zakwan-07/My-LeetCode",
};

export const SKILLS = [
  {
    category: "Languages",
    items: ["Python", "SQL", "Java", "C / C++"],
  },
  {
    category: "Data & ML",
    items: ["Pandas", "NumPy", "Scikit-learn", "XGBoost", "Matplotlib", "Seaborn"],
  },
  {
    category: "Methods",
    items: ["Classification", "Regression", "Feature engineering", "Model evaluation"],
  },
  {
    category: "Tools",
    items: ["Jupyter", "Git", "Power BI", "MySQL"],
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
    title: "Went deep into machine learning",
    note: "Completed a Machine Learning course and worked through classification and regression end to end — breast cancer, computer pricing, telecom churn, and Titanic survival.",
  },
  {
    year: "2026",
    title: "Focused on evaluation",
    note: "Tuning XGBoost, comparing models on shared holdouts, and learning to read precision, recall, and residuals properly.",
  },
  {
    year: "Now",
    title: "Open to ML / AI internships",
    note: "Building ML projects end to end and looking for a team to learn from.",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Applications",
  school: "St. Joseph's University, Bengaluru",
  period: "2024 – 2027",
  cgpa: "8.39",
  cgpaOutOf: "10",
  coursework: "Data structures, algorithms, databases, machine learning, operating systems, networks, cloud computing.",
};

export const CERTIFICATIONS = [
  {
    title: "Machine Learning Course",
    issuer: "St. Joseph's University, Bengaluru",
    note: "Hands-on training in data cleaning, preprocessing, feature engineering, and building regression and classification models with Python and Scikit-learn.",
  },
];

export const CONTACT = {
  email: "zakwanmd16@gmail.com",
  github: "https://github.com/Mohammed-Zakwan-07",
  linkedin: "https://www.linkedin.com/in/mohammed-zakwan-c67",
};
