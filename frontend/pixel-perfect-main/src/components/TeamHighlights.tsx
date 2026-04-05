import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { API } from "@/config/api";
import ProfileModal from "@/components/ProfileModal";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  tokenNo: number;
  email?: string;
  socials?: { linkedin?: string; instagram?: string; twitter?: string };
}

const TeamHighlights = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<TeamMember | null>(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch(API.TEAM);
        if (res.ok) {
          const data: TeamMember[] = await res.json();
          setTeam(
            [...data].sort(
              (a, b) => a.tokenNo - b.tokenNo || a.name.localeCompare(b.name)
            )
          );
        }
      } catch (err) {
        console.error("Failed to fetch team:", err);
      }
    };
    fetchTeam();
  }, []);

  if (team.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">

      {/* Header */}
      <div className="mb-12 text-center px-4">
        <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
          Our Exclusive Team
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Welcome to a Community<br />Where Excellence Meets Innovation
        </p>
      </div>

      {/* Slider */}
      <div className="relative overflow-hidden">

        {/* Fade edges */}
        <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Sliding container */}
        <div className="flex gap-4 px-6 animate-marquee w-max">

          {[...team, ...team].map((member, index) => (
            <div
              key={`${member.id}-${index}`}
              onClick={() => setSelectedProfile(member)}
              className="group relative w-[160px] md:w-[190px] h-[250px] shrink-0 cursor-pointer"
            >

              {/* Card */}
              <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/10 bg-black/40 transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-2">

                {/* Image */}
                {member.imageUrl ? (
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-white text-2xl">
                    {member.name.charAt(0)}
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-purple-700/40 backdrop-blur-sm" />

                {/* Bottom content */}
                <div className="absolute bottom-0 w-full p-3 text-center">
                  <h3 className="text-white text-xs font-semibold">
                    {member.name}
                  </h3>
                  <p className="text-[10px] text-blue-300">
                    {member.role}
                  </p>
                </div>

                {/* Hover content */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-3 opacity-0 group-hover:opacity-100 transition">
                  <h3 className="text-white font-bold text-sm">
                    {member.name}
                  </h3>
                  <p className="text-blue-300 text-xs mb-1">
                    {member.role}
                  </p>
                  <p className="text-white/80 text-[10px] line-clamp-3">
                    {member.description || "Team member"}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Button */}
      <div className="mt-12 text-center px-4">
        <Link
          to="/team"
          className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-card/60 px-6 py-3 text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-primary/5 transition"
        >
          View Full Team
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Modal */}
      <ProfileModal
        profile={
          selectedProfile
            ? {
                ...selectedProfile,
                image: selectedProfile.imageUrl,
                social: selectedProfile.socials as any,
                hidePhone: true,
              }
            : null
        }
        onClose={() => setSelectedProfile(null)}
      />
    </section>
  );
};

export default TeamHighlights;