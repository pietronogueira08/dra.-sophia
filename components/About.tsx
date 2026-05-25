"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { fadeUpVariants } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const philosophy = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    title: "Escuta Ativa",
    text: "Cada consulta começa pelo que você sente e precisa. Tempo, atenção e empatia são parte do diagnóstico.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: "Acompanhamento Contínuo",
    text: "A saúde da mulher muda ao longo da vida. Estou presente em cada fase — da adolescência à menopausa.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    title: "Medicina de Excelência",
    text: "Protocolos clínicos atualizados, raciocínio clínico rigoroso e tecnologia a serviço do diagnóstico preciso.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-15%" });

  useEffect(() => {
    if (!textRef.current) return;

    const words = textRef.current.querySelectorAll(".word");
    gsap.fromTo(
      words,
      { opacity: 0.15, y: 8 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.03,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  const bigText =
    "Acredito que a medicina feminina vai além do diagnóstico clínico. É sobre presença, confiança e cuidado genuíno. Cada paciente merece um espaço onde se sinta segura para falar sobre sua saúde com toda a liberdade.";

  return (
    <section
      id="sobre"
      ref={sectionRef}
      style={{
        padding: "7rem 2rem",
        background: "hsl(40 30% 97%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative line */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1px",
          height: "4rem",
          background: "linear-gradient(to bottom, transparent, hsl(345 55% 62%))",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 520px), 1fr))",
            gap: "5rem",
            alignItems: "center",
          }}
        >
          {/* Left column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1.5rem",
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
                  Sobre a Dra. Sophia
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(2.4rem, 4vw, 3.2rem)",
                  fontWeight: 600,
                  lineHeight: 1.15,
                  color: "hsl(220 15% 12%)",
                  marginBottom: "2rem",
                  letterSpacing: "-0.01em",
                }}
              >
                Uma filosofia de cuidado{" "}
                <em style={{ fontStyle: "italic", color: "hsl(345 55% 62%)" }}>
                  centrada em você
                </em>
              </h2>
            </motion.div>

            {/* Word-by-word animated paragraph */}
            <p
              ref={textRef}
              aria-label={bigText}
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(1.3rem, 2.5vw, 1.65rem)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.65,
                color: "hsl(220 12% 28%)",
                marginBottom: "2.5rem",
              }}
            >
              {bigText.split(" ").map((word, i) => (
                <span
                  key={i}
                  className="word"
                  style={{ display: "inline-block", marginRight: "0.28em" }}
                >
                  {word}
                </span>
              ))}
            </p>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "1.25rem 1.5rem",
                background: "hsl(350 40% 96%)",
                borderRadius: "1rem",
                borderLeft: "3px solid hsl(345 55% 62%)",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "hsl(220 15% 18%)",
                  }}
                >
                  Dra. Sophia Rangel Pessanha
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.78rem",
                    color: "hsl(220 10% 50%)",
                    marginTop: "0.2rem",
                    letterSpacing: "0.06em",
                  }}
                >
                  Ginecologista &amp; Obstetra · CRM-RJ · Hospital FMC · Campos dos Goytacazes
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right column: Pillars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {philosophy.map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                custom={i}
                variants={fadeUpVariants}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 12px 40px hsl(345 55% 62% / 0.15)",
                }}
                style={{
                  display: "flex",
                  gap: "1.25rem",
                  alignItems: "flex-start",
                  padding: "1.5rem",
                  background: "white",
                  borderRadius: "1.25rem",
                  boxShadow: "0 2px 16px hsl(220 15% 12% / 0.05)",
                  border: "1px solid hsl(350 30% 92%)",
                  cursor: "default",
                  transition: "box-shadow 0.3s ease",
                }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: "2.75rem",
                    height: "2.75rem",
                    borderRadius: "0.75rem",
                    background: "hsl(350 40% 95%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "hsl(345 55% 62%)",
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "1.2rem",
                      fontWeight: 600,
                      color: "hsl(220 15% 15%)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.875rem",
                      fontWeight: 300,
                      lineHeight: 1.65,
                      color: "hsl(220 10% 45%)",
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
