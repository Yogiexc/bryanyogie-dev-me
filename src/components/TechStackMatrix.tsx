"use client";

import SpotlightCard from "@/components/reactbits/SpotlightCard";

const stackGroups = [
  {
    label: "Frontend & UI",
    items: [
      { name: "Next.js", slug: "nextdotjs" },
      { name: "React", slug: "react" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "Framer Motion", slug: "framer" },
      { name: "Flutter", slug: "flutter" },
    ],
  },
  {
    label: "Backend & Database",
    items: [
      { name: "NestJS", slug: "nestjs" },
      { name: "Node.js", slug: "nodedotjs" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Prisma", slug: "prisma" },
      { name: "MySQL", slug: "mysql" },
      { name: "FastAPI", slug: "fastapi" },
    ],
  },
  {
    label: "Network & Systems",
    items: [
      { name: "MikroTik", slug: "mikrotik" },
      { name: "Go", slug: "go" },
      { name: "Python", slug: "python" },
      { name: "Linux", slug: "linux" },
      { name: "Docker", slug: "docker" },
      { name: "Git", slug: "git" },
    ],
  },
];

export default function TechStackMatrix() {
  return (
    <SpotlightCard className="p-6 flex flex-col justify-between gap-5 h-full">
      <div className="flex items-center justify-between border-b border-[#FDF8F0]/10 pb-3">
        <span className="text-xs font-mono font-bold text-[#FF6B00] uppercase tracking-widest">
          Core Tech Stack
        </span>
        <span className="text-[11px] font-mono text-[#FDF8F0]/50">
          Production &amp; Lab
        </span>
      </div>

      <div className="flex flex-col gap-5">
        {stackGroups.map((group) => (
          <div key={group.label} className="flex flex-col gap-2.5">
            <span className="text-[11px] font-mono text-[#FDF8F0]/60 font-semibold">
              {group.label}
            </span>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map((tech) => (
                <div
                  key={tech.name}
                  title={tech.name}
                  className="group/icon flex items-center gap-2 px-3 py-2 rounded-xl bg-[#150D17] border border-[#FDF8F0]/10 hover:border-[#FF6B00]/60 transition-all"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://cdn.simpleicons.org/${tech.slug}/FDF8F0`}
                    alt={tech.name}
                    width={16}
                    height={16}
                    loading="lazy"
                    className="w-4 h-4 opacity-80 group-hover/icon:opacity-100 transition-opacity"
                  />
                  <span className="text-[11px] font-mono text-[#FDF8F0]/75 group-hover/icon:text-[#FF6B00] transition-colors">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SpotlightCard>
  );
}
