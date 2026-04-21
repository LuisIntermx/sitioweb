import { motion } from "motion/react";
import { useEffect, useState } from "react";
import logo from "../imports/Logo_interaccion_MX.png";

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section, index) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionBottom = sectionTop + (section as HTMLElement).offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const sections = document.querySelectorAll('section');
    sections[index]?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div 
      className="w-full"
      style={{
        backgroundColor: '#0B0B0B',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
      }}
    >
      {/* Navigation Dots */}
      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2 md:gap-3">
        {Array.from({ length: 12 }).map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToSection(index)}
            className="transition-all duration-300"
            style={{
              width: activeSection === index ? '10px' : '6px',
              height: activeSection === index ? '10px' : '6px',
              borderRadius: '50%',
              backgroundColor: activeSection === index ? '#0DFD98' : '#333333',
              border: 'none',
              cursor: 'pointer'
            }}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>

      {/* Section 1 - Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-7xl w-full flex flex-col items-center justify-center space-y-6 md:space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mb-6 md:mb-8"
            style={{
              padding: isMobile ? '2rem' : '3rem',
              backgroundColor: 'rgba(245, 245, 245, 0.9)',
              borderRadius: '24px',
              border: '1px solid rgba(224, 224, 224, 0.9)'
            }}
          >
            <img
              src={logo}
              alt="Interacción México"
              style={{
                width: isMobile ? '280px' : '500px',
                height: 'auto'
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-4 md:mb-6"
          >
            <h1
              className="text-white"
              style={{
                fontSize: isMobile ? '2.5rem' : '6rem',
                fontWeight: 700,
                letterSpacing: '-0.05em',
                lineHeight: 1,
              }}
            >
              Interacción México
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-gray-300 text-center"
            style={{
              fontSize: isMobile ? '1.125rem' : '2rem',
              fontWeight: 400,
              maxWidth: '900px',
              lineHeight: 1.4,
              letterSpacing: '-0.02em',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Creación de productos digitales que hacen más fácil la vida de las personas
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mt-12"
            style={{
              width: '120px',
              height: '2px',
              backgroundColor: '#0DFD98',
            }}
          />
        </div>
      </section>

      {/* Section 2 - Problema */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-5xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center"
            style={{
              fontSize: isMobile ? '1.75rem' : '4rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.2,
              maxWidth: '900px',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Hoy todas las empresas quieren crear productos digitales.{isMobile ? ' ' : <br />}
            <span style={{ color: '#0DFD98' }}>Pero pocas lo hacen bien.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col items-start space-y-4 mt-8"
          >
            {["Ideas sin estructura", "Desarrollo sin claridad", "Interfaces sin lógica", "Productos que no se usan"].map((bullet, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4"
              >
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#333333'
                  }}
                />
                <span
                  className="text-gray-400"
                  style={{
                    fontSize: isMobile ? '1rem' : '1.5rem',
                    fontWeight: 400,
                    letterSpacing: '-0.01em'
                  }}
                >
                  {bullet}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p
              className="text-white"
              style={{
                fontSize: isMobile ? '1.125rem' : '1.75rem',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                lineHeight: 1.4,
                padding: isMobile ? '0 1rem' : '0'
              }}
            >
              No necesitas más tecnología.{isMobile ? ' ' : <br />}
              Necesitas construir <span style={{ color: '#0DFD98' }}>el producto correcto</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 3 - Qué es */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-6xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center"
            style={{
              fontSize: isMobile ? '1.875rem' : '4.5rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Interacción México es un{" "}
            <span style={{ color: '#0DFD98' }}>estudio de producto digital</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
            style={{
              width: '80px',
              height: '2px',
              backgroundColor: '#1F1F1F',
              marginTop: '2rem',
              marginBottom: '2rem'
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-gray-300 text-center"
            style={{
              fontSize: isMobile ? '1.125rem' : '2rem',
              fontWeight: 400,
              maxWidth: '800px',
              lineHeight: 1.5,
              letterSpacing: '-0.02em',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Convertimos ideas en productos digitales funcionales
          </motion.p>
        </div>
      </section>

      {/* Section 4 - Qué hacemos */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-5xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center mb-6 md:mb-8"
            style={{
              fontSize: isMobile ? '2rem' : '3.5rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
            }}
          >
            Lo que hacemos
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 w-full max-w-2xl"
          >
            {["Estrategia de producto", "Diseño UX/UI", "Definición funcional", "Desarrollo de producto", "Lanzamiento de producto"].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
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
                    fontSize: isMobile ? '1.125rem' : '1.5rem',
                    fontWeight: 500,
                    letterSpacing: '-0.02em'
                  }}
                >
                  {service}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <p
              className="text-white"
              style={{
                fontSize: isMobile ? '1.125rem' : '1.75rem',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                lineHeight: 1.4,
                padding: isMobile ? '0 1rem' : '0'
              }}
            >
              No solo pensamos el producto.{isMobile ? ' ' : <br />}
              <span style={{ color: '#0DFD98' }}>Lo llevamos al mercado.</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 5 - Hero Lanzamiento */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-7xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center"
            style={{
              fontSize: isMobile ? '1.875rem' : '4.5rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              maxWidth: '900px',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Un producto no existe hasta que alguien lo usa
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 md:gap-6 py-6 md:py-8 flex-wrap"
            style={{ marginTop: isMobile ? '1.5rem' : '3rem' }}
          >
            {[
              { text: "Idea", highlight: false },
              { text: "Diseño", highlight: false },
              { text: "Construcción", highlight: false },
              { text: "Lanzamiento", highlight: true },
              { text: "Uso real", highlight: false },
              { text: "Evolución", highlight: false },
            ].map((step, index) => (
              <div key={index} className="flex items-center gap-2 md:gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  style={{
                    color: step.highlight ? '#0DFD98' : '#FFFFFF',
                    fontSize: isMobile ? '0.875rem' : '1.5rem',
                    fontWeight: step.highlight ? 600 : 400,
                    letterSpacing: '-0.02em'
                  }}
                >
                  {step.text}
                </motion.div>
                {index < 5 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-gray-600"
                    style={{ fontSize: isMobile ? '0.875rem' : '1.5rem' }}
                  >
                    →
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full max-w-4xl"
            style={{
              height: '1px',
              backgroundColor: '#1F1F1F',
              marginTop: '2rem'
            }}
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-8 flex-wrap"
          >
            {["claridad", "enfoque", "velocidad", "validación", "aprendizaje"].map((text, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-gray-600"
                style={{
                  fontSize: isMobile ? '0.75rem' : '0.875rem',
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
      </section>

      {/* Section 6 - Cómo trabajamos */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-5xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center mb-4"
            style={{
              fontSize: isMobile ? '2rem' : '3.5rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
            }}
          >
            Cómo trabajamos
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center space-y-6 w-full max-w-xl"
          >
            {["Entendemos el problema", "Diseñamos la solución", "Definimos el producto", "Construimos", "Lanzamos", "Evolucionamos"].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 w-full"
              >
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: isMobile ? '36px' : '48px',
                    height: isMobile ? '36px' : '48px',
                    borderRadius: '50%',
                    backgroundColor: '#111111',
                    border: '2px solid #0DFD98',
                    flexShrink: 0
                  }}
                >
                  <span
                    style={{
                      color: '#0DFD98',
                      fontSize: isMobile ? '1rem' : '1.25rem',
                      fontWeight: 600
                    }}
                  >
                    {index + 1}
                  </span>
                </div>
                <span
                  className="text-white"
                  style={{
                    fontSize: isMobile ? '1.125rem' : '1.5rem',
                    fontWeight: 400,
                    letterSpacing: '-0.02em'
                  }}
                >
                  {step}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <p
              className="text-white"
              style={{
                fontSize: isMobile ? '1.125rem' : '1.75rem',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                lineHeight: 1.4,
                padding: isMobile ? '0 1rem' : '0'
              }}
            >
              Menos suposiciones.{isMobile ? ' ' : <br />}
              Más <span style={{ color: '#0DFD98' }}>producto real</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 7 - Tipos de productos */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-5xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center mb-6"
            style={{
              fontSize: isMobile ? '2rem' : '3.5rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Qué tipo de productos creamos
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl"
          >
            {["Plataformas web", "Apps móviles", "Marketplaces", "CRMs", "Herramientas internas", "SaaS", "E-commerce"].map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
                viewport={{ once: true }}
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
                    fontSize: isMobile ? '1.125rem' : '1.375rem',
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
      </section>

      {/* Section 8 - Diferenciador */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-5xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center"
            style={{
              fontSize: isMobile ? '1.875rem' : '4rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.2,
              maxWidth: '900px',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            La mayoría diseña pantallas.{isMobile ? ' ' : <br />}
            Nosotros diseñamos <span style={{ color: '#0DFD98' }}>productos</span>.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col items-start space-y-5 mt-8"
          >
            {["Pensamos en negocio y usuario", "Conectamos diseño y tecnología", "Reducimos complejidad", "Construimos lo necesario"].map((bullet, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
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
                    fontSize: isMobile ? '1rem' : '1.5rem',
                    fontWeight: 400,
                    letterSpacing: '-0.01em'
                  }}
                >
                  {bullet}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p
              className="text-white"
              style={{
                fontSize: isMobile ? '1.125rem' : '1.75rem',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                lineHeight: 1.4,
                padding: isMobile ? '0 1rem' : '0'
              }}
            >
              No hacemos features.{isMobile ? ' ' : <br />}
              Construimos <span style={{ color: '#0DFD98' }}>soluciones</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 9 - Casos */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-6xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center mb-6 md:mb-8"
            style={{
              fontSize: isMobile ? '2rem' : '3.5rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
            }}
          >
            Casos / Aplicaciones
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center space-y-8 w-full max-w-3xl"
          >
            {[
              { from: "Idea", to: "MVP" },
              { from: "Producto", to: "Mejora" },
              { from: "Operación", to: "Digitalización" }
            ].map((caseItem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-8 w-full px-10 py-8 rounded-xl"
                style={{
                  backgroundColor: '#111111',
                  border: '1px solid #1F1F1F'
                }}
              >
                <span
                  className="text-gray-400"
                  style={{
                    fontSize: isMobile ? '1.25rem' : '2rem',
                    fontWeight: 400,
                    letterSpacing: '-0.02em'
                  }}
                >
                  {caseItem.from}
                </span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.15 }}
                  viewport={{ once: true }}
                  style={{
                    width: isMobile ? '50px' : '80px',
                    height: '2px',
                    backgroundColor: '#0DFD98',
                  }}
                />
                <span
                  style={{
                    fontSize: isMobile ? '1.25rem' : '2rem',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    color: '#0DFD98'
                  }}
                >
                  {caseItem.to}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 10 - Para quién */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-5xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center mb-6"
            style={{
              fontSize: isMobile ? '2rem' : '3.5rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
            }}
          >
            Para quién es
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center space-y-6 w-full max-w-2xl"
          >
            {["Empresas que quieren crear un producto digital", "Equipos que necesitan claridad", "Negocios con sistemas desordenados", "Emprendedores con una idea"].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-5 w-full px-8 py-6 rounded-lg"
                style={{
                  backgroundColor: '#111111',
                  border: '1px solid #1F1F1F'
                }}
              >
                <div
                  className="mt-2"
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: '#0DFD98',
                    flexShrink: 0
                  }}
                />
                <span
                  className="text-white"
                  style={{
                    fontSize: isMobile ? '1.125rem' : '1.5rem',
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.4
                  }}
                >
                  {item}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 11 - Cierre */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-6xl w-full flex flex-col items-center justify-center space-y-10 md:space-y-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-white text-center"
            style={{
              fontSize: isMobile ? '1.75rem' : '4rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.2,
              maxWidth: '1000px',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Un gran producto no se trata de tener más funcionalidades.
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center"
            style={{
              fontSize: isMobile ? '1.75rem' : '4rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.2,
              maxWidth: '1000px',
              color: '#0DFD98',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Se trata de resolver mejor.
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            style={{
              width: '120px',
              height: '2px',
              backgroundColor: '#1F1F1F',
              marginTop: '2rem',
              marginBottom: '2rem'
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6"
          >
            <div
              style={{
                display: 'inline-block',
                padding: isMobile ? '1.5rem' : '2.5rem',
                backgroundColor: 'rgba(245, 245, 245, 0.9)',
                borderRadius: '20px',
                border: '1px solid rgba(224, 224, 224, 0.9)'
              }}
            >
              <img
                src={logo}
                alt="Interacción México"
                style={{
                  width: isMobile ? '200px' : '350px',
                  height: 'auto',
                  display: 'block'
                }}
              />
            </div>
            <p
              className="text-gray-400"
              style={{
                fontSize: isMobile ? '1rem' : '1.5rem',
                fontWeight: 400,
                letterSpacing: '-0.02em',
                padding: isMobile ? '0 1rem' : '0'
              }}
            >
              Convierte ideas en productos digitales funcionales
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 12 - CTA */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 py-20">
        <div className="max-w-5xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center"
            style={{
              fontSize: isMobile ? '2rem' : '4.5rem',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              color: '#0DFD98',
              padding: isMobile ? '0 1rem' : '0'
            }}
          >
            Construyamos tu siguiente producto digital
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col items-center space-y-8 w-full max-w-2xl mt-12"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col items-center space-y-4"
            >
              {["Agenda una sesión", "Cuéntanos tu idea", "Revisamos tu producto"].map((action, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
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
                    className="text-gray-300"
                    style={{
                      fontSize: isMobile ? '1rem' : '1.375rem',
                      fontWeight: 400,
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {action}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.a
              href="https://wa.me/525510800182?text=Hola,%20me%20gustaría%20hablar%20sobre%20crear%20un%20producto%20digital"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-12 py-7 rounded-xl cursor-pointer transition-all duration-300 text-center"
              style={{
                backgroundColor: '#0DFD98',
                border: '2px solid #0DFD98',
                color: '#0B0B0B',
                fontSize: isMobile ? '1.25rem' : '1.75rem',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                textDecoration: 'none',
                display: 'block'
              }}
            >
              Enviar WhatsApp
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mt-12"
            style={{
              width: '120px',
              height: '2px',
              backgroundColor: '#0DFD98',
            }}
          />
        </div>
      </section>
    </div>
  );
}
