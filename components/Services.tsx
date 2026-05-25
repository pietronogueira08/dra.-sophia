"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";


const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    ),
    title: "Ginecologia Geral",
    subtitle: "Preventiva & Clínica",
    description:
      "Consultas de rotina, rastreamento de câncer ginecológico, exame preventivo (Papanicolau), colposcopia, e manejo de infecções ginecológicas e distúrbios menstruais.",
    color: "hsl(345 55% 62%)",
    bgColor: "hsl(350 40% 96%)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    ),
    title: "Pré-natal de Alto Risco",
    subtitle: "Obstetrícia Especializada",
    description:
      "Acompanhamento especializado de gestações com fatores de risco: diabetes gestacional, hipertensão, gemelaridade, histórico de perdas e outras condições que exigem atenção redobrada.",
    color: "hsl(345 55% 62%)",
    bgColor: "hsl(350 40% 96%)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: "Saúde Hormonal",
    subtitle: "Endocrinologia Ginecológica",
    description:
      "Investigação e tratamento de distúrbios hormonais: síndrome dos ovários policísticos (SOP), menopausa, endometriose, amenorreia e planejamento contraceptivo personalizado.",
    color: "hsl(345 55% 62%)",
    bgColor: "hsl(350 40% 96%)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Saúde Sexual",
    subtitle: "Bem-estar & Intimidade",
    description:
      "Abordagem respeitosa de disfunções sexuais femininas, vaginismo, dispaurenia, ISTs e orientação sobre saúde sexual em todas as fases da vida, com acolhimento e sem julgamentos.",
    color: "hsl(345 55% 62%)",
    bgColor: "hsl(350 40% 96%)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: "Planejamento Familiar",
    subtitle: "Contracepção & Fertilidade",
    description:
      "Orientação completa para contracepção (DIU, implante, pílulas) e planejamento para engravidar, incluindo avaliação de fertilidade, ciclos e investigação de infertilidade.",
    color: "hsl(345 55% 62%)",
    bgColor: "hsl(350 40% 96%)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
      </svg>
    ),
    title: "Uroginecologia",
    subtitle: "Assoalho Pélvico",
    description:
      "Tratamento de incontinência urinária, prolapsos genitais e disfunções do assoalho pélvico com abordagem clínica e cirúrgica, melhorando qualidade de vida de forma significativa.",
    color: "hsl(345 55% 62%)",
    bgColor: "hsl(350 40% 96%)",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <section
      id="servicos"
      ref={sectionRef}
      style={{
        padding: "7rem 2rem",
        background: "hsl(350 40% 96%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 50%, hsl(345 55% 62% / 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, hsl(345 55% 62% / 0.04) 0%, transparent 40%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.25rem",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "2rem",
                height: "1.5px",
                background: "hsl(345 55% 62%)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.72rem",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "hsl(345 55% 55%)",
              }}
            >
              Especialidades
            </span>
            <span
              style={{
                display: "inline-block",
                width: "2rem",
                height: "1.5px",
                background: "hsl(345 55% 62%)",
              }}
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.2rem, 4vw, 3rem)",
              fontWeight: 600,
              color: "hsl(220 15% 12%)",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            Áreas de{" "}
            <em style={{ fontStyle: "italic", color: "hsl(345 55% 62%)" }}>
              Atuação
            </em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "1rem",
              fontWeight: 300,
              lineHeight: 1.7,
              color: "hsl(220 10% 45%)",
              maxWidth: "540px",
              margin: "0 auto",
            }}
          >
            Atendimento completo à saúde da mulher, com abordagem clínica atual
            e cuidado individualizado em todas as fases da vida.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ textAlign: "center", marginTop: "4rem" }}
        >
          <motion.a
            href="https://wa.me/5522998290604?text=Olá%2C%20Dra.%20Sophia!%20Gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.04,
              boxShadow: "0 12px 40px hsl(345 55% 62% / 0.5)",
            }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "1rem 2.5rem",
              borderRadius: "9999px",
              fontFamily: "var(--font-inter)",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "white",
              textDecoration: "none",
              backgroundImage:
                "linear-gradient(90deg, hsl(345 55% 62%) 0%, hsl(345 65% 70%) 25%, hsl(345 60% 48%) 50%, hsl(345 65% 70%) 75%, hsl(345 55% 62%) 100%)",
              backgroundSize: "200% auto",
              animation: "shimmer 2.4s linear infinite",
              boxShadow: "0 6px 24px hsl(345 55% 62% / 0.35)",
              letterSpacing: "0.04em",
            }}
          >
            Agendar minha consulta
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  isInView,
}: {
  service: (typeof services)[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.5,
                ease: [0.76, 0, 0.24, 1],
                delay: index * 0.08,
              },
            }
          : {}
      }
      whileHover={{
        scale: 1.02,
        boxShadow: "0 20px 60px hsl(345 55% 62% / 0.2)",
        y: -4,
      }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      style={{
        background: "white",
        borderRadius: "1.5rem",
        padding: "2rem",
        border: "1px solid hsl(350 30% 92%)",
        boxShadow: "0 4px 24px hsl(220 15% 12% / 0.05)",
        cursor: "default",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Hover accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg, transparent, hsl(345 55% 62%), transparent)",
          transformOrigin: "left",
        }}
      />

      {/* Icon */}
      <div
        style={{
          width: "3.25rem",
          height: "3.25rem",
          borderRadius: "1rem",
          background: service.bgColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: service.color,
          marginBottom: "1.25rem",
          transition: "background 0.3s ease",
        }}
      >
        {service.icon}
      </div>

      {/* Content */}
      <div
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.68rem",
          fontWeight: 500,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "hsl(345 40% 60%)",
          marginBottom: "0.4rem",
        }}
      >
        {service.subtitle}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "1.45rem",
          fontWeight: 600,
          color: "hsl(220 15% 12%)",
          marginBottom: "0.75rem",
          lineHeight: 1.2,
        }}
      >
        {service.title}
      </h3>

      <p
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.875rem",
          fontWeight: 300,
          lineHeight: 1.7,
          color: "hsl(220 10% 45%)",
        }}
      >
        {service.description}
      </p>
    </motion.article>
  );
}

