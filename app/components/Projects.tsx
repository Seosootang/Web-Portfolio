import React from "react";

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

interface ProjectsProps {
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <section id="projects" className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-neutral-800 rounded-lg shadow-md p-6 border border-neutral-700">
              <h3 className="text-xl font-semibold mb-2 text-white">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="mb-4">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="inline-block bg-blue-600 text-blue-100 text-xs px-2 py-1 rounded mr-2 mb-2">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex space-x-4">
                {project.github && (
                  <a href={project.github} className="text-blue-400 hover:text-blue-300 hover:underline" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} className="text-green-400 hover:text-green-300 hover:underline" target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
