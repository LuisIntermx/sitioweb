import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide11() {
  return (
    <SlideLayout>
      <div className="max-w-6xl w-full px-12 flex flex-col items-center justify-center space-y-16">
        {/* Frase principal */}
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
            maxWidth: '1000px'
          }}
        >
          Un gran producto no se trata de tener más funcionalidades.
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-center"
          style={{
            fontSize: '4rem',
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 1.2,
            maxWidth: '1000px',
            color: '#0DFD98'
          }}
        >
          Se trata de resolver mejor.
        </motion.h2>

        {/* Separador */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          style={{
            width: '120px',
            height: '2px',
            backgroundColor: '#1F1F1F',
            originX: 0.5,
            marginTop: '2rem',
            marginBottom: '2rem'
          }}
        />

        {/* Cierre */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center space-y-4"
        >
          <p
            className="text-white"
            style={{
              fontSize: '2.5rem',
              fontWeight: 600,
              letterSpacing: '-0.03em'
            }}
          >
            Interacción México
          </p>
          <p
            className="text-gray-400"
            style={{
              fontSize: '1.5rem',
              fontWeight: 400,
              letterSpacing: '-0.02em'
            }}
          >
            Convierte ideas en productos digitales funcionales
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
