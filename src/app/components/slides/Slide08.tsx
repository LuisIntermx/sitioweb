import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide08() {
  const bullets = [
    "Pensamos en negocio y usuario",
    "Conectamos diseño y tecnología",
    "Reducimos complejidad",
    "Construimos lo necesario"
  ];

  return (
    <SlideLayout>
      <div className="max-w-5xl w-full px-12 flex flex-col items-center justify-center space-y-12">
        {/* Texto principal */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white text-center"
          style={{
            fontSize: '4rem',
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 1.2,
            maxWidth: '900px'
          }}
        >
          La mayoría diseña pantallas.<br />
          Nosotros diseñamos <span style={{ color: '#0DFD98' }}>productos</span>.
        </motion.h2>

        {/* Bullets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-start space-y-5 mt-8"
        >
          {bullets.map((bullet, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="flex items-center gap-4"
            >
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#0DFD98'
                }}
              />
              <span
                className="text-gray-300"
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  letterSpacing: '-0.01em'
                }}
              >
                {bullet}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Cierre */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-center mt-12"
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
            No hacemos features.<br />
            Construimos <span style={{ color: '#0DFD98' }}>soluciones</span>.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
