import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide04() {
  const services = [
    "Estrategia de producto",
    "Diseño UX/UI",
    "Definición funcional",
    "Desarrollo de producto",
    "Lanzamiento de producto"
  ];

  return (
    <SlideLayout>
      <div className="max-w-5xl w-full px-12 flex flex-col items-center justify-center space-y-12">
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
          Lo que hacemos
        </motion.h2>

        {/* Servicios en grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 gap-6 w-full max-w-2xl"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="flex items-center gap-4 px-8 py-6 rounded-lg"
              style={{
                backgroundColor: '#111111',
                border: '1px solid #1F1F1F'
              }}
            >
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#0DFD98'
                }}
              />
              <span
                className="text-white"
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 500,
                  letterSpacing: '-0.02em'
                }}
              >
                {service}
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
            No solo pensamos el producto.<br />
            <span style={{ color: '#0DFD98' }}>Lo llevamos al mercado.</span>
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
