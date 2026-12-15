const semester = "5th",
  country = "Nepal";
module.exports = {
  name: "Bhuwan Prashad Bhatt",
  displayName: "Bhuwan",
  subtitle: "Computer Science and IT Undergraduate",
  technologies: [
    "Python",
    "React",
    "JavaScript",
    "ChatGPT",
    "Claude",
    "GitHub",
    "Linux",
  ],
  headline: "Software Developer · AI Enthusiast · Creative Builder",
  semester,

  country,
  email: "bhuwanbhatt2006@gmail.com",
  github: "Bhuwan-crypto",
  linkedin: "https://www.linkedin.com/in/bhuwan-bhatt-727762375/",
  linkedName: "Bhuwan Bhatt",
  degree: "Bachelor of Science in Computer Science and Information Technology",
  role: "CSIT Undergraduate · AI Enthusiast · Creative Builder",
  tagline:
    "Turning ideas into reality through artificial intelligence, creativity and technology.",
  intro: [
    `I’m a ${semester}-semester BSc CSIT undergraduate in ${country}. I’m drawn to artificial intelligence and the things I can build with it.`,
    "I use prompt engineering and tools like OpenAI Codex and Fable to turn ideas into working products. YumeHub, my largest personal project so far, started with a simple question. Could I keep everything I watch, read and play in one place?",
    "Outside class, I join hackathons, attend technology conferences and volunteer with the IT Club. Working alongside other students helps me discover new ways to solve problems.",
  ],
  skills: {
    "Technical skills":
      "Python, Prompt Engineering, AI Agents, Generative AI Tools, OpenAI Codex, Fable, AI-assisted Development, Git and GitHub, Basic Programming, Computer Fundamentals",
    "Professional skills":
      "Problem-solving, Teamwork, Communication, Creative Thinking, Adaptability, Time Management, Event Management, Collaboration",
    "Areas of interest":
      "Artificial Intelligence, Generative AI, AI Agents, Emerging Technologies, Software Innovation, Digital Product Development",
  },
  featured: {
    name: "YumeHub",
    tag: "Watch Read Track",
    image: "assets/banner.webp",
    language: "Dart",
    description:
      "My largest personal project brings anime, manga, movies and games into one entertainment library. I used AI-assisted development to build a single place to keep track of them all.",
    features:
      "Track progress, rate titles, write reviews and organize collections. The Android app supports guest mode and offline access. Cloud sync is in testing and a web version is planned.",
    stack: "Dart, Flutter, Riverpod, Firebase Auth and Supabase",
  },
  // repository, title, category, language, description
  hobbies: [
    [
      "Travelling",
      "Exploring unfamiliar places and finding new views.",
      "travel",
    ],
    ["Chess", "Thinking a few moves ahead, one game at a time.", "chess"],
    ["Manga", "Getting lost in the stories and artwork of manga.", "manga"],
  ],
  timeline: {
    YumeHub: [
      [
        "13 Dec 2026",
        "Android preview",
        "Published a preview with guest access and manual library sync.",
        "e89bd8b",
      ],
      [
        "14 Dec 2026",
        "Mobile and web update",
        "Updated the mobile app and website together.",
        "ca8d96c",
      ],
    ],
    GhostBot: [
      [
        "05 Dec 2026",
        "First setup",
        "Started the site with a Next.js project.",
        "115322f",
      ],
      [
        "06 Dec 2026",
        "Horror chatbot",
        "Added the horror-themed chatbot experience.",
        "291b17e",
      ],
    ],
    "My-Python-Projects": [
      [
        "14 May 2026",
        "Everyday calculators",
        "Built small programs to calculate age and split rent.",
        "55e954f",
      ],
      [
        "16 May 2026",
        "Rock, paper, scissors",
        "Added a command-line game against the computer.",
        "25a7003",
      ],
    ],
  },
  projectImages: {
    GhostBot: "assets/ghostbot.svg",
    "My-Python-Projects": "assets/python-projects.svg",
  },
  projects: [
    [
      "GhostBot",
      "GhostBot",
      "Personal",
      "TypeScript",
      "An immersive website combining a Spline scene, horror effects and a chatbot.",
    ],
    [
      "My-Python-Projects",
      "Python mini projects",
      "Experiments",
      "Python",
      "Small command-line projects for calculating age, sharing rent and playing rock, paper, scissors.",
    ],
    [
      "git-project",
      "Git lab",
      "Academic",
      "",
      "Lab notes on local repositories, staging changes, making commits and publishing to GitHub.",
    ],
    [
      "Group-Project",
      "Webcam preview",
      "Experiments",
      "Python",
      "An OpenCV experiment that captures and displays live camera frames.",
    ],
  ],
  experience: [
    [
      "International conference · 2026",
      "I volunteered at an international conference at my college, helping with event support and coordination.",
    ],
    [
      "IT Club volunteer",
      "I helped organize IT events and student activities with the college club.",
    ],
    [
      "Hackathon participant",
      "I joined multiple hackathons to explore new technology and solve problems with teammates.",
    ],
    [
      "Technology events",
      "I attend IT events and conferences to learn about emerging tools and ideas.",
    ],
    [
      "Personal and academic projects",
      "I explore programming, AI and product development through independent builds and college assignments.",
    ],
  ],
  cv: {
    focus: "Computer Science and IT Undergraduate",
    profile:
      "I build Android and web applications using AI-assisted development tools. I work on personal projects that combine mobile interfaces, web design and conversational AI. I’m interested in how AI agents can help developers turn product ideas into working features.",
    skills: [
      [
        "Programming and version control",
        "I write Python programs and use Git and GitHub to track changes, document projects and share code.",
      ],
      [
        "AI-assisted development",
        "I use prompt engineering with OpenAI Codex and Fable to break features into smaller tasks, test different prompts and refine the results.",
      ],
      [
        "Collaboration",
        "I plan tasks with teammates, communicate progress during hackathons and help coordinate student events through the IT Club.",
      ],
      [
        "Workshops",
        "I attended numerous workshops to learn and practise new skills beyond my coursework.",
      ],
    ],
    activities: [
      [
        "International conference volunteer",
        "2026",
        "Supported event coordination at an international conference hosted by my college.",
      ],
      [
        "IT Club volunteer",
        "",
        "Helped organize technology events and student activities with other club volunteers.",
      ],
      [
        "Hackathon participant",
        "",
        "Worked with teammates at multiple hackathons to explore technical problems, compare approaches and develop ideas together.",
      ],
    ],
    projects: [
      {
        repo: "YumeHub",
        title: "YumeHub",
        overview:
          "An Android app for tracking anime, manga, movies and games in one library.",
      },
      {
        repo: "GhostBot",
        title: "GhostBot",
        overview:
          "A horror-themed chatbot that lets users save conversations and pick up where they left off.",
      },
      {
        repo: "My-Portfolio",
        title: "Personal portfolio",
        overview:
          "A responsive website showcasing my work through interactive project timelines.",
      },
    ],
  },
  certificates: [],
};
