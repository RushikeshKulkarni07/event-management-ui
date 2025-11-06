import {
  FaGift,
  FaBirthdayCake,
  FaUsers,
  FaHeart,
  FaMedal,
  FaMagic,
} from "react-icons/fa";

export default function Categories() {
  const categories = [
    {
      icon: <FaUsers size={32} />,
      title: "Hackathon",
      description:
        "Code, collaborate, and create at a high‑energy hackathon. We handle venue, high‑speed Wi‑Fi, schedules, mentoring zones, judging, and a seamless prize ceremony.",
    },
    {
      icon: <FaMedal size={32} />,
      title: "Technical Event",
      description:
        "Host talks, workshops, and showcases with pro AV, stage management, registrations, live agenda, sponsor booths, and smooth on‑ground coordination.",
    },
    {
      icon: <FaGift size={32} />,
      title: "Freshers Party",
      description:
        "Welcome newcomers with a vibrant campus bash—DJ, ice‑breakers, anchors, games, and themed décor to spark friendships from day one.",
    },
    {
      icon: <FaMagic size={32} />,
      title: "Festival Celebration",
      description:
        "Bring festive vibes to life—curated themes, cultural performances, lighting, sound, security, and crowd flow for joyful, safe celebrations.",
    },
    {
      icon: <FaBirthdayCake size={32} />,
      title: "Birthday Party",
      description:
        "From intimate gatherings to grand themes—decor, entertainment, cakes, and photo moments that make every birthday unforgettable.",
    },
    {
      icon: <FaHeart size={32} />,
      title: "Wedding Planner",
      description:
        "End‑to‑end wedding planning—venue, décor, rituals, vendor coordination, guest hospitality, and flawless execution of your big day.",
    },
  ];

  return (
    <section className="max-w-screen-xl mx-auto px-6 py-20 font-sans">
    
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-2xl text-black font-semibold font-satisfy">
          Event Categories
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category, index) => (
          <div
            key={index}
            className="bg-white border hover:border-purple-600 rounded-xl p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer group"
          >
            <div className="flex items-center justify-center mb-4 text-purple-600 group-hover:scale-110 transition-transform">
              {category.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-purple-600">
              {category.title}
            </h3>
            <p className="text-sm text-gray-600">{category.description}</p>
            <div className="mt-4 text-purple-500 text-sm flex justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
