/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function PortfolioPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="min-h-screen w-full bg-[#fdfcfb] text-[#1a1a1a] p-8 md:p-20 font-sans"
    >
      <header className="flex justify-between items-center mb-32">
        <div className="font-display font-bold text-2xl tracking-tighter">P.VERMA</div>
        <nav className="hidden md:flex gap-12 font-display text-sm font-medium tracking-widest uppercase">
          <a href="#" className="hover:text-brand-orange transition-colors">Work</a>
          <a href="#" className="hover:text-brand-orange transition-colors">Process</a>
          <a href="#" className="hover:text-brand-orange transition-colors">About</a>
          <a href="#" className="hover:text-brand-orange transition-colors">Contact</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.5, duration: 1 }}
        >
          <span className="font-display text-brand-orange uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
            Access Granted
          </span>
          <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9]">
            Designing for <br />
            <span className="italic font-serif">human equity.</span>
          </h1>
          <p className="max-w-xl text-xl text-gray-500 leading-relaxed mb-12">
            I'm a Product Designer focused on building inclusive digital systems that prioritize accessibility as a fundamental design principle, not an afterthought.
          </p>
        </motion.div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 py-20 border-t border-gray-200">
          <ProjectCard title="Inclusive Fintech" category="Product Design" imageColor="bg-blue-100" />
          <ProjectCard title="Health Accessibility" category="UX Research" imageColor="bg-green-100" />
        </section>
      </main>
    </motion.div>
  );
}

function ProjectCard({ title, category, imageColor }: { title: string, category: string, imageColor: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <div className={`aspect-[4/3] ${imageColor} rounded-3xl mb-6 overflow-hidden relative`}>
         <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
      </div>
      <h3 className="font-display text-2xl font-bold mb-1">{title}</h3>
      <p className="text-gray-400 uppercase text-xs tracking-widest font-bold">{category}</p>
    </motion.div>
  )
}
