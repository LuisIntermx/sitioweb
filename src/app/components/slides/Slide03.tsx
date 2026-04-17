import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide03() {
  return (
    <SlideLayout>
      <div className="max-w-6xl w-full px-12 flex flex-col items-center justify-center space-y-10">
        {/* Texto principal */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white text-center"
          style={{
            fontSize: '4.5rem',
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
          }}
        >
          Interacción México es un{" "}
          <span style={{ color: '#0DFD98' }}>estudio de producto digital</span>
        </motion.h2>

        {/* Separador */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          style={{
            width: '80px',
            height: '2px',
            backgroundColor: '#1F1F1F',
            originX: 0.5,
            marginTop: '2rem',
            marginBottom: '2rem'
          }}
        />

        {/* Apoyo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-gray-300 text-center"
          style={{
            fontSize: '2rem',
            fontWeight: 400,
            maxWidth: '800px',
            lineHeight: 1.5,
            letterSpacing: '-0.02em'
          }}
        >
          Convertimos ideas en productos digitales funcionales
        </motion.p>
      </div>
    </SlideLayout>
  );
}
