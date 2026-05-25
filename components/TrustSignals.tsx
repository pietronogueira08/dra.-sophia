"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const badges = [
  {
    label: "CRM-RJ",
    description: "Médica registrada no Conselho Regional de Medicina do Rio de Janeiro",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
  {
    label: "Ginecologia & Obstetrícia",
    description: "Especialista com formação em Ginecologia Geral, Preventiva e Obstetrícia",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    ),
  },
  {
    label: "Hospital FMC",
    description: "Atendimento realizado no Hospital FMC — Fundação Municipal de Campos",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
  },
  {
    label: "Pré-natal de Alto Risco",
    description: "Habilitação em pré-natal de alto risco com protocolos clínicos especializados",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    ),
  },
];

export default function TrustSignals() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "5rem 2rem",
        background:
          "linear-gradient(135deg, hsl(220 15% 12%) 0%, hsl(220 18% 16%) 60%, hsl(345 20% 18%) 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 80% 20%, hsl(345 55% 62% / 0.08) 0%, transparent 50%), radial-gradient(circle at 20% 80%, hsl(345 40% 40% / 0.06) 0%, transparent 40%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "2rem",
                height: "1px",
                background: "hsl(345 55% 62%)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.68rem",
                fontWeight: 500,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "hsl(345 55% 68%)",
              }}
            >
              Credenciais &amp; Qualificações
            </span>
            <span
              style={{
                display: "inline-block",
                width: "2rem",
                height: "1px",
                background: "hsl(345 55% 62%)",
              }}
            />
          </div>

          <h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 600,
              color: "white",
              lineHeight: 1.2,
            }}
          >
            Qualificação que você{" "}
            <em style={{ fontStyle: "italic", color: "hsl(345 55% 72%)" }}>
              pode confiar
            </em>
          </h2>
        </motion.div>

        {/* Badges Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
            gap: "1.25rem",
          }}
        >
          {badges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.04, y: -4 }}
              style={{
                padding: "1.5rem",
                borderRadius: "1.25rem",
                background: "hsl(0 0% 100% / 0.05)",
                backdropFilter: "blur(16px)",
                border: "1px solid hsl(0 0% 100% / 0.1)",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.3s ease",
              }}
              onHoverStart={(e) => {
                const el = e.target as HTMLElement;
                el.style.borderColor = "hsl(345 55% 62% / 0.5)";
              }}
              onHoverEnd={(e) => {
                const el = e.target as HTMLElement;
                el.style.borderColor = "hsl(0 0% 100% / 0.1)";
              }}
            >
              {/* Metallic shine on hover */}
              <motion.div
                initial={{ x: "-100%", opacity: 0 }}
                whileHover={{ x: "100%", opacity: 1 }}
                transition={{ duration: 0.6, ease: "linear" }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "40%",
                  height: "100%",
                  background:
                    "linear-gradient(90deg, transparent, hsl(345 60% 80% / 0.12), transparent)",
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "0.75rem",
                }}
              >
                <div
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    borderRadius: "0.75rem",
                    background: "hsl(345 55% 62% / 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "hsl(345 55% 72%)",
                    flexShrink: 0,
                  }}
                >
                  {badge.icon}
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "white",
                    lineHeight: 1.2,
                  }}
                >
                  {badge.label}
                </span>
              </div>

              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.82rem",
                  fontWeight: 300,
                  lineHeight: 1.6,
                  color: "hsl(220 10% 70%)",
                }}
              >
                {badge.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
