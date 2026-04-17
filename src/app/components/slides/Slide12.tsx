import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide12() {
  const actions = [
    "Agenda una sesión",
    "Cuéntanos tu idea",
    "Revisamos tu producto"
  ];

  return (
    <SlideLayout>
      <div className="max-w-5xl w-full px-12 flex flex-col items-center justify-center space-y-12">
        {/* Título principal */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
          style={{
            fontSize: '4.5rem',
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            color: '#0DFD98'
          }}
        >
          Construyamos tu siguiente producto digital
        </motion.h1>

        {/* Opciones */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center space-y-6 w-full max-w-2xl mt-12"
        >
          {actions.map((action, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-10 py-6 rounded-xl cursor-pointer transition-all duration-300"
              style={{
                backgroundColor: '#111111',
                border: '2px solid #0DFD98',
                color: '#FFFFFF',
                fontSize: '1.5rem',
                fontWeight: 500,
                letterSpacing: '-0.02em'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {action}
            </motion.button>
          ))}
        </motion.div>

        {/* Línea decorativa */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="mt-12"
          style={{
            width: '120px',
            height: '2px',
            backgroundColor: '#0DFD98',
            originX: 0.5
          }}
        />
      </div>
    </SlideLayout>
  );
}
