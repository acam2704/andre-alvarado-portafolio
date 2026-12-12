const portfolioLinks = {
  name: "André Camilo Alvarado Mendoza",
  email: "andrecalvarado2704@gmail.com",
  phone: "+503 6191 8826",

  github: "https://github.com/acam2704",
  linkedin: "https://www.linkedin.com/in/andr%C3%A9-alvarado-441016446",

  ingenia: "https://github.com/acam2704/Projects",
  maze: "https://github.com/acam2704/Maze-Python",
  fedeUsefulData: "https://github.com/acam2704/FEDE-USEFUL-DATA",

  // AI Challenge
  neuralNetworks:
    "https://drive.google.com/file/d/1LMVTzuEDNsnz688WXg4BAfyxIBWomEum/view?usp=sharing",

  cnnVision:
    "https://drive.google.com/file/d/1j_fUe1IxyMus6Pyl-YtaAFNG__KohfKZ/view?usp=sharing",

  aiEthics:
    "https://drive.google.com/file/d/1rr318EotQVhPBegb8QnzdpfwTmMpK0G3/view?usp=sharing",

  // Hotspots Comerciales
  kmeansClustering:
    "https://drive.google.com/file/d/1ZX9SDOPdcOKEkG23S_eJOHCNGBWCx1_6/view?usp=sharing",

  knn:
    "https://colab.research.google.com/drive/1FPEhIQQqnQUx7e78OsRlIms-c8ty7OLZ?usp=sharing",

  // Regression
  logisticRegression:
    "https://colab.research.google.com/drive/1a-yxGpBeZ5q9rv3TZ_9GzYBjg_wZ6VR8?usp=sharing",

  wineRegression:
    "https://drive.google.com/file/d/1uWKY7SDPFaBlbUqBAbWFZzOUv5QEqjPm/view?usp=sharing",

  randomForest:
    "https://colab.research.google.com/drive/1tneZiQYjK262ssoCbhGrCdkuYFXNQvpw?usp=sharing",


  hotspotsAnalysis:
    "https://colab.research.google.com/drive/1jjX8Z8jUIOV_UkAKSEcBFzHIGYQDWGeB?usp=sharing",

  hotspotsDataCleaning:
    "https://colab.research.google.com/drive/1eziCQpo0E9mO4HELJtjuo-gB1xd8lq7L?usp=sharing",

  // Certificates
  excelExpert:
    "https://www.credly.com/badges/f6df5983-92c2-450c-8aca-299f9326a42b/public_url",

  excelAssociate:
    "https://www.credly.com/badges/125e2056-6c7e-42e6-a82a-72b857d67107/public_url",

  kodigoCertificate: "/certificates/kodigo diploma.pdf",
  telusCertificate: "/certificates/telus conversation.pdf",

  // Attendance System
  attendanceExcel: "/projects/attendance/project.xlsm",
  attendancePreview: "/projects/attendance/preview.png",
};
export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string[];
  year: string;
  status: string;
  description: string;
  problem: string;
  goal: string;
  approach: string[];
  tools: string[];
  outcome: string;
  learning: string;
  accent: string;
  links: {
    label: string;
    url: string;
  }[];
  evidence: {
    title: string;
    description: string;
    type: "image" | "document" | "notebook";
    url: string;
  }[];
};
export const projects: Project[] = [
  {
    slug: "hotspots",
    number: "01",
    title: "Commercial Hotspots",
    subtitle: "Territorial access to financial services",
    category: ["Data Analysis", "Machine Learning", "Geospatial"],
    year: "2026",
    status: "Research project",
    description:
      "Territorial exploration of the distribution of automated teller machines and their relationship with demographic and socioeconomic variables in El Salvador.",
    problem:
      "The distribution of financial services is not uniform. Understanding how ATM availability relates to population, rurality and other territorial characteristics helps explore possible access gaps.",
    goal:
      "Integrate territorial, demographic and ATM data to analyze patterns and explore district groupings.",
    approach: [
      "Integration and cleaning of territorial and tabular sources",
      "Construction of variables and proportions by district",
      "Data exploration and visualization",
      "Variable transformations and scaling",
      "Clustering application and evaluation",
      "Interpretation of results by territory",
    ],
    tools: [
      "Python",
      "Pandas",
      "GeoPandas",
      "Scikit-learn",
      "Jupyter",
      "Matplotlib",
      "K-Means",
      "KNN",
      "PCA",
    ],
    outcome:
      "A territorial analysis workflow and exploratory models were built to compare patterns across financial institutions.",
    learning:
      "I learned that data quality, variable design and interpretation matter just as much as applying an algorithm. Results require territorial context and should not automatically be interpreted as causality.",
    accent: "mint",
    links: [
        {
            label: "Territorial analysis and models (Colab)",
            url: portfolioLinks.hotspotsAnalysis,
        },
        {
            label: "Data cleaning and processing (Colab)",
            url: portfolioLinks.hotspotsDataCleaning,
        },
        {
            label: "KNN implementation (Colab)",
            url: portfolioLinks.knn,
        },
        {
            label: "Clustering with K-Means",
            url: portfolioLinks.kmeansClustering,
        },
        {
            label: "Dataset repository",
            url: portfolioLinks.fedeUsefulData,
        },
    ],
    evidence: [
      {
        title: "Banco Agrícola ATM Distribution",
        description: "Geographic distribution of Banco Agrícola ATMs in El Salvador.",
        type: "image",
        url: "/projects/hotposts/ATM_BancoAgrícola_SV.png",
      },
      {
        title: "FEDECRÉDITO ATM Distribution",
        description: "Geographic distribution of FEDECRÉDITO ATMs.",
        type: "image",
        url: "/projects/hotposts/atm_fedecredito_sv.png",
      },
      {
        title: "Final Clustering Results",
        description: "Geographic clusters identified through the analysis.",
        type: "image",
        url: "/projects/hotposts/final-clusters.png",
      },
      {
        title: "Population Analysis",
        description: "Exploratory analysis of population characteristics.",
        type: "image",
        url: "/projects/hotposts/population-analysis.png",
      },
      {
        title: "Variable Correlation",
        description: "Relationships between the variables used in the analysis.",
        type: "image",
        url: "/projects/hotposts/variable-corelation.png",
      },
    ],
  },

  {
    slug: "ai-challenge",
    number: "02",
    title: "AI Challenge",
    subtitle: "Clustering and classification with K-Means & KNN",
    category: ["Machine Learning", "Data Analysis"],
    year: "2026",
    status: "Course challenge",
    description:
      "Experimentation with machine learning techniques to explore groupings and evaluate models based on analyzed variables.",
    problem:
      "Finding structure in multidimensional data requires exploring relationships, preparing variables and critically comparing methodologies.",
    goal:
      "Apply K-Means and KNN, study the influence of variables and compare configurations using metrics and visualizations.",
    approach: [
      "Exploration and preparation of the dataset",
      "Variable transformation and scaling",
      "Principal component analysis (PCA)",
      "Testing different values of K",
      "Evaluation of groupings and models",
      "Visualization and interpretation",
    ],
    tools: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "K-Means",
      "KNN",
      "PCA",
      "Matplotlib",
      "Seaborn",
    ],
    outcome:
      "Different configurations were compared and metrics and results were analyzed.",
    learning:
      "I understood that a single metric does not tell the whole story: it is necessary to consider the goal, the scale of the data, the behavior of the groups and the limitations of the model.",
    accent: "sage",
    links: [
        {
            label: "Neural networks",
            url: portfolioLinks.neuralNetworks,
        },
        {
            label: "Computer vision with CNN",
            url: portfolioLinks.cnnVision,
        },
        {
            label: "Ethical artificial intelligence",
            url: portfolioLinks.aiEthics,
        },
    ],
    evidence: [
      {
        title: "Neuronal Activation Analysis",
        description: "Analysis of activation functions in neural networks.",
        type: "image",
        url: "/projects/ai-challenge/neuronal-activation-analysis.png",
      },
      {
        title: "Training and Validation Analysis",
        description: "Comparison of training and validation performance.",
        type: "image",
        url: "/projects/ai-challenge/validation&train-analysis.png",
      },
      {
        title: "CNN Vision Models",
        description: "Analysis of convolutional neural network models.",
        type: "image",
        url: "/projects/ai-challenge/vision-cnn-models-analysis.png",
      },
    ],
  },

  {
    slug: "regression",
    number: "03",
    title: "Linear Regression",
    subtitle: "Modeling relationships and estimating trends",
    category: ["Machine Learning", "Python"],
    year: "2026",
    status: "Learning exercise",
    description:
      "Implementation and analysis of a linear regression model to study relationships between variables and understand predictions.",
    problem:
      "Observing data and describing trends is not always enough; a model makes it possible to quantify relationships and evaluate predictions.",
    goal:
      "Build and analyze a linear regression model, visualize the relationship and review its performance.",
    approach: [
      "Data review and preparation",
      "Variable selection",
      "Model training",
      "Visualization of the regression line",
      "Evaluation and interpretation of results",
    ],
    tools: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
      "Jupyter Notebook",
    ],
    outcome:
      "Learning activity on linear fitting and evaluation.",
    learning:
      "I practiced interpreting relationships between variables, observing errors and understanding that a simple model can be useful, but its assumptions and limits must be reviewed.",
    accent: "olive",
    links: [
        {
            label: "Logistic regression and decision tree (Colab)",
            url: "https://colab.research.google.com/drive/1a-yxGpBeZ5q9rv3TZ_9GzYBjg_wZ6VR8?usp=sharing",
        },
        {
            label: "Fine-tuning - Wine Regression",
            url: "https://drive.google.com/file/d/1uWKY7SDPFaBlbUqBAbWFZzOUv5QEqjPm/view?usp=sharing",
        },
        {
            label: "Random Forest (Colab)",
            url: "https://colab.research.google.com/drive/1tneZiQYjK262ssoCbhGrCdkuYFXNQvpw?usp=sharing",
        },
    ],
    evidence: [
      {
        title: "Logistic Regression Results",
        description: "Results obtained from the logistic regression model.",
        type: "image",
        url: "/projects/regression/logical-regression-results-plot.png",
      },
      {
        title: "Decision Tree Analysis",
        description: "Visualization of the decision tree model.",
        type: "image",
        url: "/projects/regression/forest-decision-plot.png",
      },
      {
        title: "Random Forest — First Model",
        description: "Visualization of the first random forest experiment.",
        type: "image",
        url: "/projects/regression/first-random-forest-plot.png",
      },
      {
        title: "Random Forest — Second Model",
        description: "Visualization of the second random forest experiment.",
        type: "image",
        url: "/projects/regression/second-random-forest-plot.png",
      },
      {
        title: "Model Comparison",
        description: "Comparison of the evaluated models.",
        type: "image",
        url: "/projects/regression/models-comparison.png",
      },
    ],
  },

  {
    slug: "maze",
    number: "04",
    title: "Maze Solver",
    subtitle: "Algorithms, decisions and path finding",
    category: ["Algorithms", "Python"],
    year: "2026",
    status: "Algorithm exercise",
    description:
      "Solving a maze through algorithmic logic, path exploration and decisions about possible moves.",
    problem:
      "Finding an exit in a limited space involves representing the problem, identifying states and deciding which paths to explore.",
    goal:
      "Apply algorithmic structures and decision logic to find a route and show evidence of the process.",
    approach: [
      "Representation of the maze",
      "Definition of states and valid moves",
      "Path exploration with BFS and DFS",
      "Handling of blocked conditions",
      "Visualization of the route and result",
    ],
    tools: [
      "Python",
      "Algorithms",
      "Recursion",
      "Decision logic",
    ],
    outcome:
      "The solver explores the defined options and finds the exit route using BFS or DFS, depending on the selected method.",
    learning:
      "I strengthened logic, problem decomposition, recursion and step-by-step tracking of a solution.",
    accent: "forest",
    links: [
        {
            label: "View repository on GitHub",
            url: "https://github.com/acam2704/Maze-Python",
        },
    ],
    evidence: [
      {
        title: "Application Menu",
        description: "Main menu of the Maze Solver application.",
        type: "image",
        url: "/projects/maze%20python/images/maze-menu.png",
      },
      {
        title: "Solving Options",
        description: "Options to choose a solving method and maze difficulty.",
        type: "image",
        url: "/projects/maze%20python/images/maze-options.png",
      },
      {
        title: "Breadth-First Search",
        description: "Maze solved with breadth-first search (BFS).",
        type: "image",
        url: "/projects/maze%20python/images/maze-bfs-sample.png",
      },
      {
        title: "Depth-First Search",
        description: "Maze solved with depth-first search (DFS).",
        type: "image",
        url: "/projects/maze%20python/images/maze-dfs-sample.png",
      },
      {
        title: "BFS vs DFS",
        description: "Comparison of the routes found by BFS and DFS on the same maze.",
        type: "image",
        url: "/projects/maze%20python/images/maze-bfs&dfs-sample.png",
      },
      {
        title: "Hard Maze Sample",
        description: "A hard-difficulty maze generated by the application.",
        type: "image",
        url: "/projects/maze%20python/images/maze-sample-hard1.png",
      },
    ],
  },

  {
    slug: "attendance",
    number: "05",
    title: "Attendance Management",
    subtitle: "A tool to organize and understand records",
    category: ["Software Development", "Database Design"],
    year: "2025–2026",
    status: "Ongoing / prototype",
    description:
      "Conceptualization and development of a tool to record attendance, organize data and facilitate tracking by students and staff.",
    problem:
      "Recording, querying and summarizing attendance manually can consume time and make it difficult to detect patterns or follow up in a timely manner.",
    goal:
      "Design a recording and querying flow with roles, structured data and summaries that facilitate management.",
    approach: [
      "Identification of roles and needs",
      "Design of entities and relationships",
      "Organization of records and statuses",
      "Design of recording and querying flows",
      "Exploration of automation and notifications",
    ],
    tools: [
      "Excel VBA",
      "SQL",
      "MySQL",
      "PHP",
      "JavaScript",
      "Web development",
    ],
    outcome:
      "Personal/academic project in evolution.",
    learning:
      "I learned to think about users, data structure, consistency, automation and how a system can reduce repetitive tasks.",
    accent: "mint",
    links: [
      {
        label: "Download Attendance System (.xlsm)",
        url: "/projects/attendance/project.xlsm",
      },
    ],
    evidence: [
      {
        title: "Attendance System Preview",
        description: "Preview of the Excel-based attendance management system.",
        type: "image",
        url: "/projects/attendance/preview.png",
      },
    ],
  },

  {
    slug: "garden",
    number: "06",
    title: "Smart Garden Cover",
    subtitle: "Automation to protect a garden",
    category: ["Electronics", "Engineering"],
    year: "Academic project",
    status: "Prototype",
    description:
      "Prototype of an automated cover to protect a garden using sensors and a control system based on environmental conditions.",
    problem:
      "Weather conditions can affect a garden and a manual cover requires constant intervention.",
    goal:
      "Explore an automated solution that responds to environmental conditions to protect the space.",
    approach: [
      "Identification of the scenario",
      "Control logic design",
      "Integration of sensors and actuators",
      "Prototyping and testing",
    ],
    tools: [
      "Arduino",
      "Electronics",
      "Sensors",
      "Prototyping",
    ],
    outcome:
      "Prototype idea for an academic exhibition.",
    learning:
      "I connected programming with a physical application and better understood the role of sensors, decisions and automation.",
    accent: "sage",
    links: [
        {
            label: "View repository on GitHub",
            url: "https://github.com/acam2704/Maze-Python",
        },
    ],
    evidence: [],
  },

  {
    slug: "expo-tech",
    number: "07",
    title: "Expo Tech — Job Connection",
    subtitle: "Technology for reliable job opportunities",
    category: ["Web Development", "Social Impact"],
    year: "Academic project",
    status: "Concept / project",
    description:
      "Proposed platform to connect people with informal construction and repair job opportunities, incorporating ideas to reduce scam risks.",
    problem:
      "Finding reliable people for construction or repair work can be difficult, and scattered information increases uncertainty.",
    goal:
      "Design a simple experience to publish, find and evaluate opportunities and services.",
    approach: [
      "Identification of users and needs",
      "Search and publishing flow proposal",
      "Interface design",
      "Consideration of trust signals and scam prevention",
    ],
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "UI design",
    ],
    outcome:
      "Proposal developed for an academic activity.",
    learning:
      "I practiced thinking from users' needs, interface clarity and the impact of a digital solution.",
    accent: "olive",
    links: [
        {
            label: "View repository on GitHub",
            url: "https://github.com/acam2704/Projects",
        },
    ],
    evidence: [],
  },
  {
    slug: "power-bi-dashboard",
    number: "08",
    title: "Power BI Dashboard",
    subtitle: "Interactive data visualization and business intelligence",
    category: ["Data Analysis", "Business Intelligence", "Data Visualization"],
    year: "2026",
    status: "Completed",

    description:
      "An interactive dashboard developed with Power BI to transform data into meaningful visual insights.",

    problem:
      "Understanding complex datasets can be challenging without clear and accessible visual representations.",

    goal:
      "Develop an interactive dashboard that organizes information, highlights relevant patterns and supports data exploration.",

    approach: [
      "Explored and prepared the source data",
      "Designed the data model",
      "Created measures and calculated fields",
      "Developed interactive visualizations",
      "Organized the dashboard to improve data interpretation",
    ],

    tools: [
      "Power BI",
      "Power Query",
      "DAX",
      "Data Visualization",
    ],

    outcome:
      "Developed an interactive Power BI dashboard for exploring and interpreting data.",

    learning:
      "Strengthened my skills in data modeling, visualization and communicating insights through interactive dashboards.",

    accent: "mint",

    links: [
      {
        label: "Download Power BI Dashboard (.pbix)",
        url: "/projects/powerBI/project.pbix",
      },
    ],

    evidence: [
      {
        title: "Power BI Dashboard Preview",
        description: "Preview of the interactive Power BI dashboard.",
        type: "image",
        url: "/projects/powerBI/preview.png",
      },
    ],
  }
];
