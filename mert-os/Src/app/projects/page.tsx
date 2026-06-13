const projects = [
  {
    title: "MertOS Portfolio",
    description:
      "A full-stack AI-powered portfolio platform built with Next.js, TypeScript, and Tailwind CSS.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: "AI Chat Assistant",
    description:
      "An AI chatbot that answers questions about my projects, skills, and experience.",
    tech: ["AI", "OpenAI", "RAG"],
  },
  {
    title: "Future Full-Stack App",
    description:
      "A professional full-stack project with authentication, database, APIs, and analytics.",
    tech: ["PostgreSQL", "Prisma", "Auth"],
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen px-6 py-20 bg-[#0b0b0f] text-white">
      <section className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold">Projects</h1>

        <p className="mt-4 text-gray-400 max-w-2xl">
          A collection of software projects that demonstrate frontend,
          backend, database, and AI engineering skills.
        </p>

        <div className="grid gap-6 mt-12 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-gray-800 bg-[#111118] p-6 hover:border-gray-500 transition"
            >
              <h2 className="text-2xl font-semibold">{project.title}</h2>

              <p className="mt-3 text-gray-400">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-gray-700 px-3 py-1 text-sm text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}