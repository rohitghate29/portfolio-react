import HoverCarousel from "../components/hover-carousel";
import Section from "../components/section";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Creatr AI",
      description: "AI-powered Content Creation",
      images: [
        "/assets/project-1.png",
        "/assets/project-1-2.png",
        "/assets/project-1-3.png",
        "/assets/project-1-4.png",
      ],
      url: "https://ai-powered-content-creator.vercel.app/",
    },
    {
      title: "AI Resume Builder",
      description: "Build Your Resume With Help Of AI",
      images: [
        "/assets/project-2.png",
        "/assets/project-2-2.png",
        "/assets/project-2-3.png",
        "/assets/project-2-4.png",
        "/assets/project-2-5.png",
        "/assets/project-2-6.png",
      ],
      url: "https://ai-resume-builder-mu.vercel.app/",
    },
  ];

  return (
    <Section title="Projects">
      <div className="flex flex-wrap justify-center items-center gap-4 mr-auto">
        {projects.map((project) => (
          <a
            target="_blank"
            href={project.url}
            key={project.title}
            className="hover:-translate-y-0.5 transition duration-300 max-w-75 border border-gray-200 rounded-xl"
          >
            <HoverCarousel
              className="rounded-t-xl h-42 object-fit"
              images={project.images}
              alt={project.title}
              width={300}
              height={170}
            />
            <div className="p-4">
              <h3 className="text-base font-medium">{project.title}</h3>
              <p className="text-gray-500 mt-1">{project.description}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
