import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide07() {
  const products = [
    "Plataformas web",
    "Apps móviles",
    "Marketplaces",
    "CRMs",
    "Herramientas internas",
    "SaaS",
    "E-commerce"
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
          Qué tipo de productos creamos
        </motion.h2>

        {/* Lista de productos en columnas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 gap-6 w-full max-w-3xl"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
              className="flex items-center gap-4 px-6 py-5 rounded-lg"
              style={{
                backgroundColor: '#111111',
                border: '1px solid #1F1F1F'
              }}
            >
              <div
                style={{
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  backgroundColor: '#0DFD98'
                }}
              />
              <span
                className="text-white"
                style={{
                  fontSize: '1.375rem',
                  fontWeight: 400,
                  letterSpacing: '-0.01em'
                }}
              >
                {product}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
}
