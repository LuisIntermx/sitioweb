import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide09() {
  const cases = [
    { from: "Idea", to: "MVP", color: "#0DFD98" },
    { from: "Producto", to: "Mejora", color: "#0DFD98" },
    { from: "Operación", to: "Digitalización", color: "#0DFD98" }
  ];

  return (
    <SlideLayout>
      <div className="max-w-6xl w-full px-12 flex flex-col items-center justify-center space-y-12">
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white text-center mb-8"
          style={{
            fontSize: '3.5rem',
            fontWeight: 600,
            letterSpacing: '-0.04em',
          }}
        >
          Casos / Aplicaciones
        </motion.h2>

        {/* Casos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center space-y-8 w-full max-w-3xl"
        >
          {cases.map((caseItem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              className="flex items-center justify-center gap-8 w-full px-10 py-8 rounded-xl"
              style={{
                backgroundColor: '#111111',
                border: '1px solid #1F1F1F'
              }}
            >
              <span
                className="text-gray-400"
                style={{
                  fontSize: '2rem',
                  fontWeight: 400,
                  letterSpacing: '-0.02em'
                }}
              >
                {caseItem.from}
              </span>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.15 }}
                style={{
                  width: '80px',
                  height: '2px',
                  backgroundColor: caseItem.color,
                  originX: 0
                }}
              />
              <span
                style={{
                  fontSize: '2rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: caseItem.color
                }}
              >
                {caseItem.to}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
}
