import { motion } from 'framer-motion';
import { ArrowRight, FileText, LayoutGrid, Cpu, Zap } from 'lucide-react';
import { ShimmerButton } from '@/components/ShimmerButton';

export function HeroSection() {
  return (
    <section className="relative min-h-screen pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 overflow-hidden bg-transparent">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-8 items-center min-h-[calc(100vh-140px)] sm:min-h-[calc(100vh-160px)]">
          {/* Left content */}
          <div
            className="space-y-8"
            style={{ transform: 'translateY(-50px)' }}
          >
            {/* Version badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue/10 text-blue text-xs font-medium rounded-full border border-blue/20">
                <span className="w-1.5 h-1.5 rounded-full bg-blue animate-pulse" />
                NEW VERSION 2.0
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] text-white leading-[1.1]"
                style={{ fontFamily: "'Hedvig Letters Serif', serif" }}
              >
                TuGraph DB
              </h1>
              
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base text-zinc-400 max-w-md leading-relaxed"
            >
              Single instance deployment, open source and free, simple and fast, ideal for small and medium-sized projects.
            </motion.p>

            {/* CTA Buttons + line (same width as buttons), position unchanged */}
            <div className="w-fit">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap gap-4"
              >
                <motion.div
                  whileHover={{ scale: 1.04, y: -3 }}
                  whileTap={{ scale: 0.97, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.7 }}
                >
                  <ShimmerButton
                    className="flex items-center gap-2 px-6 py-3 text-sm font-medium"
                    background="rgba(24,24,27,0.9)"
                    borderRadius="999px"
                  >
                    Start the experience
                    <ArrowRight className="w-4 h-4" />
                  </ShimmerButton>
                </motion.div>
                {/* Documentation - outline button with matching spring interaction */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04, y: -3 }}
                  whileTap={{ scale: 0.97, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.7 }}
                  className="flex items-center gap-2 px-6 py-3 bg-transparent text-white text-sm font-medium rounded-full border border-zinc-700"
                >
                  <FileText className="w-4 h-4" />
                  Documentation
                </motion.button>
              </motion.div>
            </div>
          </div>

          {/* Right content - Floating Cards */}
          <div className="relative min-h-[400px] h-[500px] lg:h-[600px] -translate-x-4 lg:-translate-x-10">
            {/* Three pill-shaped orbits beneath cards, above glass layer */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[-40px] h-[340px] lg:h-[400px] flex justify-center">
              <svg
                className="h-full w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[520px] overflow-visible"
                viewBox="0 0 520 260"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g transform="translate(50 -40) rotate(45 260 130) scale(-1 1) translate(-520 0)">
                  {[
                    { offsetY: -280 },
                    { offsetY: 0 },
                    { offsetY: 280 },
                  ].map(({ offsetY }, idx) => {
                    const cx = 260;
                    const cy = 130 + offsetY;

                    // Explicit sizes per pill, kept centered on the same axis
                    const w = idx === 1 ? 800 : 400;
                    const h = idx === 1 ? 200 : 160;
                    const x = cx - w / 2;
                    const y = cy - h / 2;

                    return (
                      <g key={idx}>
                        {/* Base pill outline */}
                        <rect
                          className="hero-ellipse-ring"
                          x={x}
                          y={y}
                          width={w}
                          height={h}
                          rx={h / 2}
                          ry={h / 2}
                          pathLength={100}
                        />
                        {/* Three glowing segments orbiting around the pill */}
                        {Array.from({ length: 3 }).map((_, i) => (
                          <rect
                            key={i}
                            className="hero-ellipse-glow"
                            x={x}
                            y={y}
                            width={w}
                            height={h}
                            rx={h / 2}
                            ry={h / 2}
                            pathLength={100}
                            style={{
                              // 8s 一圈，3 条等分：用负 delay 做相位错开
                              animationDelay: `${-(8 / 3) * i}s`,
                            }}
                          />
                        ))}
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
            {/* Card 1 - DELIVER (Top Right) */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-[5%] w-[160px] sm:w-[200px] lg:right-[80px] lg:w-[220px]"
            >
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="p-4 rounded-2xl border border-zinc-700/50 shadow-xl"
                style={{
                  background: 'rgba(25, 25, 30, 0.7)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-zinc-700/50">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-zinc-700/50 text-zinc-400 text-xs rounded">03</span>
                    <span className="text-sm font-medium text-white">DELIVER</span>
                  </div>
                  <LayoutGrid className="w-4 h-4 text-zinc-500" />
                </div>
                
                {/* Content */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: '#0FB981' }}
                    />
                    <span className="text-sm text-zinc-300">Endpoint Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">Latency</span>
                    <span 
                      className="text-sm font-medium"
                      style={{ color: '#0FB981' }}
                    >
                      12ms
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 2 - TRANSFORM (Middle Right) */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-[140px] sm:top-[160px] right-[10%] sm:right-[12%] lg:top-[180px] lg:right-[140px] w-[180px] sm:w-[210px] lg:w-[240px]"
            >
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="p-4 rounded-2xl border border-zinc-700/50 shadow-xl"
                style={{
                  background: 'rgba(25, 25, 30, 0.7)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-zinc-700/50">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-zinc-700/50 text-zinc-400 text-xs rounded">02</span>
                    <span className="text-sm font-medium text-white">TRANSFORM</span>
                  </div>
                  <Cpu className="w-4 h-4 text-zinc-500" />
                </div>
                
                {/* Code Block */}
                <div 
                  className="rounded-xl p-3 font-mono text-xs"
                  style={{ background: 'rgba(15, 15, 20, 0.9)' }}
                >
                  <div className="flex gap-1.5 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-500/80" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                    <div className="w-2 h-2 rounded-full bg-green-500/80" />
                  </div>
                  <p>
                    <span style={{ color: '#BE82FA' }}>SELECT</span>
                    <span className="text-zinc-300"> * </span>
                    <span style={{ color: '#BE82FA' }}>FROM</span>
                    <span className="text-zinc-300"> stream </span>
                    <span style={{ color: '#BE82FA' }}>WHERE</span>
                  </p>
                  <p className="text-zinc-300">
                    val <span className="text-zinc-500">{'>'}</span>{' '}
                    <span className="text-zinc-400">0.95</span>
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 3 - INGEST (Bottom Right) */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-[300px] sm:top-[340px] right-[5%] sm:right-[8%] lg:top-[380px] lg:right-[100px] w-[160px] sm:w-[200px] lg:w-[220px]"
            >
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="p-4 rounded-2xl border border-zinc-700/50 shadow-xl"
                style={{
                  background: 'rgba(25, 25, 30, 0.7)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-zinc-700/50">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-zinc-700/50 text-zinc-400 text-xs rounded">01</span>
                    <span className="text-sm font-medium text-white">INGEST</span>
                  </div>
                  <Zap className="w-4 h-4 text-zinc-500" />
                </div>
                
                {/* Content */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded bg-orange-500/20 flex items-center justify-center">
                        <span className="text-xs text-orange-400">K</span>
                      </div>
                      <span className="text-sm text-zinc-300">Kafka</span>
                    </div>
                    <span 
                      className="px-2 py-0.5 text-xs rounded-full border"
                      style={{ 
                        backgroundColor: 'rgba(15, 185, 129, 0.15)',
                        color: '#0FB981',
                        borderColor: 'rgba(15, 185, 129, 0.3)'
                      }}
                    >
                      Live
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded bg-blue-500/20 flex items-center justify-center">
                        <svg className="w-3 h-3 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <ellipse cx="12" cy="5" rx="9" ry="3" />
                          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
                        </svg>
                      </div>
                      <span className="text-sm text-zinc-300">Postgres</span>
                    </div>
                    <span className="text-xs text-zinc-500">Syncing</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
