export interface TeamMember {
  id: number
  nickname: string
  realName: string
  role: string
  characterClass: string
  description: string
  abilities: {
    q: { name: string; icon: string; description: string }
    e: { name: string; icon: string; description: string }
    c: { name: string; icon: string; description: string }
    x: { name: string; icon: string; description: string }
  }
  artwork: string
  themeColor: string
  quote: string
}

export const teamData: TeamMember[] = [
  {
    id: 1,
    nickname: "Pixelnaut",
    realName: "Team Member 1",
    role: "",
    characterClass: "The Cosmic Voyager",
    description: "Floating through infinite silence, always in search of something rare. Navigating constellations of ideas, chasing fragments of light that others overlook. Every journey uncovers new forms, colors, and visions — stitched together into creations that feel as if they were brought back from another world.",
    abilities: {
      q: {
        name: "React Mastery",
        icon: "/abilities/react.svg",
        description: "Expert in React ecosystem and modern frontend development"
      },
      e: {
        name: "Node.js Power",
        icon: "/abilities/nodejs.svg",
        description: "Backend development with Node.js and Express"
      },
      c: {
        name: "Database Architect",
        icon: "/abilities/database.svg",
        description: "Design and optimize complex database systems"
      },
      x: {
        name: "DevOps Master",
        icon: "/abilities/devops.svg",
        description: "Deploy and scale applications with CI/CD pipelines"
      }
    },
    artwork: "/team/member1-character.svg",
    themeColor: "#6D4BE7",
    quote: "Where others see pixels, he sees possibilities."
  },
  {
    id: 2,
    nickname: "PixelWizard",
    realName: "Team Member 2",
    role: "UI/UX Designer",
    characterClass: "Visual Alchemist",
    description: "A creative genius who transforms ideas into stunning visual experiences. Masters the art of user-centered design and creates interfaces that users love.",
    abilities: {
      q: {
        name: "Figma Mastery",
        icon: "/abilities/figma.svg",
        description: "Create stunning designs and interactive prototypes"
      },
      e: {
        name: "User Research",
        icon: "/abilities/research.svg",
        description: "Understand user needs through comprehensive research"
      },
      c: {
        name: "Animation Magic",
        icon: "/abilities/animation.svg",
        description: "Bring designs to life with smooth animations"
      },
      x: {
        name: "Design Systems",
        icon: "/abilities/system.svg",
        description: "Build scalable and consistent design systems"
      }
    },
    artwork: "/team/member2-character.svg",
    themeColor: "#E9A742",
    quote: "Design is not just how it looks, but how it works."
  },
  {
    id: 3,
    nickname: "DataNinja",
    realName: "Team Member 3",
    role: "Data Scientist",
    characterClass: "Intelligence Analyst",
    description: "Transforms raw data into actionable insights using advanced analytics and machine learning. Uncovers hidden patterns that drive business decisions.",
    abilities: {
      q: {
        name: "Python Analytics",
        icon: "/abilities/python.svg",
        description: "Data analysis and machine learning with Python"
      },
      e: {
        name: "ML Algorithms",
        icon: "/abilities/ml.svg",
        description: "Implement sophisticated machine learning models"
      },
      c: {
        name: "Data Visualization",
        icon: "/abilities/chart.svg",
        description: "Create compelling visual stories from data"
      },
      x: {
        name: "Statistical Analysis",
        icon: "/abilities/stats.svg",
        description: "Advanced statistical modeling and analysis"
      }
    },
    artwork: "/team/member3-character.svg",
    themeColor: "#038C36",
    quote: "In data we trust, in insights we act."
  },
  {
    id: 4,
    nickname: "CyberGuardian",
    realName: "Team Member 4",
    role: "Security Specialist",
    characterClass: "Digital Protector",
    description: "Safeguards digital assets from cyber threats using advanced security protocols. Expert in penetration testing and vulnerability assessment.",
    abilities: {
      q: {
        name: "Penetration Testing",
        icon: "/abilities/pentest.svg",
        description: "Identify vulnerabilities through ethical hacking"
      },
      e: {
        name: "Security Audits",
        icon: "/abilities/audit.svg",
        description: "Comprehensive security assessments and compliance"
      },
      c: {
        name: "Encryption Mastery",
        icon: "/abilities/encryption.svg",
        description: "Implement robust encryption and security protocols"
      },
      x: {
        name: "Incident Response",
        icon: "/abilities/response.svg",
        description: "Rapid response to security threats and breaches"
      }
    },
    artwork: "/team/member4-character.svg",
    themeColor: "#6D4BE7",
    quote: "Security is not a product, but a process."
  },
  {
    id: 5,
    nickname: "CloudStrider",
    realName: "Team Member 5",
    role: "DevOps Engineer",
    characterClass: "Infrastructure Sage",
    description: "Masters cloud infrastructure and automates deployment pipelines. Ensures applications run smoothly at scale with zero downtime.",
    abilities: {
      q: {
        name: "AWS Mastery",
        icon: "/abilities/aws.svg",
        description: "Expert in Amazon Web Services cloud platform"
      },
      e: {
        name: "Docker Containers",
        icon: "/abilities/docker.svg",
        description: "Containerization and orchestration with Docker"
      },
      c: {
        name: "CI/CD Pipelines",
        icon: "/abilities/cicd.svg",
        description: "Automated testing and deployment workflows"
      },
      x: {
        name: "Monitoring & Scaling",
        icon: "/abilities/monitoring.svg",
        description: "Real-time monitoring and auto-scaling solutions"
      }
    },
    artwork: "/team/member5-character.svg",
    themeColor: "#E9A742",
    quote: "Automate everything, monitor constantly, scale infinitely."
  },
  {
    id: 6,
    nickname: "StrategyMind",
    realName: "Team Member 6",
    role: "Project Manager",
    characterClass: "Mission Commander",
    description: "Orchestrates complex projects and leads teams to victory. Expert in agile methodologies and stakeholder management.",
    abilities: {
      q: {
        name: "Agile Leadership",
        icon: "/abilities/agile.svg",
        description: "Lead teams using agile methodologies and frameworks"
      },
      e: {
        name: "Stakeholder Sync",
        icon: "/abilities/communication.svg",
        description: "Align stakeholders and manage expectations"
      },
      c: {
        name: "Risk Assessment",
        icon: "/abilities/risk.svg",
        description: "Identify and mitigate project risks proactively"
      },
      x: {
        name: "Resource Optimization",
        icon: "/abilities/optimize.svg",
        description: "Maximize team efficiency and resource allocation"
      }
    },
    artwork: "/team/member6-character.svg",
    themeColor: "#038C36",
    quote: "Great projects are built by great teams."
  },
  {
    id: 7,
    nickname: "Kuro",
    realName: "The Office Cat",
    role: "Chief Morale Officer",
    characterClass: "Stress Debugger",
    description: "The team's beloved feline companion who provides emotional support and bug detection services. Known for walking across keyboards at critical moments.",
    abilities: {
      q: {
        name: "Bug Detector",
        icon: "/abilities/bug.svg",
        description: "Mysteriously finds bugs by walking on keyboards"
      },
      e: {
        name: "Stress Relief",
        icon: "/abilities/heart.svg",
        description: "Provides instant stress relief and happiness boost"
      },
      c: {
        name: "Coffee Guardian",
        icon: "/abilities/coffee.svg",
        description: "Protects coffee cups from being forgotten"
      },
      x: {
        name: "Purr Therapy",
        icon: "/abilities/purr.svg",
        description: "Ultimate healing ability for tired developers"
      }
    },
    artwork: "/team/cat-character.svg",
    themeColor: "#826DFF",
    quote: "Meow meow meow... *translated: Ship the code*"
  },
  {
    id: 8,
    nickname: "Ghost",
    realName: "Team Member 8",
    role: "Shadow Operations Specialist",
    characterClass: "The Phantom Coder",
    description: "A mysterious team member who operates from the shadows, solving critical issues before anyone notices they existed. Master of stealth debugging and invisible optimizations that make everything run smoother.",
    abilities: {
      q: {
        name: "Stealth Debug",
        icon: "/abilities/stealth.svg",
        description: "Silently eliminates bugs without leaving a trace"
      },
      e: {
        name: "Phantom Deploy",
        icon: "/abilities/phantom.svg",
        description: "Deploys code changes invisibly in the dead of night"
      },
      c: {
        name: "Shadow Refactor",
        icon: "/abilities/shadow.svg",
        description: "Refactors legacy code while no one is watching"
      },
      x: {
        name: "Vanish Mode",
        icon: "/abilities/vanish.svg",
        description: "Disappears from all meetings while still delivering results"
      }
    },
    artwork: "/team/ghost-character.svg",
    themeColor: "#444444",
    quote: "You'll never see me coming, but you'll always see my code."
  }
]