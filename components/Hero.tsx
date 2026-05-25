"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/lib/animations";

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, hsl(40 30% 97%) 0%, hsl(350 40% 96%) 60%, hsl(345 30% 93%) 100%)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
        paddingTop: "6rem",
      }}
    >
      {/* ── Decorative Background ── */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}
      >
        <div
          style={{
            position: "absolute",
            top: "-20%",
            right: "-10%",
            width: "60vw",
            height: "60vw",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, hsl(350 40% 94% / 0.8) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "-5%",
            width: "40vw",
            height: "40vw",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, hsl(345 30% 90% / 0.5) 0%, transparent 70%)",
          }}
        />
        {/* Fine circle ornament */}
        <svg
          style={{ position: "absolute", top: "15%", left: "5%", opacity: 0.1 }}
          width="220"
          height="220"
          viewBox="0 0 220 220"
          fill="none"
        >
          <circle cx="110" cy="110" r="90" stroke="hsl(345 55% 62%)" strokeWidth="0.6" />
          <circle cx="110" cy="110" r="68" stroke="hsl(345 55% 62%)" strokeWidth="0.6" />
          <circle cx="110" cy="110" r="46" stroke="hsl(345 55% 62%)" strokeWidth="0.6" />
        </svg>
      </div>

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: isMobile ? "2rem 1.5rem" : "2rem",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? "3rem" : "4rem",
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* ── Left: Text Content ── */}
        <div style={{ position: "relative", zIndex: 2 }}>
          {/* Eyebrow */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUpVariants}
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
              Ginecologia &amp; Obstetrícia
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUpVariants}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: isMobile
                ? "clamp(2.8rem, 10vw, 3.5rem)"
                : "clamp(3rem, 5vw, 4.5rem)",
              fontWeight: 600,
              lineHeight: 1.1,
              color: "hsl(220 15% 12%)",
              marginBottom: "1.5rem",
              letterSpacing: "-0.01em",
            }}
          >
            Cuidado{" "}
            <em
              style={{
                fontStyle: "italic",
                background:
                  "linear-gradient(135deg, hsl(345 55% 62%) 0%, hsl(345 65% 72%) 50%, hsl(345 55% 62%) 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shimmer 3s linear infinite",
              }}
            >
              feminino
            </em>{" "}
            <br />
            em todas as
            <br />
            fases da vida.
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUpVariants}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "1.05rem",
              fontWeight: 300,
              lineHeight: 1.75,
              color: "hsl(220 10% 42%)",
              maxWidth: "440px",
              marginBottom: "2.5rem",
            }}
          >
            Da ginecologia preventiva ao pré-natal de alto risco, a Dra. Sophia
            Pessanha oferece consultas com escuta ativa, diagnóstico preciso e
            planos terapêuticos personalizados para a saúde da mulher.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeUpVariants}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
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
                padding: "0.9rem 2rem",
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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agendar pelo WhatsApp
            </motion.a>

            <motion.a
              href="#sobre"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.9rem 1.75rem",
                borderRadius: "9999px",
                fontFamily: "var(--font-inter)",
                fontSize: "0.9rem",
                fontWeight: 400,
                color: "hsl(345 40% 45%)",
                textDecoration: "none",
                border: "1.5px solid hsl(345 40% 80%)",
                letterSpacing: "0.04em",
                transition: "border-color 0.2s ease, color 0.2s ease",
              }}
            >
              Conhecer mais
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={4}
            variants={fadeUpVariants}
            style={{
              display: "flex",
              gap: "2.5rem",
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "1px solid hsl(350 30% 88%)",
              flexWrap: "wrap",
            }}
          >
            {[
              { value: "CRM-RJ", label: "Médica registrada" },
              { value: "FMC", label: "Hospital afiliado" },
              { value: "100%", label: "Consultas personalizadas" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "1.6rem",
                    fontWeight: 600,
                    color: "hsl(345 55% 55%)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.75rem",
                    fontWeight: 400,
                    color: "hsl(220 10% 55%)",
                    letterSpacing: "0.06em",
                    marginTop: "0.25rem",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: Doctor Image ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          style={{
            display: "flex",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Outer glow ring */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-8px",
              borderRadius: "2.5rem",
              background:
                "linear-gradient(135deg, hsl(345 55% 82% / 0.4) 0%, hsl(345 30% 92% / 0.2) 50%, hsl(345 55% 78% / 0.3) 100%)",
              filter: "blur(16px)",
              zIndex: 0,
            }}
          />

          {/* Image frame */}
          <div
            style={{
              position: "relative",
              width: isMobile ? "min(340px, 84vw)" : "min(420px, 38vw)",
              aspectRatio: "2 / 3",
              borderRadius: "2rem",
              overflow: "hidden",
              boxShadow:
                "0 32px 80px -16px hsl(220 15% 12% / 0.22), 0 0 0 1px hsl(350 40% 88%)",
              zIndex: 1,
              background: "hsl(220 10% 20%)",
            }}
          >
            <Image
              src="/images/sophia-hero.jpg"
              alt="Dra. Sophia Pessanha — Ginecologista e Obstetra em Campos dos Goytacazes, RJ"
              fill
              priority
              quality={95}
              sizes="(max-width: 768px) 84vw, 38vw"
              style={{
                objectFit: "cover",
                objectPosition: "center 15%",
              }}
            />

            {/* Subtle inner vignette for depth */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse at center top, transparent 55%, hsl(345 20% 18% / 0.08) 100%)",
                pointerEvents: "none",
              }}
            />

            {/* Inner frame border */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "2rem",
                border: "1px solid hsl(0 0% 100% / 0.35)",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Floating badge — FMC */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: "absolute",
              bottom: isMobile ? "1rem" : "2rem",
              left: isMobile ? "50%" : "-2rem",
              transform: isMobile ? "translateX(-50%)" : "none",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.65rem 1.1rem",
              borderRadius: "9999px",
              background: "hsl(0 0% 100% / 0.92)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              boxShadow:
                "0 8px 32px hsl(220 15% 12% / 0.12), 0 0 0 1px hsl(350 30% 88%)",
              zIndex: 2,
              whiteSpace: "nowrap",
            }}
          >
            <div
              style={{
                width: "0.5rem",
                height: "0.5rem",
                borderRadius: "50%",
                background: "hsl(142 65% 48%)",
                boxShadow: "0 0 0 3px hsl(142 65% 48% / 0.2)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.78rem",
                fontWeight: 500,
                color: "hsl(220 15% 18%)",
                letterSpacing: "0.04em",
              }}
            >
              Hospital FMC · Campos dos Goytacazes
            </span>
          </motion.div>

          {/* Floating accent circles */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-1.5rem",
              right: "-1.5rem",
              width: "5rem",
              height: "5rem",
              borderRadius: "50%",
              border: "1.5px dashed hsl(345 55% 78%)",
              animation: "float 6s ease-in-out infinite",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "30%",
              right: "-2.5rem",
              width: "1.5rem",
              height: "1.5rem",
              borderRadius: "50%",
              background: "hsl(345 55% 62% / 0.25)",
              animation: "float 4s ease-in-out infinite 1s",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: "5rem",
              left: "-2rem",
              width: "2.5rem",
              height: "2.5rem",
              borderRadius: "50%",
              background: "hsl(345 55% 62% / 0.12)",
              backdropFilter: "blur(8px)",
              border: "1px solid hsl(345 55% 75% / 0.3)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.65rem",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "hsl(220 10% 65%)",
          }}
        >
          Role para baixo
        </span>
        <div
          style={{
            width: "1px",
            height: "2.5rem",
            background: "linear-gradient(to bottom, hsl(345 55% 62%), transparent)",
            animation: "float 2s ease-in-out infinite",
          }}
        />
      </motion.div>
    </section>
  );
}
