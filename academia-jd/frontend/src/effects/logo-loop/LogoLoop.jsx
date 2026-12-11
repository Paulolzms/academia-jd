import { useEffect, useRef, useState } from "react";

export default function LogoLoop({
  logos,
  speed = 60,
  hoverSpeed = 12,
  logoHeight = 70,
}) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  const offset = useRef(0);
  const velocity = useRef(speed);
  const lastTime = useRef(0);

  const [hovered, setHovered] = useState(false);
  const [sequenceWidth, setSequenceWidth] = useState(0);
  const [copies, setCopies] = useState(2);

  // mede a sequência e o container, e remede quando algo mudar
  useEffect(() => {
    const container = containerRef.current;
    const sequence = trackRef.current?.children[0];
    if (!container || !sequence) return;

    const measure = () => {
      const seqW = sequence.getBoundingClientRect().width;
      const contW = container.getBoundingClientRect().width;
      if (!seqW) return;

      setSequenceWidth(seqW);
      // trilha precisa cobrir o container + 1 sequência de folga
      setCopies(Math.ceil(contW / seqW) + 1);
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    ro.observe(sequence); // dispara quando as imagens terminam de carregar

    return () => ro.disconnect();
  }, [logos]);

  useEffect(() => {
    if (!sequenceWidth) return;

    let frame;

    const animate = (time) => {
      if (!lastTime.current) lastTime.current = time;

      const dt = (time - lastTime.current) / 1000;
      lastTime.current = time;

      const target = hovered ? 0 : speed;
      velocity.current += (target - velocity.current) * 0.03;

      offset.current = (offset.current + velocity.current * dt) % sequenceWidth;

      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(${-offset.current}px)`;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [sequenceWidth, hovered, speed]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden w-full"
    >
      {/* fades (iguais ao que você já tem) */}

      <div ref={trackRef} className="flex w-max will-change-transform">
        {Array.from({ length: copies }, (_, copy) => (
          <div key={copy} className="flex items-center gap-16 pr-16">
            {logos.map((logo, i) => (
              <img
                key={`${copy}-${i}`}
                src={logo}
                alt=""
                draggable={false}
                style={{ height: logoHeight }}
                className="object-contain flex-shrink-0 grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-110 select-none"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}