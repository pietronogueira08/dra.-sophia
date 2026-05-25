"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useSpring, useTransform } from "framer-motion";
import { MAGNETIC_STRENGTH, MAGNETIC_RADIUS } from "@/lib/animations";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const mouseX = useSpring(0, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(0, { stiffness: 300, damping: 30 });

  const btnX = useTransform(mouseX, (v) => v * MAGNETIC_STRENGTH);
  const btnY = useTransform(mouseY, (v) => v * MAGNETIC_STRENGTH);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < MAGNETIC_RADIUS) {
      mouseX.set(dx);
      mouseY.set(dy);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease",
        background: scrolled ? "hsl(40 30% 97% / 0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        boxShadow: scrolled ? "0 1px 0 hsl(350 40% 88%)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "1.25rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "hsl(220 15% 12%)",
                  letterSpacing: "0.02em",
                  fontStyle: "italic",
                }}
              >
                Dra. Sophia Pessanha
              </span>
              <span
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.68rem",
                  fontWeight: 400,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "hsl(345 30% 55%)",
                  marginTop: "0.15rem",
                }}
              >
                Ginecologia &amp; Obstetrícia
              </span>
            </div>
          </Link>
        </motion.div>

        {/* Nav */}
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          style={{ display: "flex", alignItems: "center", gap: "2rem" }}
        >
          {[
            { label: "Sobre", href: "#sobre" },
            { label: "Serviços", href: "#servicos" },
            { label: "Contato", href: "#contato" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.85rem",
                fontWeight: 400,
                letterSpacing: "0.06em",
                color: "hsl(220 15% 35%)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "hsl(345 55% 62%)")}
              onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "hsl(220 15% 35%)")}
            >
              {item.label}
            </Link>
          ))}

          {/* Magnetic CTA Button */}
          <motion.a
            ref={btnRef}
            href="https://wa.me/5522998290604?text=Olá%2C%20Dra.%20Sophia!%20Gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              x: btnX,
              y: btnY,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.65rem 1.5rem",
              borderRadius: "9999px",
              fontFamily: "var(--font-inter)",
              fontSize: "0.82rem",
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: "white",
              textDecoration: "none",
              backgroundImage:
                "linear-gradient(90deg, hsl(345 55% 62%) 0%, hsl(345 65% 70%) 25%, hsl(345 60% 48%) 50%, hsl(345 65% 70%) 75%, hsl(345 55% 62%) 100%)",
              backgroundSize: "200% auto",
              animation: "shimmer 2.4s linear infinite",
              boxShadow: "0 4px 20px hsl(345 55% 62% / 0.35)",
              willChange: "transform",
            }}
            whileHover={{
              boxShadow: "0 8px 32px hsl(345 55% 62% / 0.5)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Agendar Consulta
          </motion.a>
        </motion.nav>
      </div>
    </header>
  );
}
