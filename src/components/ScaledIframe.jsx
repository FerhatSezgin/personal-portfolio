import { useEffect, useRef, useState } from 'react';

const BASE_WIDTH = 1280;
const BASE_HEIGHT = 800;

const ScaledIframe = ({ src, title }) => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.32);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / BASE_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: '#f8fafc',
      }}
    >
      <iframe
        src={src}
        title={title}
        loading="lazy"
        tabIndex={-1}
        scrolling="no"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT}px`,
          border: 0,
          pointerEvents: 'none',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      />
    </div>
  );
};

export default ScaledIframe;

