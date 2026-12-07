"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import PageTransition from "@/components/PageTransition";
import { ArrowLeft, MapPin, Camera, X } from "lucide-react";

interface JourneyMoment {
  id: string;
  title: string;
  category: "University & Labs" | "Field & Networking" | "Projects & Hackathon" | "Life & Moments";
  period: string;
  location: string;
  desc: string;
  image: string;
  tags: string[];
  rotate180?: boolean;
}

const journeyMoments: JourneyMoment[] = [
  {
    id: "pbl-kodegiri",
    title: "Project-Based Learning & Team Sprint",
    category: "Projects & Hackathon",
    period: "2024",
    location: "Kodegiri Office, Surakarta",
    desc: "Collaborative production sprints building real-world governance web portals alongside peers and industry mentors.",
    image: "/image/ditempatPBL_kodegiri.webp",
    tags: ["PBL", "Next.js", "Team Sprint"],
  },
  {
    id: "penghargaan",
    title: "Academic Recognition & Milestone Award",
    category: "Projects & Hackathon",
    period: "2024",
    location: "Campus Auditorium, UNS",
    desc: "Honored with recognition during academic and technical evaluations in informatics engineering.",
    image: "/image/akudapatpenghargaan.webp",
    tags: ["Award", "Academic Excellence", "Informatics"],
  },
  {
    id: "pkl-tkj",
    title: "Vocational Network Field Training (PKL TKJ)",
    category: "Field & Networking",
    period: "2022 - 2023",
    location: "Field Data & Server Room",
    desc: "Three formative years of structured cabling, routing tables, MikroTik RouterOS troubleshooting, and physical rack management.",
    image: "/image/pkltkj.webp",
    tags: ["MikroTik", "Server Rack", "VLAN"],
  },
  {
    id: "iot-arduino",
    title: "Embedded Systems & IoT Hardware Lab",
    category: "Field & Networking",
    period: "2024",
    location: "Informatics Hardware Lab",
    desc: "Prototyping sensor telemetry and logic controllers with Arduino UNO, breadboards, and virtual network simulations.",
    image: "/image/nyetingIOT_arduinoUNO.webp",
    tags: ["Arduino UNO", "Sensors", "Microcontrollers"],
  },
  {
    id: "matkul-jaringan",
    title: "Advanced Computer Networks Coursework",
    category: "University & Labs",
    period: "2024",
    location: "UNS Computer Lab",
    desc: "Hands-on packet inspection, OSI layer diagnostics, Wireshark frame analysis, and routing protocol simulations.",
    image: "/image/matkulJaringan.webp",
    tags: ["Network Architecture", "Wireshark", "Packet Analysis"],
  },
  {
    id: "matkul-fiddin",
    title: "Interactive Classroom & Software Systems",
    category: "University & Labs",
    period: "2023 - 2024",
    location: "UNS Lecture Hall",
    desc: "Studying algorithmic complexity, database design, and object-oriented software patterns under academic guidance.",
    image: "/image/matkul_pakFiddin.webp",
    tags: ["Algorithms", "Database Design", "UNS"],
  },
  {
    id: "lomba-kampus",
    title: "University Tech Competition & Showcase",
    category: "Projects & Hackathon",
    period: "2024",
    location: "Surakarta",
    desc: "Presenting software prototypes and defending technical architectural choices in campus engineering competitions.",
    image: "/image/lombadikampus.webp",
    tags: ["Competition", "Tech Pitch", "Architecture"],
  },
  {
    id: "kerkom-kampus",
    title: "Engineering Team Collaboration",
    category: "University & Labs",
    period: "2024",
    location: "UNS Campus Grounds",
    desc: "Deep group coding sessions breaking down monolithic modules into clean API contracts and frontend views.",
    image: "/image/kerkom_dikampus.webp",
    tags: ["Peer Review", "Git Monorepo", "Frontend"],
  },
  {
    id: "dikampus",
    title: "Faculty Community & Informatics Brotherhood",
    category: "University & Labs",
    period: "2023 - Present",
    location: "Vocational College, UNS",
    desc: "Proud cohort of Diploma 3 Informatics Engineering students at Universitas Sebelas Maret.",
    image: "/image/dikampus_upright.webp",
    tags: ["UNS Surakarta", "D3 TI", "Cohort"],
    rotate180: true,
  },
  {
    id: "tugas-bareng",
    title: "Late-Night Architecture & Debugging",
    category: "University & Labs",
    period: "2024",
    location: "Study Space, Surakarta",
    desc: "Working through schema migrations, edge cases, and asynchronous worker queues through the evening.",
    image: "/image/dokumentasi_saat_ngerjain_tugas_bareng.webp",
    tags: ["Late Night Coding", "Debug Sprints"],
  },
  {
    id: "klaten-sprint",
    title: "Off-Campus Hack & Project Gathering",
    category: "Projects & Hackathon",
    period: "2024",
    location: "Klaten, Central Java",
    desc: "Weekend coding camp building client interfaces and refining database models in a relaxed team environment.",
    image: "/image/dokumentasi_dirumah_ilham_Klaten.webp",
    tags: ["Off-Campus Sprint", "Peer Collaboration"],
  },
  {
    id: "ngoding-shelter",
    title: "Nomadic Engineering & Code Anywhere",
    category: "Life & Moments",
    period: "2024",
    location: "Shelter Manahan, Surakarta",
    desc: "Polishing UI states and testing API latency outdoors at Manahan shelter.",
    image: "/image/ngoding-diShelter_manahan.webp",
    tags: ["Remote Coding", "Mobile Workstation"],
  },
  {
    id: "ngoding-zoom",
    title: "Remote Pair-Programming & Sync Calls",
    category: "University & Labs",
    period: "2023",
    location: "Home Office Workstation",
    desc: "Reviewing code merges, discussing system requirements, and pair debugging over screen shares.",
    image: "/image/ngoding+zoom.webp",
    tags: ["Remote Pair Programming", "Virtual Sprints"],
  },
  {
    id: "pantai",
    title: "Reset & Horizon Reflection",
    category: "Life & Moments",
    period: "2024",
    location: "Coastal Java",
    desc: "Stepping away from terminals and glowing screens to recharge, maintain mental clarity, and broaden perspective.",
    image: "/image/aku_dipantai.webp",
    tags: ["Life Beyond Terminal", "Mindset", "Clarity"],
  },
];

