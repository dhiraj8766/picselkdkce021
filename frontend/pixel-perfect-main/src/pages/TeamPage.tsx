import { useState, useEffect } from "react";
import { Instagram, Linkedin, Github, Twitter } from "lucide-react";
import ProfileModal from "@/components/ProfileModal";
import AnimatedBackground from "@/components/AnimatedBackground";
import ScrollReveal from "@/components/ScrollReveal";
import { API } from "@/config/api";

const socialIconMap: Record<string, any> = {
  instagram: Instagram,
  linkedin: Linkedin,
  github: Github,
  twitter: Twitter,
};

interface TeamMember {
  id: number;
  name: string;
  role: string;
  description: string;
  mobile: string;
  email: string;
  tokenNo: number;
  imageUrl: string;
  socials: { linkedin: string; instagram: string; twitter: string };
}

const TeamPage = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch(API.TEAM);
        if (res.ok) setTeam(await res.json());
      } catch (err) {
        console.error("Failed to fetch team:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  const president = team.filter((m) => m.tokenNo === 1);
  const coreTeam = team.filter((m) => m.tokenNo === 2);
  const members = team.filter((m) => m.tokenNo === 3);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground text-sm animate-pulse">
          Loading team...
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background pb-mobile-nav pt-16 sm:pt-20 md:pt-24 px-4 sm:px-6 md:px-8 lg:px-16">
      <AnimatedBackground />
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      <div className="relative z-10">

        {/* HEADER */}
        <ScrollReveal direction="up" scale>
          <div className="mb-12 text-center">
            <span className="text-xs uppercase tracking-widest text-primary">
              The Squad
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-2">
              Our Team
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              The passionate minds powering PICSEL Club.
            </p>
          </div>
        </ScrollReveal>

        {/* 👑 PRESIDENT */}
        {president.length > 0 && (
          <div className="mb-16 flex justify-center">
            {president.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedProfile(p)}
                className="group relative w-[280px] sm:w-[320px] aspect-square cursor-pointer"
              >
                <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/10 bg-black/40 transition-all duration-500 group-hover:scale-105">

                  <img
                    src={p.imageUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-purple-700/40 backdrop-blur-sm" />

                  <div className="absolute bottom-0 p-4">
                    <span className="text-primary text-xs uppercase">
                      {p.role}
                    </span>
                    <h2 className="text-white text-xl font-bold">
                      {p.name}
                    </h2>
                  </div>

                  <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 opacity-0 group-hover:opacity-100 transition">
                    <h3 className="text-white font-bold text-lg">
                      {p.name}
                    </h3>
                    <p className="text-blue-300 text-sm">
                      {p.role}
                    </p>
                    <p className="text-white/80 text-xs mt-2">
                      {p.description}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

        {/* 🧠 CORE TEAM */}
        {coreTeam.length > 0 && (
          <div className="mb-16 max-w-6xl mx-auto">
            <h3 className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-8">
              Core Team
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {coreTeam.map((member) => (
                <div
                  key={member.id}
                  onClick={() => setSelectedProfile(member)}
                  className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105"
                >
                  <img
                    src={member.imageUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-purple-700/40 backdrop-blur-sm" />

                  <div className="absolute bottom-0 p-4">
                    <h3 className="text-white text-sm font-semibold">
                      {member.name}
                    </h3>
                    <p className="text-xs text-blue-300">
                      {member.role}
                    </p>
                  </div>

                  <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 opacity-0 group-hover:opacity-100 transition">
                    <h3 className="text-white font-bold">
                      {member.name}
                    </h3>
                    <p className="text-blue-300 text-xs">
                      {member.role}
                    </p>
                    <p className="text-white/80 text-xs mt-2 line-clamp-3">
                      {member.description}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* 👥 MEMBERS */}
        {members.length > 0 && (
          <div className="max-w-6xl mx-auto">
            <h3 className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-8">
              Members
            </h3>

            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {members.map((member) => (
                <div
                  key={member.id}
                  onClick={() => setSelectedProfile(member)}
                  className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-white/5 border border-white/10 hover:scale-105 transition"
                >
                  <img
                    src={member.imageUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                  <div className="absolute bottom-2 left-2 right-2 text-center">
                    <h4 className="text-xs text-white">
                      {member.name}
                    </h4>
                    <p className="text-[10px] text-primary">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* MODAL */}
      <ProfileModal
        profile={
          selectedProfile
            ? {
                ...selectedProfile,
                image: selectedProfile.imageUrl,
                social: selectedProfile.socials,
                hidePhone: true,
              }
            : null
        }
        onClose={() => setSelectedProfile(null)}
      />
    </div>
  );
};

export default TeamPage;