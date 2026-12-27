"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import type { Group, Mesh } from "three";
import { Reveal } from "@/components/ui/reveal";
import type { Portfolio } from "@/lib/portfolio-schema";

function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<Group>(null);
  const knot = useRef<Mesh>(null);
  const wire = useRef<Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { size } = useThree();
  const compact = size.width < 480;

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (group.current) {
      const damp = Math.min(delta * 2, 1);
      const targetX = reducedMotion ? 0 : pointer.current.x * 0.16;
      const targetY = reducedMotion ? 0 : -pointer.current.y * 0.1;
      group.current.position.x +=
        (targetX - group.current.position.x) * damp;
      group.current.position.y +=
        (targetY - group.current.position.y) * damp;

      if (!reducedMotion) {
        group.current.rotation.y = Math.sin(t * 0.24) * 0.1;
      }
    }

    if (!reducedMotion) {
      if (knot.current) {
        knot.current.rotation.x += delta * 0.16;
        knot.current.rotation.y += delta * 0.2;
      }
      if (wire.current) {
        wire.current.rotation.y -= delta * 0.08;
        wire.current.rotation.x += delta * 0.05;
      }
    }
  });

  return (
    <group ref={group} scale={compact ? 0.78 : 1}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} />
      <pointLight position={[-4, -2, 3]} intensity={22} color="#5b8cff" />
      <pointLight position={[4, 3, -3]} intensity={14} color="#a855f7" />

      <mesh ref={knot}>
        <torusKnotGeometry args={[1.02, 0.32, 220, 32]} />
        <meshStandardMaterial
          color="#5b8cff"
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>

      <mesh ref={wire} scale={1.9}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.07}
        />
      </mesh>

      <mesh position={[1.7, 1.2, 0.4]}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color="#c4b5fd"
          emissive="#a855f7"
          emissiveIntensity={1.6}
        />
      </mesh>

      <mesh position={[-1.8, -1.15, 0.6]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial
          color="#4ade80"
          emissive="#4ade80"
          emissiveIntensity={1}
        />
      </mesh>

      <mesh position={[-1.5, 1.6, -0.8]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#f4f4f5" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

export const Hero = ({ content }: { content: Portfolio["hero"] }) => {
  const reducedMotion = useReducedMotion();
  const resumeIsExternal = /^https?:\/\//i.test(content.resumeCta.href);

  return (
    <section id="home" className="relative overflow-hidden pt-32 md:pt-36">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[5%] top-[-10%] h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute bottom-0 right-[-5%] h-[26rem] w-[26rem] rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="mask-fade bg-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 lg:pb-24">
          <div>
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                <span className="text-accent">{content.eyebrow}</span> —{" "}
                {content.eyebrowRole}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-[clamp(3.4rem,8vw,7rem)] font-medium leading-[0.9] tracking-[-0.05em]">
                <span className="block text-foreground">
                  {content.headingLines[0]}
                </span>
                <span className="text-outline block">
                  {content.headingLines[1]}
                </span>
                <span className="block bg-gradient-to-r from-accent via-[#9db8ff] to-[#c4b5fd] bg-clip-text text-transparent">
                  {content.headingLines[2]}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground">
                {content.description}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={content.primaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-accent-foreground transition-all duration-300 hover:bg-[#7ba3ff] hover:shadow-[0_0_36px_rgba(91,140,255,0.35)]"
                >
                  {content.primaryCta.label}
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
                <a
                  href={content.secondaryCta.href}
                  className="link-underline group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {content.secondaryCta.label}
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href={content.resumeCta.href}
                  {...(resumeIsExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-foreground backdrop-blur-xl transition-all duration-300 hover:border-accent/60 hover:bg-card hover:shadow-[0_0_36px_rgba(91,140,255,0.12)]"
                >
                  <Download
                    size={14}
                    aria-hidden="true"
                    className="text-accent transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                  {content.resumeCta.label}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-border/70 pt-6">
                {content.stats.map((stat, index) => (
                  <div key={`${stat.label}-${index}`}>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-medium tracking-tight text-foreground">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Interactive 3D frame */}
          <Reveal delay={0.18} y={30}>
            <div className="group relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-accent/20 via-transparent to-purple-500/15 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-[radial-gradient(circle_at_50%_35%,#141a2e_0%,#0a0a0f_55%,#07070a_100%)]">
                <div
                  aria-hidden="true"
                  className="mask-fade bg-grid pointer-events-none absolute inset-0 opacity-20"
                />

                <div className="relative h-[380px] sm:h-[430px] lg:h-[520px]">
                  <div className="absolute inset-0" aria-hidden="true">
                    <Canvas
                      camera={{ position: [0, 0, 5.4], fov: 42 }}
                      dpr={[1, 1.75]}
                      gl={{ antialias: true, alpha: true }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        pointerEvents: "none",
                        touchAction: "pan-y",
                      }}
                    >
                      <HeroScene reducedMotion={Boolean(reducedMotion)} />
                    </Canvas>
                  </div>
                </div>

                <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-success" />
                  {content.frame.status}
                </div>
                <div className="pointer-events-none absolute bottom-5 left-5 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                  {content.frame.index}
                </div>
                <div className="pointer-events-none absolute bottom-5 right-5 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
                  {content.frame.hint}
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-6 w-px -translate-y-1/2 bg-border"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 h-6 w-px -translate-y-1/2 bg-border"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Stack marquee */}
      <div className="relative overflow-hidden border-y border-border/60 bg-surface/40 py-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
        />
        <div
          aria-hidden="true"
          className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap"
        >
          {[...content.stack, ...content.stack].map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="flex items-center gap-10 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
            >
              {tech}
              <span className="h-1 w-1 rounded-full bg-accent/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
