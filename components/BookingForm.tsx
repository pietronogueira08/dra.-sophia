"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useInView, AnimatePresence } from "framer-motion";

const schema = z.object({
  nome: z.string().min(3, "Por favor, informe seu nome completo."),
  telefone: z
    .string()
    .min(10, "Informe um telefone válido com DDD.")
    .regex(/^\d+$/, "Somente números, por favor."),
  email: z.string().email("Informe um e-mail válido."),
  tipo: z.string().min(1, "Selecione o tipo de consulta."),
  mensagem: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const consultTypes = [
  "Consulta de Ginecologia Geral",
  "Pré-natal / Obstetrícia",
  "Pré-natal de Alto Risco",
  "Saúde Hormonal / SOP / Endometriose",
  "Planejamento Familiar / Contracepção",
  "Saúde Sexual",
  "Uroginecologia",
  "Outro",
];

function FloatingField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div className="floating-label-group">
        {children}
        <label>{label}</label>
      </div>
      {error && (
        <motion.span
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="error-msg"
        >
          {error}
        </motion.span>
      )}
    </div>
  );
}

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    // Build WhatsApp message
    const msg = encodeURIComponent(
      `Olá, Dra. Sophia! Gostaria de agendar uma consulta.\n\n` +
        `*Nome:* ${data.nome}\n` +
        `*Tipo de consulta:* ${data.tipo}\n` +
        `*E-mail:* ${data.email}\n` +
        (data.mensagem ? `*Mensagem:* ${data.mensagem}` : "")
    );
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setTimeout(() => {
      window.open(`https://wa.me/5522998290604?text=${msg}`, "_blank");
    }, 1200);
  };

  return (
    <section
      id="contato"
      ref={sectionRef}
      style={{
        padding: "7rem 2rem",
        background: "hsl(40 30% 97%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circle */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-15%",
          right: "-10%",
          width: "50vw",
          height: "50vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, hsl(350 40% 94% / 0.6) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "760px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <div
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
              Agendamento
            </span>
            <span
              style={{
                display: "inline-block",
                width: "2rem",
                height: "1.5px",
                background: "hsl(345 55% 62%)",
              }}
            />
          </div>

          <h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.2rem, 4vw, 3rem)",
              fontWeight: 600,
              color: "hsl(220 15% 12%)",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            Agende sua{" "}
            <em style={{ fontStyle: "italic", color: "hsl(345 55% 62%)" }}>
              consulta
            </em>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "1rem",
              fontWeight: 300,
              lineHeight: 1.7,
              color: "hsl(220 10% 48%)",
            }}
          >
            Preencha o formulário e você será direcionada ao WhatsApp para confirmar o
            agendamento. É rápido, simples e sem burocracia.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            background: "white",
            borderRadius: "2rem",
            padding: "3rem",
            boxShadow:
              "0 8px 60px hsl(220 15% 12% / 0.08), 0 0 0 1px hsl(350 30% 92%)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top accent bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "3px",
              backgroundImage:
                "linear-gradient(90deg, hsl(345 55% 62%) 0%, hsl(345 65% 72%) 50%, hsl(345 60% 48%) 100%)",
              backgroundSize: "200% auto",
              animation: "shimmer 2.4s linear infinite",
            }}
          />

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit(onSubmit)}
                style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
                noValidate
              >
                {/* Row 1: Nome + Telefone */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "1.25rem",
                  }}
                >
                  <FloatingField label="Nome completo" error={errors.nome?.message}>
                    <input
                      {...register("nome")}
                      id="nome"
                      type="text"
                      placeholder=" "
                      autoComplete="name"
                    />
                  </FloatingField>

                  <FloatingField label="WhatsApp / Telefone" error={errors.telefone?.message}>
                    <input
                      {...register("telefone")}
                      id="telefone"
                      type="tel"
                      placeholder=" "
                      autoComplete="tel"
                      inputMode="numeric"
                    />
                  </FloatingField>
                </div>

                {/* Row 2: Email + Tipo */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "1.25rem",
                  }}
                >
                  <FloatingField label="E-mail" error={errors.email?.message}>
                    <input
                      {...register("email")}
                      id="email"
                      type="email"
                      placeholder=" "
                      autoComplete="email"
                    />
                  </FloatingField>

                  <FloatingField label="Tipo de consulta" error={errors.tipo?.message}>
                    <select
                      {...register("tipo")}
                      id="tipo"
                      defaultValue=""
                    >
                      <option value="" disabled />
                      {consultTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </FloatingField>
                </div>

                {/* Mensagem */}
                <FloatingField label="Mensagem adicional (opcional)">
                  <textarea
                    {...register("mensagem")}
                    id="mensagem"
                    rows={4}
                    placeholder=" "
                    style={{ resize: "vertical" }}
                  />
                </FloatingField>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={
                    !isSubmitting
                      ? {
                          scale: 1.03,
                          boxShadow: "0 12px 40px hsl(345 55% 62% / 0.5)",
                        }
                      : {}
                  }
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.6rem",
                    padding: "1rem 2rem",
                    borderRadius: "9999px",
                    border: "none",
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: "white",
                    letterSpacing: "0.05em",
                    backgroundImage:
                      "linear-gradient(90deg, hsl(345 55% 62%) 0%, hsl(345 65% 70%) 25%, hsl(345 60% 48%) 50%, hsl(345 65% 70%) 75%, hsl(345 55% 62%) 100%)",
                    backgroundSize: "200% auto",
                    animation: isSubmitting ? "none" : "shimmer 2.4s linear infinite",
                    boxShadow: "0 6px 24px hsl(345 55% 62% / 0.35)",
                    opacity: isSubmitting ? 0.7 : 1,
                    transition: "opacity 0.2s",
                    cursor: isSubmitting ? "wait" : "none",
                    width: "100%",
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        style={{ animation: "spin 1s linear infinite" }}
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 12a9 9 0 11-6.219-8.56" />
                      </svg>
                      Preparando...
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Agendar pelo WhatsApp
                    </>
                  )}
                </motion.button>

                <p
                  style={{
                    textAlign: "center",
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.78rem",
                    color: "hsl(220 10% 60%)",
                  }}
                >
                  🔒 Seus dados são utilizados apenas para o agendamento e não serão compartilhados.
                </p>
              </motion.form>
            ) : (
              // Success State
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "3rem 1rem",
                  gap: "1.5rem",
                  textAlign: "center",
                }}
              >
                {/* Animated checkmark */}
                <div
                  style={{
                    width: "5rem",
                    height: "5rem",
                    borderRadius: "50%",
                    background: "hsl(345 40% 96%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 52 52"
                    fill="none"
                    stroke="hsl(345 55% 62%)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      className="check-path"
                      d="M14 27l8 8 16-16"
                    />
                  </svg>
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "2rem",
                      fontWeight: 600,
                      color: "hsl(220 15% 12%)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Recebido com sucesso!
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.95rem",
                      fontWeight: 300,
                      lineHeight: 1.65,
                      color: "hsl(220 10% 48%)",
                      maxWidth: "380px",
                    }}
                  >
                    Você será redirecionada ao WhatsApp agora para confirmar o
                    agendamento com a Dra. Sophia. 🌸
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
