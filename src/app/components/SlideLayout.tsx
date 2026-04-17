import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router";

interface SlideLayoutProps {
  children: React.ReactNode;
  backgroundColor?: string;
}

export function SlideLayout({ children, backgroundColor = "#0B0B0B" }: SlideLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  // Obtener número de slide actual
  const getCurrentSlide = () => {
    const path = location.pathname;
    if (path === "/") return 1;
    const match = path.match(/\/slide\/(\d+)/);
    return match ? parseInt(match[1]) : 1;
  };

  const currentSlide = getCurrentSlide();
  const totalSlides = 12;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && currentSlide < totalSlides) {
        const nextSlide = currentSlide + 1;
        navigate(nextSlide === 1 ? "/" : `/slide/${nextSlide}`);
      } else if (e.key === "ArrowLeft" && currentSlide > 1) {
        const prevSlide = currentSlide - 1;
        navigate(prevSlide === 1 ? "/" : `/slide/${prevSlide}`);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, navigate]);

  const handleNext = () => {
    if (currentSlide < totalSlides) {
      const nextSlide = currentSlide + 1;
      navigate(nextSlide === 1 ? "/" : `/slide/${nextSlide}`);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 1) {
      const prevSlide = currentSlide - 1;
      navigate(prevSlide === 1 ? "/" : `/slide/${prevSlide}`);
    }
  };

  return (
    <div
      className="size-full flex items-center justify-center overflow-hidden relative"
      style={{
        backgroundColor,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
      }}
      onClick={(e) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        if (x > rect.width / 2) {
          handleNext();
        } else {
          handlePrev();
        }
      }}
    >
      {children}

      {/* Indicador de slide */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <div
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              navigate(index === 0 ? "/" : `/slide/${index + 1}`);
            }}
            className="cursor-pointer transition-all duration-300"
            style={{
              width: currentSlide === index + 1 ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              backgroundColor: currentSlide === index + 1 ? '#0DFD98' : '#333333',
            }}
          />
        ))}
      </div>

      {/* Número de slide */}
      <div
        className="absolute top-8 right-8"
        style={{
          color: backgroundColor === "#0B0B0B" ? '#333333' : '#E5E5E5',
          fontSize: '0.875rem',
          fontWeight: 500
        }}
      >
        {currentSlide} / {totalSlides}
      </div>
    </div>
  );
}