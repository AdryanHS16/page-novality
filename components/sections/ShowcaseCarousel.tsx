"use client";

import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PROJECTS_DATA, PROJECTS_SECTION } from "@/lib/constants";
import type { Project } from "@/lib/types";
import { SectionHeader, Badge } from "@/components/ui/section-header";

interface ProjectMockUIProps {
  gradient: string;
}

function ProjectMockUI({ gradient }: ProjectMockUIProps) {
  return (
    <div
      className={`relative h-48 rounded-xl bg-linear-to-br ${gradient} mb-6 overflow-hidden group-hover:scale-[1.02] transition-transform duration-500`}
    >
      <div className="absolute inset-4 rounded-lg bg-white/8 backdrop-blur-sm border border-white/10">
        <div className="flex gap-1.5 p-3">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
        </div>
        <div className="px-4 space-y-2">
          <div className="h-2 w-3/4 rounded bg-white/10" />
          <div className="h-2 w-1/2 rounded bg-white/10" />
          <div className="h-8 w-full rounded bg-white/5 mt-4" />
          <div className="flex gap-2 mt-4">
            <div className="h-6 w-16 rounded bg-cyan-500/20" />
            <div className="h-6 w-20 rounded bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="shrink-0 w-[350px] md:w-[400px]"
    >
      <div className="group relative h-full p-6 rounded-2xl bg-white/3 border border-white/10 backdrop-blur-md hover:bg-white/6 hover:border-white/20 transition-all duration-500 overflow-hidden">
        <ProjectMockUI gradient={project.gradient} />

        <Badge className="mb-3">{project.category}</Badge>

        <h3 className="text-xl font-semibold text-[#FAFAFA] mb-2">
          {project.title}
        </h3>
        <p className="text-[#FFFFFFBF] text-sm leading-relaxed">
          {project.description}
        </p>

        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              boxShadow:
                "inset 0 0 60px rgba(0, 217, 255, 0.05), 0 0 30px rgba(0, 217, 255, 0.03)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function CarouselEdgeMask({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative [--fade:1.5rem] md:[--fade:2rem] [-webkit-mask-image:linear-gradient(to_right,transparent,black_var(--fade),black_calc(100%-var(--fade)),transparent)] [mask-image:linear-gradient(to_right,transparent,black_var(--fade),black_calc(100%-var(--fade)),transparent)]"
    >
      {children}
    </div>
  );
}

export function ShowcaseCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const x = useMotionValue(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [scrollWidth, setScrollWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
      setScrollWidth(containerRef.current.scrollWidth);
    }
  }, []);

  const dragConstraints = {
    left: -(scrollWidth - containerWidth + 48),
    right: 0,
  };

  return (
    <section
      id="projetos"
      className="pt-32 md:pt-40 pb-24 md:pb-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          badge={PROJECTS_SECTION.badge}
          title={PROJECTS_SECTION.title}
          description={PROJECTS_SECTION.description}
        />

        <div className="relative">
          <CarouselEdgeMask>
            <motion.div
              ref={containerRef}
              className="flex gap-6 cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={dragConstraints}
              dragElastic={0.1}
              style={{ x }}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => setIsDragging(false)}
            >
              {PROJECTS_DATA.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>
          </CarouselEdgeMask>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center text-[#FFFFFFBF] text-sm mt-6"
          >
            {PROJECTS_SECTION.dragHint}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