export default function JourneyPage() {
  const [modalPhoto, setModalPhoto] = useState<JourneyMoment | null>(null);

  // Split into 2 Accordion rows (7 each) so all 14 photos breathe cleanly
  const topRow = journeyMoments.slice(0, 7);
  const bottomRow = journeyMoments.slice(7, 14);

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#1C121E] text-[#FDF8F0] selection:bg-[#FF6B00] selection:text-white antialiased relative overflow-hidden">
        <div className="pointer-events-none absolute top-[-5%] left-1/4 w-[700px] h-[350px] bg-[#FF6B00]/8 blur-[160px] rounded-full -z-10" />

        <SiteHeader />

        <main className="max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-28 flex flex-col gap-16">
          {/* Header Navigation */}
          <div className="flex items-center justify-between border-b border-[#FDF8F0]/10 pb-4">
            <Link
              href="/"
              className="text-xs font-mono text-[#FDF8F0]/70 hover:text-[#FF6B00] inline-flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft size={13} />
              <span>Back to Home</span>
            </Link>
            <div className="flex items-center gap-2 text-xs font-mono text-[#FF6B00]">
              <Camera size={13} />
              <span>{journeyMoments.length} Authentic Archives</span>
            </div>
          </div>

          {/* Editorial Headline */}
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-xs font-mono font-bold tracking-widest text-[#FF6B00] uppercase">
              Field Documentation // 2022 - 2026
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-outfit font-black tracking-tight text-[#FDF8F0] leading-[1.08]">
              Real Engineering, Real Journey.
            </h1>
            <p className="text-sm sm:text-base text-[#FDF8F0]/80 font-sans leading-relaxed">
              Hover or tap any strip in the Accordion Gallery below to expand the moment, or browse through the Depth Carousel.
            </p>
          </div>

          {/* 1. ACCORDION GALLERY (Row 1 & Row 2) */}
          <section className="flex flex-col gap-6">
            <div className="flex items-center justify-between text-xs font-mono text-[#FDF8F0]/50">
              <span className="text-[#FF6B00] font-bold uppercase tracking-widest">DOCUMENTATION GALLERY</span>
              <span>Hover to expand • Click to inspect</span>
            </div>

            {[topRow, bottomRow].map((row, rowIdx) => (
              <div key={rowIdx} className="flex flex-col md:flex-row gap-2.5 h-auto md:h-[360px] w-full">
                {row.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setModalPhoto(item)}
                    className="group relative flex-1 hover:flex-[4] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-2xl overflow-hidden border border-[#FDF8F0]/10 hover:border-[#FF6B00]/60 bg-[#150D17] cursor-pointer min-h-[140px] md:min-h-0"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className={`object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-500 ${item.rotate180 ? "rotate-180" : ""}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#150D17] via-[#150D17]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Vertical label when collapsed, full info when expanded */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-1">
                      <span className="text-[10px] font-mono text-[#FF6B00] font-bold">
                        {item.period}
                      </span>
                      <h3 className="text-sm sm:text-base font-outfit font-bold text-[#FDF8F0] leading-tight line-clamp-1 group-hover:line-clamp-none">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#FDF8F0]/75 font-sans line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </section>

          {/* Modal Photo Inspector */}
          {modalPhoto && (
            <div
              className="fixed inset-0 z-50 bg-[#1C121E]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
              onClick={() => setModalPhoto(null)}
            >
              <div
                className="relative max-w-4xl w-full bg-[#2D1D31] rounded-3xl border border-[#FDF8F0]/20 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setModalPhoto(null)}
                  className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#1C121E]/80 text-[#FDF8F0] hover:text-[#FF6B00] flex items-center justify-center border border-[#FDF8F0]/20 cursor-pointer"
                >
                  <X size={18} />
                </button>

                <div className="relative w-full md:w-3/5 min-h-[300px] sm:min-h-[420px] bg-[#1C121E]">
                  <Image
                    src={modalPhoto.image}
                    alt={modalPhoto.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className={`object-contain p-2 ${modalPhoto.rotate180 ? "rotate-180" : ""}`}
                  />
                </div>

                <div className="w-full md:w-2/5 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
                  <div className="flex flex-col gap-3">
                    <span className="w-fit px-2.5 py-1 rounded-full bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40 text-xs font-mono font-bold">
                      {modalPhoto.period}
                    </span>
                    <h2 className="text-2xl font-outfit font-black text-[#FDF8F0] leading-tight">
                      {modalPhoto.title}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#FF6B00]">
                      <MapPin size={12} />
                      <span>{modalPhoto.location}</span>
                    </div>
                    <p className="text-sm text-[#FDF8F0]/85 font-sans leading-relaxed pt-2">
                      {modalPhoto.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-3">
                      {modalPhoto.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#1C121E] text-[#FDF8F0]/80 border border-[#FDF8F0]/15"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <footer className="border-t border-[#FDF8F0]/15 pt-8 flex items-center justify-between text-xs font-mono text-[#FDF8F0]/60">
            <span>&copy; {new Date().getFullYear()} Bryan Yogie Saputra</span>
            <Link href="/projects" className="text-[#FF6B00] hover:underline font-bold">
              Explore Projects ↗
            </Link>
          </footer>
        </main>
      </div>
    </PageTransition>
  );
}
