import Section from "../components/section";

export default function ExperienceSection() {
  const experience = [
    {
      image: "/assets/smartkargo.jpg",
      title: "Jr. Software engineer",
      company: "Smartkargo",
      location: "Pune, India",
      start: "Oct 2024",
      end: "Present",
      description: [
        "Developed scalable frontend features for an E-commerce platform using React, Next.js, and TypeScript, focusing on application logic, state management, and maintainable component architecture.",
        "Implemented client-side authentication flows using JWT-based sessions, including auth guards for protected routes, token persistence, and logout flows, and later transitioned to HTTP-only cookies to mitigate XSS risks.",
        "Designed and managed client-side state using Redux Toolkit, implementing well-structured slices and async thunks for reliable API calls and data handling.",
        "Collaborated closely with designers, backend engineers, and product managers to ship high-quality features on time in an agile environment.",
      ],
    },
  ];

  return (
    <Section title="Experience">
      <div className="space-y-6">
        {experience.map((experience) => (
          <div
            key={experience.title}
            className="w-full border border-gray-200 p-6 rounded-xl"
          >
            <div className="flex flex-col md:flex-row items-start gap-3 md:items-center justify-between w-full text-gray-500">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    width={25}
                    height={25}
                  />
                </div>
                <div>
                  <h3 className="text-base font-medium text-gray-800">
                    {experience.title}
                  </h3>
                  <div>{experience.company}</div>
                </div>
              </div>
              <div>
                {experience.start} - {experience.end}
              </div>
            </div>
            <ul className="list-disc px-5 mt-6 text-gray-500 space-y-2">
              {experience.description.map((description) => (
                <li key={description}>{description}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
