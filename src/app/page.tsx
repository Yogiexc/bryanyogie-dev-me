"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import PageTransition from "@/components/PageTransition";
import TechStackMatrix from "@/components/TechStackMatrix";
import FloatingProjectList from "@/components/FloatingProjectList";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import TiltedCard from "@/components/reactbits/TiltedCard";
import { ArrowUpRight, FolderGit2, Award, Mail, GraduationCap, Network, Code2, Server } from "lucide-react";

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-[#1C121E] text-[#FDF8F0] selection:bg-[#FF6B00] selection:text-white antialiased relative overflow-hidden">
        
        {/* Subtle Aurora Glow Background */}
        <div className="pointer-events-none absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-[#FF6B00]/12 blur-[180px] rounded-full -z-10" />
        <div className="pointer-events-none absolute top-[50%] right-[-15%] w-[600px] h-[500px] bg-[#FF6B00]/6 blur-[180px] rounded-full -z-10" />

        {/* Untouched Modern Hamburger Header */}
        <SiteHeader />

        <main className="max-w-6xl mx-auto px-6 md:px-12 pt-36 pb-28 flex flex-col gap-24">
          
          {/* 1. HERO: MODERN BLUR-REVEAL + BENTO PROFILE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8 flex flex-col gap-6"
            >
              <div className="inline-flex items-center gap-2.5 w-fit px-3.5 py-1.5 rounded-full bg-[#2D1D31]/80 border border-[#FDF8F0]/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-ping" />
                <span className="text-[11px] font-mono font-bold tracking-widest text-[#FF6B00] uppercase">
                  Open for Internship 2026 • Surakarta, ID
                </span>
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-outfit font-black tracking-tighter text-[#FDF8F0] leading-[0.98]">
                Bryan Yogie <br />
                <span className="text-[#FF6B00]">
                  Saputra.
                </span>
              </h1>

              <p className="text-lg sm:text-2xl font-outfit font-bold text-[#FDF8F0]">
                Fullstack developer with grounded{" "}
                <span className="text-[#FF6B00]">network engineering roots.</span>
              </p>

              <p className="text-sm sm:text-base text-[#FDF8F0]/75 font-sans leading-relaxed max-w-2xl">
                Informatics Engineering student at Universitas Sebelas Maret (UNS). Three years in vocational network engineering (SMK TKJ) gave me a hands-on intuition for packet flows, VLANs, and server hardware before touching high-level code. Now I engineer scalable web monorepos with Next.js &amp; NestJS, alongside quantitative Python automation.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="mailto:bryanyogie@student.uns.ac.id"
                  title="Email"
                  aria-label="Email"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6B00] text-white font-mono text-xs font-bold hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/25 hover:-translate-y-0.5"
                >
                  <Mail size={15} />
                  <span>Get in Touch</span>
                </a>
                <a
                  href="https://wa.me/6285876941979"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="WhatsApp"
                  aria-label="WhatsApp"
                  className="p-2.5 rounded-full bg-[#2D1D31]/80 text-[#FDF8F0] hover:text-[#FF6B00] border border-[#FDF8F0]/15 hover:border-[#FF6B00]/50 transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/bryanyogiesaputra/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-full bg-[#2D1D31]/80 text-[#FDF8F0] hover:text-[#FF6B00] border border-[#FDF8F0]/15 hover:border-[#FF6B00]/50 transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a
                  href="https://github.com/Yogiexc"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  aria-label="GitHub"
                  className="p-2.5 rounded-full bg-[#2D1D31]/80 text-[#FDF8F0] hover:text-[#FF6B00] border border-[#FDF8F0]/15 hover:border-[#FF6B00]/50 transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                </a>
                <a
                  href="https://www.instagram.com/yogiexct"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram"
                  aria-label="Instagram"
                  className="p-2.5 rounded-full bg-[#2D1D31]/80 text-[#FDF8F0] hover:text-[#FF6B00] border border-[#FDF8F0]/15 hover:border-[#FF6B00]/50 transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a
                  href="https://www.youtube.com/@bryanyogiexc"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="YouTube"
                  aria-label="YouTube"
                  className="p-2.5 rounded-full bg-[#2D1D31]/80 text-[#FDF8F0] hover:text-[#FF6B00] border border-[#FDF8F0]/15 hover:border-[#FF6B00]/50 transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6Z"/></svg>
                </a>
                <a
                  href="https://lynk.id/yogiexc"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Lynk.id"
                  aria-label="Lynk.id"
                  className="p-2.5 rounded-full bg-[#2D1D31]/80 text-[#FDF8F0] hover:text-[#FF6B00] border border-[#FDF8F0]/15 hover:border-[#FF6B00]/50 transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                </a>
              </div>
            </motion.div>

            {/* Right: 3D Tilted Profile Card + Quick Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-4 flex flex-col gap-4"
            >
              <TiltedCard maxTilt={10} scale={1.02}>
                <SpotlightCard className="p-4 bg-[#2D1D31]/60 backdrop-blur-xl border-[#FDF8F0]/15">
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#150D17]">
                    <Image
                      src="/image/profil.webp"
                      alt="Bryan Yogie Saputra"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 350px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#150D17]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[#FDF8F0] font-bold">BYS // UNS</span>
                      <span className="text-[#FF6B00]">AVAILABLE</span>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltedCard>

              <div className="grid grid-cols-3 gap-2.5 text-center font-mono">
                <div className="p-3 rounded-2xl bg-[#2D1D31]/50 border border-[#FDF8F0]/10">
                  <div className="text-lg font-outfit font-black text-[#FF6B00]">20+</div>
                  <div className="text-[10px] text-[#FDF8F0]/60">Repos</div>
                </div>
                <div className="p-3 rounded-2xl bg-[#2D1D31]/50 border border-[#FDF8F0]/10">
                  <div className="text-lg font-outfit font-black text-[#FF6B00]">9</div>
                  <div className="text-[10px] text-[#FDF8F0]/60">Certs</div>
                </div>
                <div className="p-3 rounded-2xl bg-[#2D1D31]/50 border border-[#FDF8F0]/10">
                  <div className="text-lg font-outfit font-black text-[#FF6B00]">3+ Yrs</div>
                  <div className="text-[10px] text-[#FDF8F0]/60">TKJ Roots</div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* 2. MAGIC BENTO: LIVE TELEMETRY + 3 PILLARS */}
          <section className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-[#FDF8F0]/10 pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF6B00]">
                Engineering Core &amp; Telemetry
              </span>
              <span className="text-xs font-mono text-[#FDF8F0]/50">
                Hardware to Cloud
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7">
                <TechStackMatrix />
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                {[
                  {
                    icon: Network,
                    title: "Network Infrastructure",
                    desc: "MikroTik RouterOS, VLAN trunks, structured cabling & packet diagnostics.",
                  },
                  {
                    icon: Code2,
                    title: "Fullstack TypeScript",
                    desc: "Next.js App Router, NestJS REST APIs, Prisma ORM & PostgreSQL.",
                  },
                  {
                    icon: Server,
                    title: "Systems & Quant",
                    desc: "Go worker pools, Python MetaTrader 5 execution bots & Telegram telemetry.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <SpotlightCard key={item.title} className="p-4 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-sm font-outfit font-bold text-[#FDF8F0]">{item.title}</h3>
                        <p className="text-xs text-[#FDF8F0]/70 font-sans leading-relaxed">{item.desc}</p>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. INTERACTIVE FLOATING PROJECT SHOWCASE */}
          <section className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-[#FDF8F0]/10 pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF6B00]">
                Selected Production Work
              </span>
              <Link
                href="/projects"
                className="text-xs font-mono text-[#FF6B00] hover:underline inline-flex items-center gap-1.5 font-bold"
              >
                <FolderGit2 size={13} />
                <span>All 20+ Repositories ↗</span>
              </Link>
            </div>

            <FloatingProjectList />
          </section>

          {/* 4. ACADEMIC & FIELD MILESTONES */}
          <section className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-[#FDF8F0]/10 pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF6B00]">
                Academic &amp; Field Milestones
              </span>
              <div className="flex items-center gap-4 text-xs font-mono text-[#FF6B00]">
                <Link href="/certificates" className="hover:underline inline-flex items-center gap-1 font-bold">
                  <Award size={13} />
                  <span>Certificates (9) ↗</span>
                </Link>
                <Link href="/journey" className="hover:underline inline-flex items-center gap-1 font-bold">
                  <GraduationCap size={13} />
                  <span>Photo Journey (14) ↗</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SpotlightCard className="p-6 flex flex-col gap-2">
                <span className="text-xs font-mono text-[#FF6B00] font-bold">2023 - PRESENT // HIGHER EDUCATION</span>
                <h3 className="text-xl font-outfit font-bold text-[#FDF8F0]">Diploma 3 Informatics Engineering</h3>
                <span className="text-xs font-mono text-[#FDF8F0]/60">Universitas Sebelas Maret (UNS), Surakarta</span>
                <p className="text-xs text-[#FDF8F0]/75 font-sans leading-relaxed pt-1">
                  Focusing on fullstack architectures, relational schema optimizations, and algorithm design.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6 flex flex-col gap-2">
                <span className="text-xs font-mono text-[#FDF8F0]/50 font-bold">GRADUATED // VOCATIONAL FOUNDATION</span>
                <h3 className="text-xl font-outfit font-bold text-[#FDF8F0]">Computer &amp; Network Engineering (TKJ)</h3>
                <span className="text-xs font-mono text-[#FDF8F0]/60">SMK Vocational High School</span>
                <p className="text-xs text-[#FDF8F0]/75 font-sans leading-relaxed pt-1">
                  Three years configuring physical patch panels, crimping cables, MikroTik routers, and server racks.
                </p>
              </SpotlightCard>
            </div>
          </section>

          {/* 5. FOOTER */}
          <footer className="border-t border-[#FDF8F0]/15 pt-10 pb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#FDF8F0]/60">
            <div>
              <span>&copy; {new Date().getFullYear()} Bryan Yogie Saputra</span>
            </div>
            <div className="flex items-center gap-5">
              <a href="mailto:bryanyogie@student.uns.ac.id" className="hover:text-[#FF6B00] transition-colors">Email</a>
              <a href="https://wa.me/6285876941979" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors">WhatsApp</a>
              <a href="https://www.linkedin.com/in/bryanyogiesaputra/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors">LinkedIn</a>
              <a href="https://github.com/Yogiexc" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors">GitHub</a>
              <Link href="/projects" className="text-[#FF6B00] hover:underline font-bold">Projects</Link>
              <Link href="/journey" className="text-[#FF6B00] hover:underline font-bold">Journey</Link>
            </div>
          </footer>

        </main>
      </div>
    </PageTransition>
  );
}
