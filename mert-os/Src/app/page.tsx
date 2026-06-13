export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-[#0b0b0f] text-white">

      {/* Title */}
      <h1 className="text-6xl font-bold tracking-tight">
        Mert Asma
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 text-xl mt-5 max-w-2xl leading-relaxed">
        Software Engineer & AI Builder. I design and build modern web applications,
        scalable backend systems, and AI-powered tools.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-10">

        {/* Primary Button */}
        <button className="px-7 py-3 rounded-xl border border-gray-500 text-white font-medium hover:border-white hover:bg-white hover:text-black transition duration-300">
          View Projects
        </button>

        {/* Secondary Button */}
        <button className="px-7 py-3 rounded-xl border border-gray-500 text-white font-medium hover:border-white hover:bg-white hover:text-black transition duration-300">
          Information
        </button>

      </div>

    </main>
  );
}