import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Radio, Mic, Trophy, Calendar, Sparkles } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, SpotifyIcon } from './Icons';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const gravTimeline = [
  {
    year: '2024',
    event: "GRAVITAS '24",
    role: 'Volunteer',
    color: 'border-slate-500/40 bg-slate-900/40',
    badge: 'bg-slate-700/60 text-slate-300',
    dot: 'bg-slate-400',
    desc: "Stepped onto the ground of Gravitas — VIT's flagship international techno-management carnival — as a volunteer. Managed venue coordination, high-volume student crowds, and logistics across multi-track technical workshops and hackathons.",
  },
  {
    year: '2025',
    event: "GRAVITAS '25",
    role: 'Coordinator',
    color: 'border-blue-500/40 bg-blue-950/30',
    badge: 'bg-blue-600/40 text-blue-200 border border-blue-500/40',
    dot: 'bg-blue-400',
    desc: 'Promoted to Coordinator, taking end-to-end ownership of scheduling, external speaker logistics, stage synchronization, and contingency operations for premier technical competitions with hundreds of participants.',
  },
  {
    year: '2026',
    event: "GRAVITAS '26",
    role: 'Manager',
    color: 'border-cyan-400/50 bg-cyan-950/30',
    badge: 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50 shadow-[0_0_12px_rgba(0,240,255,0.3)]',
    dot: 'bg-cyan-400',
    desc: "Elevated to Manager — directing core verticals of Gravitas 2026. Leading teams of coordinators and volunteers, orchestrating cross-functional workflows, budgeting, and delivering India's premier tech fest with zero-failure execution.",
    image: '/assets/images/personal/gravitas-26.jpg',
  },
];

