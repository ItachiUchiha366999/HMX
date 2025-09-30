export interface Service {
  id: number
  title: string
  subtitle: string
  description: string
  features: string[]
  details: string
}

export const servicesData: Service[] = [
  {
    id: 1,
    title: "Web Development",
    subtitle: "Modern & Responsive",
    description: "Create stunning websites with cutting-edge technologies and responsive design principles.",
    features: ["React/Next.js", "TypeScript", "Tailwind CSS", "Performance Optimization"],
    details:
      "Our web development service focuses on creating high-performance, scalable web applications using the latest technologies. We ensure your website is not only visually appealing but also optimized for search engines and user experience. From concept to deployment, we handle every aspect of web development with precision and attention to detail.",
  },
  {
    id: 2,
    title: "Mobile Applications",
    subtitle: "iOS & Android",
    description: "Build native and cross-platform mobile applications that engage users across all devices.",
    features: ["React Native", "Flutter", "Native Development", "App Store Optimization"],
    details:
      "Transform your ideas into powerful mobile applications that work seamlessly across iOS and Android platforms. Our mobile development expertise ensures your app delivers exceptional user experience while maintaining high performance and security standards.",
  },
  {
    id: 3,
    title: "UI/UX Design",
    subtitle: "User-Centered Design",
    description: "Design intuitive and beautiful user interfaces that enhance user experience and engagement.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    details:
      "Our UI/UX design process is rooted in understanding your users' needs and behaviors. We create designs that not only look stunning but also provide intuitive navigation and seamless interactions, resulting in higher user satisfaction and conversion rates.",
  },
  {
    id: 4,
    title: "Cloud Solutions",
    subtitle: "Scalable Infrastructure",
    description: "Deploy and manage applications on cloud platforms with automated scaling and monitoring.",
    features: ["AWS/Azure/GCP", "DevOps", "Microservices", "Container Orchestration"],
    details:
      "Leverage the power of cloud computing to scale your applications efficiently. Our cloud solutions ensure high availability, security, and cost-effectiveness while providing the flexibility to grow with your business needs.",
  },
  {
    id: 5,
    title: "Data Analytics",
    subtitle: "Insights & Intelligence",
    description: "Transform raw data into actionable insights with advanced analytics and visualization.",
    features: ["Data Processing", "Machine Learning", "Business Intelligence", "Real-time Analytics"],
    details:
      "Unlock the potential of your data with our comprehensive analytics solutions. We help you make data-driven decisions by providing clear insights, predictive models, and interactive dashboards that reveal hidden patterns and opportunities.",
  },
  {
    id: 6,
    title: "Cybersecurity",
    subtitle: "Protection & Compliance",
    description: "Secure your digital assets with comprehensive security solutions and compliance frameworks.",
    features: ["Security Audits", "Penetration Testing", "Compliance", "Incident Response"],
    details:
      "Protect your business from cyber threats with our multi-layered security approach. We provide comprehensive security assessments, implement robust protection measures, and ensure compliance with industry standards and regulations.",
  },
  {
    id: 7,
    title: "AI Integration",
    subtitle: "Intelligent Automation",
    description: "Integrate artificial intelligence to automate processes and enhance decision-making capabilities.",
    features: ["Machine Learning", "Natural Language Processing", "Computer Vision", "Automation"],
    details:
      "Harness the power of artificial intelligence to transform your business operations. Our AI integration services help you automate complex tasks, improve accuracy, and gain competitive advantages through intelligent systems.",
  },
  {
    id: 8,
    title: "Digital Marketing",
    subtitle: "Growth & Engagement",
    description: "Boost your online presence with data-driven marketing strategies and campaign optimization.",
    features: ["SEO/SEM", "Social Media", "Content Marketing", "Analytics"],
    details:
      "Accelerate your business growth with our comprehensive digital marketing solutions. We create targeted campaigns that reach your ideal audience, increase brand awareness, and drive measurable results across all digital channels.",
  },
]