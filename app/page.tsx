import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';

// Sample data - you can move this to a separate file later
const projectsData = [
  {
    id: 1,
    title: "E-commerce Website",
    description: "A full-stack e-commerce platform built with React and Node.js",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
    github: "https://github.com/yourusername/ecommerce",
    demo: "https://your-demo-link.com"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A productivity app for managing tasks and projects",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/yourusername/task-app"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-900">
      <Header title="Berryl Abyantara" />
      <Hero 
        name="Berryl Abyantara"
        title="Back-end Developer"
        description="Welcome to my personal website👋"
      />
      <Projects projects={projectsData} />
    </div>
  );
}