export default function ChapterPersonal() {
  const [isOnAir, setIsOnAir] = useState(() => {
    const now = new Date();
    const day = now.getDay(); // 0 is Sun, 1 is Mon, 5 is Fri, 6 is Sat
    const hours = now.getHours();
    return day >= 1 && day <= 5 && hours >= 9 && hours < 18;
  });

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hours = now.getHours();
      setIsOnAir(day >= 1 && day <= 5 && hours >= 9 && hours < 18);
    };
    const timer = setInterval(updateStatus, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="personal"
      className="relative min-h-screen py-20 sm:py-24 px-4 max-w-6xl mx-auto z-10 w-full overflow-hidden"
    >
      {/* Chapter Marker Header */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-widest mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>CHAPTER 03 // CAMPUS ACHIEVEMENTS & MEDIA</span>
        </div>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-mono">
          Leadership, Mic & Stage
        </h2>
        <p className="mt-2 text-slate-400 max-w-2xl text-xs sm:text-base font-sans px-2">
          Beyond lines of code — where broadcast engineering booths, street mic interviews, and major university leadership shaped my communication and high-pressure execution.
        </p>
      </div>

      {/* ── SECTION 1: VIT Community Radio ── */}
      <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mb-16 sm:mb-20">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono tracking-widest mb-6">
          <Radio className="w-4 h-4 animate-pulse" />
          <span>VIT COMMUNITY RADIO // 90.8 MHz</span>
        </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Description */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div className="glass-panel p-5 sm:p-7 rounded-2xl border border-cyan-500/25 relative overflow-hidden h-full flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-2xl pointer-events-none" />

                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-4 border-b border-cyan-500/20 pb-2">
                        <Mic className="w-3.5 h-3.5" />
                        <span>ADVISORY MEMBER & FORMER VICE CHAIRPERSON</span>
                      </div>

                        <div className="space-y-3.5 text-slate-300 text-xs sm:text-sm leading-relaxed">
                          <p>
                            VIT Community Radio <strong className="text-cyan-300">90.8 MHz</strong> is an authorized campus broadcast station broadcasting across Vellore and streaming online to thousands of listeners. Serving as <strong className="text-white">Advisory Member and Former Vice Chairperson</strong>, I drove broadcast console engineering, studio management, and multi-RJ program coordination.
                          </p>
                          <p>
                            Operating live audio consoles demands instant composure: balancing decibel gains, routing inputs seamlessly between callers and live tracks, and troubleshooting on-the-fly with zero dead air. When thousands listen in real-time, there is no rollback button — a discipline that directly elevates how I architect reliable software systems.
                          </p>
                        </div>
                      </div>

                      {/* Social Media Handles */}
                        <div className="mt-6 pt-4 border-t border-cyan-500/20">
                          <div className="text-[11px] font-mono text-slate-400 mb-2.5 tracking-wider flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-cyan-400" />
                            <span>OFFICIAL RADIO HANDLES — @vitradio</span>
                          </div>
                          <div className="flex flex-wrap gap-2.5">
                            <a
                              href="https://www.instagram.com/vitradio"
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-pink-950/40 border border-pink-500/30 text-pink-300 hover:border-pink-400 hover:bg-pink-900/40 transition-all text-xs font-mono shadow-[0_0_10px_rgba(236,72,153,0.15)]"
                            >
                              <InstagramIcon className="w-3.5 h-3.5" />
                              <span>@vitradio</span>
                            </a>
                            <a
                              href="https://www.youtube.com/@vitradio"
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-500/30 text-red-300 hover:border-red-400 hover:bg-red-900/40 transition-all text-xs font-mono shadow-[0_0_10px_rgba(239,68,68,0.15)]"
                            >
                              <YoutubeIcon className="w-3.5 h-3.5" />
                              <span>YouTube</span>
                            </a>
                            <a
                              href="https://open.spotify.com/show/vitradio"
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-900/40 transition-all text-xs font-mono shadow-[0_0_10px_rgba(16,185,129,0.15)]"
                            >
                              <SpotifyIcon className="w-3.5 h-3.5" />
                              <span>Spotify</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                            {/* Right: Radio Photos & Scheduled On Air Badge */}
                            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                                <motion.div
                                  {...fadeUp}
                                  transition={{ delay: 0.1 }}
                                  className="glass-panel rounded-2xl overflow-hidden border border-cyan-500/25 group relative flex flex-col min-h-[200px]"
                                >
                                  <div className="relative flex-1 w-full overflow-hidden bg-slate-900">
                                    <img
                                      src="/assets/images/personal/radio-editing-1.jpg"
                                      alt="Sooriya Moorthy (RJ Somu) operating broadcast console at VIT Community Radio 90.8 MHz"
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-all duration-700"
                                      onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#040813] via-transparent to-transparent opacity-70" />
                                    <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#00f0ff] animate-scanline" />
                                    <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-black/80 backdrop-blur-md rounded text-[10px] font-mono text-cyan-300 border border-cyan-500/30">
                                      CONSOLE EDITING
                                    </div>
                                  </div>
                          </motion.div>

                                <motion.div
                                  {...fadeUp}
                                  transition={{ delay: 0.15 }}
                                  className="glass-panel rounded-2xl overflow-hidden border border-cyan-500/25 group relative flex flex-col min-h-[200px]"
                                >
                                  <div className="relative flex-1 w-full overflow-hidden bg-slate-900">
                                    <img
                                      src="/assets/images/personal/radio-editing-2.jpg"
                                      alt="Sooriya Moorthy managing live studio broadcast operations at VIT Community Radio 90.8 MHz"
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-all duration-700"
                                      onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#040813] via-transparent to-transparent opacity-70" />
                                    <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#00f0ff] animate-scanline" style={{ animationDelay: '0.5s' }} />
                                    <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-black/80 backdrop-blur-md rounded text-[10px] font-mono text-cyan-300 border border-cyan-500/30">
                                      BROADCAST OPS
                                    </div>
                                  </div>
                      </motion.div>
                    </div>

                        {/* Live Status Badge - Glowing ONLY Mon-Fri 9AM-6PM */}
                        <div className={`p-3.5 rounded-xl border flex items-center justify-between transition-all duration-300 ${isOnAir
                            ? 'glass-panel border-red-500/40 bg-red-950/25 shadow-[0_0_20px_rgba(239,68,68,0.25)]'
                            : 'glass-panel border-slate-800 bg-slate-900/60 text-slate-400'
                          }`}>
                          <div className="flex items-center gap-2.5 text-xs font-mono">
                            {isOnAir ? (
                              <>
                                <span className="relative flex h-3 w-3 shrink-0">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 shadow-[0_0_10px_#ef4444]"></span>
                                </span>
                                <span className="font-bold text-red-300 tracking-wider">ON AIR // 90.8 MHz BROADCAST (LIVE)</span>
                              </>
                            ) : (
                              <>
                                <span className="w-2.5 h-2.5 rounded-full bg-slate-600 shrink-0" />
                                <span className="font-medium text-slate-400">STANDBY // AIRTIME: MON–FRI 9:00 AM – 6:00 PM</span>
                              </>
                            )}
                          </div>
                          <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${isOnAir
                              ? 'bg-red-900/40 border-red-500/40 text-red-200'
                              : 'bg-slate-950 border-slate-800 text-slate-500'
                            }`}>
                            VIT RADIO
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* ── SECTION 2: Campus Quiz Show ── */}
                  <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="mb-16 sm:mb-20">
                    <div className="flex items-center gap-2 text-purple-400 text-xs font-mono tracking-widest mb-6">
                      <Mic className="w-4 h-4" />
                      <span>CAMPUS SHOWCASE // CAMPUS QUIZ! CAN U ANSWER THIS?</span>
                    </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        {/* Quiz Photo - Balanced 50% width and full matched height */}
                        <motion.div
                          {...fadeUp}
                          transition={{ delay: 0.1 }}
                          className="lg:col-span-6 glass-panel rounded-2xl overflow-hidden border border-purple-500/30 group relative flex flex-col min-h-[340px]"
                        >
                            <div className="relative flex-1 w-full overflow-hidden bg-slate-900">
                              <img
                                src="/assets/images/personal/campus-quiz.jpg"
                                alt="RJ Somu (Sooriya Moorthy) hosting Campus Quiz Can U Answer This vox pop show at VIT Vellore"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#040813] via-transparent to-transparent opacity-60" />
                              <div className="absolute top-3 left-3 px-2 py-1 bg-purple-900/80 backdrop-blur-md rounded border border-purple-400/40 text-[10px] font-mono text-purple-200">
                                VOX POP // STREET MIC
                              </div>
                                <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-md rounded p-3 border border-purple-500/30">
                                  <div className="text-xs font-mono font-bold text-purple-300">CAMPUS QUIZ ! CAN U ANSWER THIS ?</div>
                                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">VIT Community Radio 90.8 MHz • Host: RJ SOMU</div>
                                </div>
                              </div>
                            </motion.div>

                                {/* Quiz Description - Balanced 50% width */}
                                <div className="lg:col-span-6 flex flex-col justify-between">
                                  <div className="glass-panel p-5 sm:p-7 rounded-2xl border border-purple-500/25 relative overflow-hidden h-full flex flex-col justify-between">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-2xl pointer-events-none" />

                                    <div>
                                      <h3 className="text-lg sm:text-xl font-bold font-mono text-white mb-1">
                                        Campus Quiz ! <span className="text-purple-400">Can U Answer This ?</span>
                                      </h3>
                                      <div className="text-[11px] font-mono text-purple-300 mb-4 flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                                        <span>HOSTED BY RJ SOMU // VIT COMMUNITY RADIO 90.8 MHz</span>
                                      </div>

                                        <div className="space-y-3 text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                                          <p>
                                            As an RJ at VIT Community Radio, I ideated and hosted the campus-wide hit show <strong className="text-white">"Campus Quiz ! Can U Answer This ?"</strong>. Instead of staying confined inside the studio recording booth, we took the radio outside to where the action was.
                                          </p>
                                          <p>
                                            The centerpiece of the show was an energetic <strong className="text-purple-300 font-semibold">vox pop format</strong> (voice of the people) — walking up to random students chilling between lectures and firing unexpected trivia, rapid-fire brain teasers, and fun logic puzzles.
                                          </p>
                                          <p>
                                            The unpredictable reactions, quick-witted banter, and spontaneous competitive rivalries made every episode intensely entertaining, honing my ability to improvise instantly and command an audience under dynamic live conditions.
                                          </p>
                                        </div>
                                      </div>

                                        <div className="mt-5 pt-4 border-t border-purple-500/20 grid grid-cols-3 gap-2 text-center">
                                          {[
                                            { label: 'SHOW FORMAT', value: 'VOX POP' },
                                            { label: 'HOST IDENTITY', value: 'RJ SOMU' },
                                            { label: 'CAMPUS REACH', value: '90.8 MHz' },
                                          ].map((item) => (
                                            <div key={item.label} className="p-2 rounded-lg bg-purple-950/40 border border-purple-500/20">
                                              <div className="text-purple-300 font-mono font-bold text-xs">{item.value}</div>
                                              <div className="text-slate-500 text-[10px] font-mono mt-0.5">{item.label}</div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>

                                {/* ── SECTION 3: Gravitas Timeline ── */}
                                <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.2 }}>
                                  <div className="flex items-center gap-2 text-amber-400 text-xs font-mono tracking-widest mb-6">
                                    <Trophy className="w-4 h-4" />
                                    <span>GRAVITAS TECH FEST // 3-YEAR LEADERSHIP TRAJECTORY</span>
                                  </div>

                                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                                        {/* Timeline Cards - Balanced 50% */}
                                        <div className="lg:col-span-6 flex flex-col justify-between space-y-4 relative">
                                          {/* Vertical connector line */}
                                          <div className="absolute left-4 top-6 bottom-16 w-0.5 bg-gradient-to-b from-slate-600 via-blue-500 to-cyan-400 hidden sm:block" />

                                              <div className="space-y-3.5">
                                                {gravTimeline.map((item, idx) => (
                                                  <motion.div
                                                    key={item.year}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: idx * 0.12 }}
                                                    className={`relative pl-0 sm:pl-10 glass-panel p-4 rounded-xl border ${item.color} transition-all hover:-translate-y-0.5`}
                                                  >
                                                    {/* Timeline node */}
                                                    <div className={`absolute left-2.5 top-5 w-3 h-3 rounded-full ${item.dot} border-2 border-[#030611] shadow-[0_0_8px_rgba(0,240,255,0.5)] hidden sm:block`} />

                                                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                                          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                                                            <Calendar className="w-3.5 h-3.5" />
                                                            {item.year}
                                                          </div>
                                                          <span className="text-slate-600">•</span>
                                                          <span className="text-xs font-mono font-bold text-white">{item.event}</span>
                                                          <span className={`ml-auto px-2 py-0.5 rounded text-[10px] font-mono font-bold ${item.badge}`}>
                                                            {item.role.toUpperCase()}
                                                          </span>
                                                        </div>
                                                <p className="text-xs text-slate-300 leading-relaxed font-sans">{item.desc}</p>
                                            </motion.div>
                                          ))}
                                        </div>

                                          {/* Trajectory Badge - Appreciating the True Gravitas */}
                                          <div className="glass-panel p-3.5 sm:p-4 rounded-xl border border-amber-500/35 bg-gradient-to-r from-amber-950/30 via-slate-900/60 to-cyan-950/30 flex items-start sm:items-center gap-3 text-xs font-mono text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                                            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0 mt-0.5 sm:mt-0">
                                              <Trophy className="w-4 h-4" />
                                            </div>
                                            <div className="min-w-0">
                                              <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest block mb-0.5">
                                                LEADERSHIP ASCENT // GRAVITAS TECH FEST
                                              </span>
                                              <span className="text-white font-semibold text-xs leading-relaxed block">
                                                Ascending from Ground-Zero Logistics to Executive Command: A 3-year leadership trajectory steering Gravitas — India's premier university techno-management carnival (Volunteer '24 → Coordinator '25 → Executive Manager '26).
                                              </span>
                                            </div>
                                          </div>
                                        </div>

                                        {/* Gravitas 26 Photo - Balanced 50% width and full matched height */}
                                        <motion.div
                                          {...fadeUp}
                                          transition={{ delay: 0.2 }}
                                          className="lg:col-span-6 glass-panel rounded-2xl overflow-hidden border border-cyan-400/40 group relative flex flex-col min-h-[380px]"
                                        >
                                            <div className="relative flex-1 w-full overflow-hidden bg-slate-900">
                                              <img
                                                src="/assets/images/personal/gravitas-26.jpg"
                                                alt="Sooriya Moorthy serving as Manager at Gravitas 2026 VIT Vellore Tech Fest"
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                                              />
                                              <div className="absolute inset-0 bg-gradient-to-t from-[#040813] via-transparent to-transparent opacity-60" />
                                              <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#00f0ff] animate-scanline" />

                                              <div className="absolute top-3 left-3 px-2 py-1 bg-black/75 backdrop-blur-md rounded border border-cyan-500/40 text-[10px] font-mono text-cyan-300">
                                                GRAVITAS '26 — EXECUTIVE MANAGER
                                              </div>
                                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-slate-300 bg-black/70 backdrop-blur-md p-2.5 rounded border border-slate-800">
                                                  <span>VIT VELLORE // TECH FEST</span>
                                                  <span className="text-cyan-400 font-bold">APEX EXECUTIVE ROLE</span>
                                                </div>
                                              </div>
                                            </motion.div>
                                          </div>
                                        </motion.div>
                                      </section>
                                      );
}
