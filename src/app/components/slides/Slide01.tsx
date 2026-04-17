import { motion } from "motion/react";
import { SlideLayout } from "../SlideLayout";

export function Slide01() {
  return (
    <SlideLayout>
      <div className="max-w-7xl w-full px-12 flex flex-col items-center justify-center space-y-8">
        {/* Logo/Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-6"
        >
          <h1
            className="text-white"
            style={{
              fontSize: '6rem',
              fontWeight: 700,
              letterSpacing: '-0.05em',
              lineHeight: 1,
            }}
          >
            Interacción México
          </h1>
        </motion.div>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-gray-300 text-center"
          style={{
            fontSize: '2rem',
            fontWeight: 400,
            maxWidth: '900px',
            lineHeight: 1.4,
            letterSpacing: '-0.02em'
          }}
        >
          Creación de productos digitales que hacen más fácil la vida de las personas
        </motion.p>

        {/* Elemento decorativo minimalista */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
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
