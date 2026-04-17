import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide06() {
  const steps = [
    "Entendemos el problema",
    "Diseñamos la solución",
    "Definimos el producto",
    "Construimos",
    "Lanzamos",
    "Evolucionamos"
  ];

  return (
    <SlideLayout>
      <div className="max-w-5xl w-full px-12 flex flex-col items-center justify-center space-y-12">
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white text-center mb-4"
          style={{
            fontSize: '3.5rem',
            fontWeight: 600,
            letterSpacing: '-0.04em',
          }}
        >
          Cómo trabajamos
        </motion.h2>

        {/* Pasos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center space-y-6 w-full max-w-xl"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="flex items-center gap-6 w-full"
            >
              <div
                className="flex items-center justify-center"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: '#111111',
                  border: '2px solid #0DFD98',
                  flexShrink: 0
                }}
              >
                <span
                  style={{
                    color: '#0DFD98',
                    fontSize: '1.25rem',
                    fontWeight: 600
                  }}
                >
                  {index + 1}
                </span>
              </div>
              <span
                className="text-white"
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  letterSpacing: '-0.02em'
                }}
              >
                {step}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Cierre */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-10"
        >
          <p
            className="text-white"
            style={{
              fontSize: '1.75rem',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              lineHeight: 1.4
            }}
          >
            Menos suposiciones.<br />
            Más <span style={{ color: '#0DFD98' }}>producto real</span>.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
