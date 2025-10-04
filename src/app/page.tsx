export default function Home() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white">
      
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4"
        alt="Music"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 px-6">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 drop-shadow-lg">
          Feel The Music 🎶
        </h1>
        <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto mb-10">
          Dive into the rhythm of beats and melodies.  
          A minimal yet bold landing page built with Next.js 15 + Tailwind CSS.
        </p>

        <div className="space-x-4">
          <button className="px-6 py-3 bg-red-600 font-bold rounded-lg shadow-lg hover:bg-red-700 transition">
            Listen Now
          </button>
          <button className="px-6 py-3 bg-transparent border border-white font-bold rounded-lg hover:bg-white hover:text-black transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
