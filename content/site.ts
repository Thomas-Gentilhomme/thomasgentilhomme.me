// Tous les textes du site, dans les deux langues.
// Pas de "use client" ici : c'est de la donnée pure, utilisable partout.

export type Lang = "fr" | "en";

export type Entry = {
  title: string;
  subtitle?: string;
  period?: string;
  href?: string;
  details?: string[];
  more?: boolean;
};

export type Copy = {
  nav: { about: string; education: string; experience: string; projects: string };
  description: { short: string; long: string };
  /** Portrait cliquable ↔ coureur sur les crêtes (StageProvider). */
  stage: { run: string; back: string };
  education: Entry[];
  experience: Entry[];
  projects: Entry[];
};

export const profile = {
  email: "t.gentilhomme@outlook.com",
  location: "Paris, France",
  linkedin: "https://www.linkedin.com/in/tgentilhomme/",
  github: "https://github.com/Thomas-Gentilhomme",
} as const;

const repo = (name: string) => `${profile.github}/${name}`;

export const content: Record<Lang, Copy> = {
  fr: {
    nav: {
      about: "À propos",
      education: "Formation",
      experience: "Expérience",
      projects: "Projets",
    },
    stage: {
      run: "Faire courir Thomas sur les crêtes",
      back: "Revenir au portrait",
    },
    description : {
      short: [
        "Ingénieur spécialisé en IA et Data Science, je travaille actuellement chez [Ekimetrics](https://www.ekimetrics.com/).",
        "Je code par plaisir, tout en essayant de développer des projets sportifs et cullinaires..",
      ].join("\n\n"),
      long: [
        "Je suis un Ingénieur IA et Data Scientist avec plus de 4 ans d'expérience, travaillant actuellement chez [Ekimetrics](https://www.ekimetrics.com/).",
        "J'ai travaillé sur divers projets, notamment des systèmes basés sur des LLM, de la modélisation statistique bayésienne ainsi que du développement et du déploiement Python.",
        "Ma formation comprend des diplômes de Télécom Paris, HEC Paris, l'École Polytechnique et EURECOM.",
      ].join("\n\n"),
    },
    education: [
      {
        title: "École Polytechnique",
        subtitle: "Master PIC (Projet, Innovation, Conception)",
        period: "2021 - 2022",
        details: [
          "Double diplôme HEC / École Polytechnique : stratégie de l'innovation, marketing de l'innovation, management de la conception, gestion de projet, industries créatives, data science pour le business.",
          "Mémoire de recherche : « Welcome into the Metaverse… Driving exploration into the unknown at Ubisoft ».",
        ],
      },
      {
        title: "HEC Paris",
        subtitle: "Master in Management, Grande École",
        period: "2019 - 2022",
        details: [
          "M1 (2019/2020) : finance d'entreprise, économie financière, marchés financiers, marketing, comptabilité, droit des contrats et des sociétés, affaires européennes, leadership, stratégie, supply chain management.",
          "Vie associative : KIP (le média des étudiants d'HEC), Tr'HEC (club de randonnée), HEC Rocks (club d'escalade).",
        ],
      },
      {
        title: "Télécom Paris",
        subtitle: "Diplôme d'ingénieur en Intelligence Artificielle",
        period: "2017 - 2021",
        details: [
          "L3 : informatique générale, mathématiques appliquées, physique, électronique, réseaux, communications numériques, économie et sciences sociales.",
          "M1 (2018/2019) : majeure Data Science à EURECOM.",
          "M2 (2020/2021), majeure Intelligence Artificielle : Deep Learning, IA symbolique, traitement du langage naturel, probabilités pour le machine learning, apprentissage par renforcement, machine learning à grande échelle, éthique, métaheuristiques, vision par ordinateur.",
          "Projets : application Android de reconnaissance de déchets pour encourager le recyclage (PACT, 1ʳᵉ année) ; suivi multi-cibles multi-caméras chez Talan (3ᵉ année).",
          "Vie associative : secrétaire général du forum de recrutement annuel, chef de projet et community manager de la Junior-Entreprise, community manager du festival de films Comète.",
        ],
      },
      {
        title: "EURECOM",
        subtitle: "Master Data Science",
        period: "2018 - 2019",
        details: [
          "Cours en anglais : machine learning, inférence statistique avancée, Deep Learning, algorithmique du machine learning, management.",
          "Membre du bureau des étudiants : organisation de soirées et d'un voyage de 5 jours pour 70 personnes à Budapest et Vienne.",
        ],
      },
      {
        title: "Lycée Saint-Louis",
        subtitle: "Classes préparatoires PCSI - PSI*",
        period: "2015 - 2017",
        more: true,
        details: [
          "Deux années de mathématiques et de physique approfondies, préparant aux concours des grandes écoles scientifiques ; admis à Télécom ParisTech.",
          "TIPE : modélisation et résolution d'équations physiques en Python.",
          "Délégué de classe.",
        ],
      },
      {
        title: "Lycée Jean Monnet, Crépy-en-Valois",
        subtitle: "Baccalauréat, mathématiques et physique",
        period: "2012 - 2015",
        more: true,
        details: [
          "Certificat Cambridge English (B1).",
          "Membre du comité sport (2014/2015).",
          "Premier prix du concours de prise de parole en public du Rotary Club de Chantilly (2015).",
        ],
      },
    ],
    experience: [
      {
        title: "Ekimetrics",
        subtitle: "Senior AI & ML Engineer",
        period: "Nov. 2023 - aujourd'hui",
        details: [
          "Parcours : Junior Data Scientist & Consultant (nov. 2023), Data Scientist & Consultant (oct. 2024), puis Senior AI & ML Engineer (juil. 2025).",
          "Ingénieur IA dans l'équipe interne Solutions : développement logiciel sur les packages propriétaires d'IA et d'analytics d'Ekimetrics.",
          "Développement d'une solution SaaS d'optimisation marketing, avec programmation probabiliste du backend de modèles bayésiens hiérarchiques.",
          "Analyse de prix et d'effets locaux pour une marque agroalimentaire internationale.",
          "Collaboration avec l'équipe de R&D GenAI & NLP.",
          "Développement logiciel sur les outils propriétaires de Marketing Mix Modeling.",
          "Équipe data science d'un leader industriel mondial (chiffre d'affaires supérieur à 25 Md€) : solutions de maintenance prédictive basées sur l'IA.",
          "Analyses pour un acteur majeur de l'énergie (chiffre d'affaires supérieur à 200 Md$) afin d'optimiser sa stratégie d'enchères lors d'un appel d'offres d'énergies renouvelables.",
        ],
      },
      {
        title: "Veltys",
        subtitle: "Analyst, Data & Strategy",
        period: "Avr. - Oct. 2023",
      },
      {
        title: "Ubisoft",
        subtitle: "Strategic Innovation Lab Assistant (alternance)",
        period: "Sept. 2021 - Sept. 2022",
        details: [
          "Assistance du directeur du Lab dans le développement et le pilotage de projets liés au métavers et à la blockchain.",
          "Recherche bibliographique et veille technologique ; rédaction de notes de concept et de présentations.",
          "Présentations et formations régulières auprès de la direction et des communautés internes blockchain / métavers d'Ubisoft.",
        ],
      },
      {
        title: "Ekimetrics",
        subtitle: "Data Science & Strategy Intern Consultant (stage)",
        period: "Mars - Août 2021",
        details: [
          "Trois missions pour une grande entreprise du luxe : analyses pour renforcer sa stratégie de revenus grâce au Marketing Mix Modeling (MMM).",
          "Travaux de R&D sur le Deep Reinforcement Learning appliqué à l'optimisation combinatoire (cas pratique : optimisation de la supply chain).",
        ],
      },
      {
        title: "Talan",
        subtitle: "Projet IA en vision par ordinateur",
        period: "Oct. 2020 - Fév. 2021",
        more: true,
        details: [
          "Projet de 3ᵉ année de Télécom Paris réalisé chez Talan : « Multi Target Multi Camera Tracking » (suivi multi-cibles multi-caméras).",
        ],
      },
      {
        title: "HEC Data Minds",
        subtitle: "Python Tutor",
        period: "Janv. - Avr. 2020",
        more: true,
        details: [
          "Cours hebdomadaire de 2 heures d'introduction à la programmation Python pour 20 étudiants d'HEC.",
        ],
      },
      {
        title: "Telecom Etude",
        subtitle: "Chef de projet, en charge de la communication du pôle de Sophia Antipolis",
        period: "Mai 2018 - Mai 2019",
        more: true,
        details: [
          "Telecom Etude est la Junior-Entreprise de Télécom ParisTech : interface entre des entreprises et des étudiants-entrepreneurs pour réaliser des missions.",
          "Community management (Facebook, Twitter, LinkedIn) et production de plaquettes et de supports visuels.",
        ],
      },
      {
        title: "Forum des Télécommunications",
        subtitle: "Secrétaire général",
        period: "Oct. 2017 - Oct. 2018",
        more: true,
        details: [
          "Forum de recrutement de Télécom Paris réunissant des étudiants et plus de 120 entreprises du numérique.",
          "Direction d'une équipe de 38 personnes : supervision des pôles, animation des réunions, gestion des tâches administratives, associatives et juridiques.",
          "Organisation de conférences et d'une table ronde ; rédaction et négociation de conventions de partenariat.",
        ],
      },
      {
        title: "Sopra Steria",
        subtitle: "Stage d'été",
        period: "Juil. - Août 2018",
        more: true,
        details: [
          "Stage de 1ʳᵉ année de Télécom ParisTech, programme « Live my Life » : assistance d'un membre du Comex, avec les services RH, Communication et Relations écoles.",
          "Sujets techniques transverses : assistance aux développeurs dans leurs travaux de maintenance (scripts Python et Bash sur machines virtuelles).",
        ],
      },
    ],
    projects: [
      {
        title: "Multi-Target Multi-Camera Tracking",
        subtitle: "Projet de master en vision par ordinateur",
        href: repo("AI-Project"),
      },
      {
        title: "Kaggle : House Pricing",
        subtitle: "Jupyter Notebook",
        href: repo("Kaggle-Challenge--House-Pricing"),
      },
      {
        title: "Anomaly Detection",
        subtitle: "Jupyter Notebook",
        href: repo("Anomaly-Detection"),
      },
      {
        title: "Kaggle : Plankton Images Classification",
        subtitle: "Jupyter Notebook",
        href: repo("Kaggle-Challenge--Plankton-Images-Classification"),
      },
      {
        title: "thomasgentilhomme.me",
        subtitle: "Ce site",
        href: repo("thomasgentilhomme.me"),
      },
      {
        title: "PACT : reconnaissance de déchets",
        subtitle: "Projet de 1ʳᵉ année, Télécom Paris",
        more: true,
        details: [
          "Application Android qui reconnaît les déchets afin d'encourager le recyclage.",
        ],
      },
    ],
  },
  en: {
    nav: {
      about: "About",
      education: "Education",
      experience: "Experience",
      projects: "Projects",
    },
    stage: {
      run: "Send Thomas running along the ridges",
      back: "Back to the portrait",
    },
    description: {
      short: [
        "I am an AI Engineer and Data Scientist with 4+ years of experience, currently working at [Ekimetrics](https://www.ekimetrics.com/).",
        "I enjoy coding for fun, while also trying to develop sports and culinary projects.",
      ].join("\n\n"),
      long: [
        "I am an 4+years experienced AI Engineer and Data Scientist, currently working at [Ekimetrics](https://www.ekimetrics.com/).",
        "I have experience working on various projects, including LLM-based systems, Bayesian statistical modeling and Python development & deployment.",
        "My education includes degrees from Télécom Paris, HEC Paris, École Polytechnique, and EURECOM.",
      ].join("\n\n"),
    },
    education: [
      {
        title: "École Polytechnique",
        subtitle: "Master PIC (Project, Innovation, Conception)",
        period: "2021 - 2022",
        details: [
          "Dual degree between HEC and École Polytechnique: strategy of innovation, marketing of innovation, conception management, project management, creative industry, data science for business.",
          "Research memoir: “Welcome into the Metaverse… Driving exploration into the unknown at Ubisoft”.",
        ],
      },
      {
        title: "HEC Paris",
        subtitle: "Master in Management, Grande École",
        period: "2019 - 2022",
        details: [
          "M1 (2019/2020): corporate finance, financial economics, financial markets, marketing, accounting, contracts law, company law, European affairs, leading organizations, strategy, supply chain management.",
          "Activities: KIP (HEC students' media), Tr'HEC (hiking club), HEC Rocks (climbing club).",
        ],
      },
      {
        title: "Télécom Paris",
        subtitle: "Engineer's degree in Artificial Intelligence",
        period: "2017 - 2021",
        details: [
          "L3: general computer science, applied mathematics, physics, electronics, networks, digital communications, economics and social sciences.",
          "M1 (2018/2019): Data Science major at EURECOM.",
          "M2 (2020/2021), Artificial Intelligence major: Deep Learning, symbolic AI, natural language processing, probabilities for machine learning, reinforcement learning, large-scale machine learning, ethics, metaheuristics, computer vision.",
          "Projects: Android app recognizing waste to encourage recycling (PACT, 1st year); multi-target multi-camera tracking at Talan (3rd year).",
          "Activities: Secretary General of the annual recruitment forum, project manager and community manager of the school's Junior Enterprise, community manager of the Comète Film Festival.",
        ],
      },
      {
        title: "EURECOM",
        subtitle: "Master's degree in Data Science",
        period: "2018 - 2019",
        details: [
          "Courses in English: machine learning, advanced statistical inference, deep learning, algorithmic machine learning, management.",
          "Member of the student union: organized parties and a 5-day trip for 70 people to Budapest and Vienna.",
        ],
      },
      {
        title: "Lycée Saint-Louis",
        subtitle: "Preparatory program PCSI - PSI*",
        period: "2015 - 2017",
        more: true,
        details: [
          "Two years of advanced mathematics and physics preparing for the competitive entrance exams to the French Grandes Écoles; admitted to Télécom ParisTech.",
          "TIPE project: modeling and solving physical equations in Python.",
          "Class representative.",
        ],
      },
      {
        title: "Lycée Jean Monnet, Crépy-en-Valois",
        subtitle: "French Baccalaureate, Mathematics and Physics",
        period: "2012 - 2015",
        more: true,
        details: [
          "Cambridge English Certificate (B1).",
          "Member of the Sport Committee (2014/2015).",
          "First prize at the Chantilly Rotary Club public speaking contest (2015).",
        ],
      },
    ],
    experience: [
      {
        title: "Ekimetrics",
        subtitle: "Senior AI & ML Engineer",
        period: "Nov 2023 - present",
        details: [
          "Career path: Junior Data Scientist & Consultant (Nov 2023), Data Scientist & Consultant (Oct 2024), then Senior AI & ML Engineer (Jul 2025).",
          "AI Engineer in the internal Solutions team: software development on Ekimetrics' proprietary AI & analytics packages.",
          "Development of a Marketing Optimization SaaS solution, including probabilistic programming of the Hierarchical Bayesian models backend.",
          "Pricing analysis and local effects for an international food brand.",
          "Worked with the GenAI & NLP R&D team.",
          "Software development on Ekimetrics' proprietary Marketing Mix Modeling tools.",
          "Joined the data science team of a worldwide leading industrial company (turnover above €25B) to develop AI-based predictive maintenance solutions.",
          "Provided analysis to a leading energy player (turnover above $200B) to optimize its bidding strategy in a renewable energy auction.",
        ],
      },
      {
        title: "Veltys",
        subtitle: "Analyst, Data & Strategy",
        period: "Apr - Oct 2023",
      },
      {
        title: "Ubisoft",
        subtitle: "Strategic Innovation Lab Assistant (apprenticeship)",
        period: "Sep 2021 - Sep 2022",
        details: [
          "Assisted the Lab Director in the development and management of metaverse- and blockchain-related projects.",
          "Bibliographic research and technology foresight; writing of concept notes and slides.",
          "Regular presentations and training for top management and Ubisoft's internal blockchain / metaverse communities.",
        ],
      },
      {
        title: "Ekimetrics",
        subtitle: "Data Science & Strategy Intern Consultant (internship)",
        period: "Mar - Aug 2021",
        details: [
          "Three missions for a leading luxury company, providing insights to power up its revenue strategy through Marketing Mix Modeling (MMM) methods.",
          "R&D work on Deep Reinforcement Learning for combinatorial optimization problems (practical case: supply chain optimization).",
        ],
      },
      {
        title: "Talan",
        subtitle: "AI Project in Computer Vision",
        period: "Oct 2020 - Feb 2021",
        more: true,
        details: [
          "Télécom Paris 3rd-year project carried out at Talan: “Multi Target Multi Camera Tracking”.",
        ],
      },
      {
        title: "HEC Data Minds",
        subtitle: "Python Tutor",
        period: "Jan - Apr 2020",
        more: true,
        details: [
          "Weekly 2-hour introduction class to the Python programming language for 20 HEC students.",
        ],
      },
      {
        title: "Telecom Etude",
        subtitle: "Project Manager, in charge of the communication at the Sophia Antipolis Center",
        period: "May 2018 - May 2019",
        more: true,
        details: [
          "Telecom Etude is Télécom ParisTech's Junior Enterprise: an interface between companies and student entrepreneurs to carry out specific missions.",
          "Community management (Facebook, Twitter, LinkedIn) and production of booklets and visual display units.",
        ],
      },
      {
        title: "Forum des Télécommunications",
        subtitle: "Secretary General",
        period: "Oct 2017 - Oct 2018",
        more: true,
        details: [
          "Télécom Paris recruitment forum, bringing together students and 120+ companies of the digital industry.",
          "Led a 38-person team: supervision of the different poles, animation of regular meetings, administrative, associative and legal tasks.",
          "Organized conferences and a round table; wrote and negotiated partnership agreements.",
        ],
      },
      {
        title: "Sopra Steria",
        subtitle: "Summer Internship",
        period: "Jul - Aug 2018",
        more: true,
        details: [
          "Télécom ParisTech first-year internship, “Live my Life” program: assisted a Comex member along with the HR, Communication and School Relations services.",
          "Transversal technical subjects: assisted developers in their maintenance work (Python and Bash scripts on virtual machines).",
        ],
      },
    ],
    projects: [
      {
        title: "Multi-Target Multi-Camera Tracking",
        subtitle: "Master's project in computer vision",
        href: repo("AI-Project"),
      },
      {
        title: "Kaggle: House Pricing",
        subtitle: "Jupyter Notebook",
        href: repo("Kaggle-Challenge--House-Pricing"),
      },
      {
        title: "Anomaly Detection",
        subtitle: "Jupyter Notebook",
        href: repo("Anomaly-Detection"),
      },
      {
        title: "Kaggle: Plankton Images Classification",
        subtitle: "Jupyter Notebook",
        href: repo("Kaggle-Challenge--Plankton-Images-Classification"),
      },
      {
        title: "thomasgentilhomme.me",
        subtitle: "This website",
        href: repo("thomasgentilhomme.me"),
      },
      {
        title: "PACT: waste recognition",
        subtitle: "1st-year project, Télécom Paris",
        more: true,
        details: [
          "Android application that recognizes waste in order to encourage recycling.",
        ],
      },
    ],
  },
};
