type Project = {
  name: string
  description: string
  link: string
  video: string
  id: string
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS = [
  {
    name: 'MediBridge',
    description:
      'A healthcare-focused web application designed to streamline communication between medical professionals and patients, with a focus on usability, data flow, and real-world healthcare scenarios.',
    link: 'https://github.com/badiiii3/MediBridgee',
    image: '/medibridge.jpg',
    id: 'project1',
  },
  {
    name: 'WorkBridge',
    description:
      'A job and collaboration platform that connects users with opportunities, featuring responsive UI, modern frontend architecture, and scalable project structure.',
    link: 'https://github.com/badiiii3/workbridge',
    image: '/workbridge2.png',
    id: 'project2',
  },
]



export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'ADDINN Group',
    title: 'Full-Stack Developer (Microservices & Workflow Automation)',
    start: 'Feb 2025',
    end: 'Aug 2025',
    link: 'https://addinn-group.com',
    id: 'work1',
  },
  {
    company: 'ST2i',
    title: 'Software Engineer (Spring Boot & Microservices)',
    start: 'Jun 2024',
    end: 'Aug 2024',
    link: 'http://www.st2i.com.tn/',
    id: 'work2',
  },
  {
    company: 'Dynamite Jobs',
    title: 'Full-Stack Developer (Spring Boot & Ionic)',
    start: 'Jan 2023',
    end: 'Mar 2023',
    link: 'https://dynamitejobs.com',
    id: 'work3',
  },
  {
    company: 'Qualitybox',
    title: 'QA Automation Engineer (Mobile & Web)',
    start: 'Feb 2022',
    end: 'Jun 2022',
    link: '',
    id: 'work4',
  },
]


export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Designing a Debt Recovery System with Microservices and Camunda',
    description:
      'How I modeled and automated a real-world debt recovery workflow using microservices and BPMN.',
    link: '/blog/debt-recovery-microservices-camunda',
    uid: 'blog-1',
  },
  {
    title: 'What I Learned Building Secure APIs with .NET and Keycloak',
    description:
      'Lessons learned while implementing authentication, authorization, and RBAC in a microservices environment.',
    link: '/blog/secure-apis-dotnet-keycloak',
    uid: 'blog-2',
  },
  {
    title: 'From Spring Boot to .NET: Differences I Noticed as a Backend Developer',
    description:
      'A practical comparison between Spring Boot and .NET based on real project experience.',
    link: '/blog/spring-boot-vs-dotnet-backend',
    uid: 'blog-3',
  },
  {
    title: 'Dockerizing Microservices: Common Mistakes and Best Practices',
    description:
      'How I containerized backend services and avoided common pitfalls in development and deployment.',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-4',
  },
]


export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/badiiii3',
  },
  
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/moahamed-badia-bejaoui/',
  },
  
]

export const EMAIL = 'bejaouib219@gmail.com'
