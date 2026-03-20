import { motion } from 'framer-motion';

const cardShell =
  'h-full min-h-0 flex flex-col rounded-2xl border border-zinc-800/50 relative overflow-hidden lg:h-[320px]';
const cardBg = {
  background: 'rgba(18, 19, 23, 0.9)',
} as const;

export function ClusteringSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-transparent">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] text-white mb-6 leading-[1.1]"
            style={{ fontFamily: "'PP Editorial New', 'Hedvig Letters Serif', serif" }}
          >
            OVERVIEW
          </h2>
          <p className="text-base text-zinc-400 leading-relaxed">
            TuGraph, by Ant Group and Tsinghua University, is a graph system for large-scale, low-latency analysis. It powers financial risk control and fraud detection, supports 300+ applications, and runs on a distributed, highly reliable architecture.
          </p>
        </motion.div>

        {/* 2×2 grid: row1 5:3, row2 3:5; equal row heights → all cards same height */}
        <div
          className="grid grid-cols-1 md:grid-cols-8 gap-6 md:min-h-[285px] md:[grid-template-rows:minmax(0,1fr)_minmax(0,1fr)]"
        >
          {/* Top row — 5 : 3 */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className={`${cardShell} md:col-span-5 md:row-start-1`}
            style={cardBg}
          >
            <img
              src="/cluster-1.png"
              alt="Reliable One-Stop Graph Database"
              className="absolute inset-0 w-full h-full object-contain object-top opacity-90"
            />
            <div className="relative z-10 mt-auto p-6 lg:p-8">
              <h3 className="text-xl font-medium text-white mb-2 shrink-0">Reliable One-Stop Graph Database</h3>
              <p className="text-zinc-400 text-base leading-relaxed shrink-0">
                TuGraph is an HTAP graph database supporting real-time queries and offline analytics.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`${cardShell} md:col-span-3 md:row-start-1`}
            style={cardBg}
          >
            <img
              src="/cluster-2.png"
              alt="Fast and Flexible Graph Analysis"
              className="absolute inset-0 w-full h-full object-contain object-top opacity-90"
            />
            <div className="relative z-10 mt-auto p-6 lg:p-8">
              <h3 className="text-xl font-medium text-white mb-2 shrink-0">Fast and Flexible Graph Analysis</h3>
              <p className="text-zinc-400 text-base leading-relaxed shrink-0">
                High-performance graph computing.
              </p>
            </div>
          </motion.div>

          {/* Bottom row — 3 : 5 */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`${cardShell} md:col-span-3 md:row-start-2`}
            style={cardBg}
          >
            <img
              src="/cluster-3.png"
              alt="Easy-to-Use Visualization Platform"
              className="absolute inset-0 w-full h-full object-contain object-top opacity-90"
            />
            <div className="relative z-10 mt-auto p-6 lg:p-8">
              <h3 className="text-xl font-medium text-white mb-2 shrink-0">Easy-to-Use Visualization Platform</h3>
              <p className="text-zinc-400 text-base leading-relaxed shrink-0">
                An integrated visual platform for graph building.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`${cardShell} md:col-span-5 md:row-start-2`}
            style={cardBg}
          >
            <img
              src="/cluster-4.png"
              alt="Out-of-the-box Ops Monitoring Platform"
              className="absolute inset-0 w-full h-full object-contain object-top opacity-90"
            />
            <div className="relative z-10 mt-auto p-6 lg:p-8">
              <h3 className="text-xl font-medium text-white mb-2 shrink-0">Out-of-the-box Ops Monitoring Platform</h3>
              <p className="text-zinc-400 text-base leading-relaxed shrink-0">
                A real-time monitoring platform with deployment,supporting major environments.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
