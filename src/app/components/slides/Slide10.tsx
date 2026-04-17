import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide10() {
  const audience = [
    "Empresas que quieren crear un producto digital",
    "Equipos que necesitan claridad",
    "Negocios con sistemas desordenados",
    "Emprendedores con una idea"
  ];

  return (
    <SlideLayout>
      <div className="max-w-5xl w-full px-12 flex flex-col items-center justify-center space-y-12">
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white text-center mb-6"
          style={{
            fontSize: '3.5rem',
            fontWeight: 600,
            letterSpacing: '-0.04em',
          }}
        >
          Para quién es
        </motion.h2>

        {/* Lista de audiencia */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center space-y-6 w-full max-w-2xl"
        >
          {audience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="flex items-start gap-5 w-full px-8 py-6 rounded-lg"
              style={{
                backgroundColor: '#111111',
                border: '1px solid #1F1F1F'
              }}
            >
              <div
                className="mt-2"
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#0DFD98',
                  flexShrink: 0
                }}
              />
              <span
                className="text-white"
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.4
                }}
              >
                {item}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
}
