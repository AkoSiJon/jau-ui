import { Megaphone } from "lucide-react";
import Image from "next/image";

const Announcements = () => {
  const announcements: {
    title: string;
    details: string;
    date: string;
    imageUrl: string;
  }[] = [
    {
      title: "Holiday Schedule",
      details: "The clinic will be closed on August 30 for National Heroes Day.",
      date: "Aug 25, 2025",
      imageUrl: "/assets/announcement.jpg",
    },
    {
      title: "New Doctor Onboard",
      details: "We welcome Dr. Jane Doe, a specialist in internal medicine, to our clinic.",
      date: "Aug 20, 2025",
      imageUrl: "/assets/announcement.jpg",
    },
    {
      title: "Free Check-ups",
      details: "Join our free blood pressure and sugar check-up campaign this September.",
      date: "Aug 15, 2025",
      imageUrl: "/assets/announcement.jpg",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-teal-600 flex items-center gap-2">
          <Megaphone className="w-6 h-6" />
          Latest Updates
        </h2>
        <button className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors">
          View All
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {announcements.map((announcement, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-xl border border-slate-200 hover:shadow-lg transition-all cursor-pointer"
          >
            <div className="relative h-32 overflow-hidden">
              <Image
                src={announcement.imageUrl}
                alt={announcement.title}
                width={400}
                height={128}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-2 left-3 text-white">
                <p className="text-xs font-medium">{announcement.date}</p>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-slate-800 mb-2 group-hover:text-teal-600 transition-colors">
                {announcement.title}
              </h3>
              <p className="text-sm text-slate-600 line-clamp-2">
                {announcement.details}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg border border-teal-100">
        <p className="text-sm text-slate-700 text-center">
          📢 Stay tuned for more important updates and clinic news!
        </p>
      </div>
    </div>
  );
};

export default Announcements;