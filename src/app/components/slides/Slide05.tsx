import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide05() {
  const flowSteps = [
    { text: "Idea", highlight: false },
    { text: "Diseño", highlight: false },
    { text: "Construcción", highlight: false },
    { text: "Lanzamiento", highlight: true },
    { text: "Uso real", highlight: false },
    { text: "Evolución", highlight: false },
  ];

  const microTexts = ["claridad", "enfoque", "velocidad", "validación", "aprendizaje"];

  return (
    <SlideLayout>
      <div className="max-w-7xl w-full px-12 flex flex-col items-center justify-center space-y-12">
        {/* Título principal */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white text-center"
          style={{
            fontSize: '4.5rem',
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            maxWidth: '900px'
          }}
        >
          Un producto no existe hasta que alguien lo usa
        </motion.h1>

        {/* Flujo horizontal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex items-center justify-center gap-6 py-8"
          style={{ marginTop: '3rem' }}
        >
          {flowSteps.map((step, index) => (
            <div key={index} className="flex items-center gap-6">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                style={{
                  color: step.highlight ? '#0DFD98' : '#FFFFFF',
                  fontSize: '1.5rem',
                  fontWeight: step.highlight ? 600 : 400,
                  letterSpacing: '-0.02em'
                }}
              >
                {step.text}
              </motion.div>
              {index < flowSteps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="text-gray-600"
                  style={{ fontSize: '1.5rem' }}
                >
                  →
                </motion.div>
              )}
            </div>
          ))}
        </motion.div>

        {/* Línea horizontal */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="w-full max-w-4xl"
          style={{
            height: '1px',
            backgroundColor: '#1F1F1F',
            originX: 0.5,
            marginTop: '2rem'
          }}
        />

        {/* Micro textos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex items-center justify-center gap-8"
        >
          {microTexts.map((text, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
              className="text-gray-600"
              style={{
                fontSize: '0.875rem',
                fontWeight: 400,
                textTransform: 'lowercase',
                letterSpacing: '0.05em'
              }}
            >
              {text}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
}
