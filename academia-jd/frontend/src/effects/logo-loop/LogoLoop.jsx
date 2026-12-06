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

  // mede a largura da primeira sequência
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;

      const firstSequence =
        trackRef.current.children[0];

      if (!firstSequence) return;

      setSequenceWidth(firstSequence.scrollWidth);
    };

    measure();

    window.addEventListener("resize", measure);

    return () =>
      window.removeEventListener("resize", measure);
  }, [logos]);

  useEffect(() => {
    if (!sequenceWidth) return;

    let frame;

    const animate = (time) => {
      if (!lastTime.current)
        lastTime.current = time;

      const dt =
        (time - lastTime.current) / 1000;

      lastTime.current = time;

      // velocidade suave
      const target =
        hovered ? 0 : speed;

      velocity.current +=
        (target - velocity.current) * 0.03;

      offset.current += velocity.current * dt;

      if (offset.current >= sequenceWidth) {
        offset.current -= sequenceWidth;
      }

      if (trackRef.current) {
        trackRef.current.style.transform =
          `translateX(${-offset.current}px)`;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [sequenceWidth, hovered, speed, hoverSpeed]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="
        relative
        overflow-hidden
        w-full
      "
    >
      {/* fade esquerdo */}

      <div
        className="
          absolute
          left-0
          top-0
          z-20
          h-full
          w-28
          pointer-events-none
          bg-gradient-to-r
          from-white
          dark:from-neutral-900
          to-transparent
        "
      />

      {/* fade direito */}

      <div
        className="
          absolute
          right-0
          top-0
          z-20
          h-full
          w-28
          pointer-events-none
          bg-gradient-to-l
          from-white
          dark:from-neutral-900
          to-transparent
        "
      />

      <div
        ref={trackRef}
        className="
          flex
          w-max
          will-change-transform
        "
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="
              flex
              items-center
              gap-16
              pr-16
            "
          >
            {logos.map((logo, i) => (
              <img
                key={`${copy}-${i}`}
                src={logo}
                alt=""
                draggable={false}
                style={{
                  height: logoHeight,
                }}
                className="
                  object-contain
                  flex-shrink-0

                  grayscale
                  opacity-60

                  transition-all
                  duration-300

                  hover:grayscale-0
                  hover:opacity-100
                  hover:scale-110

                  select-none
                "
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}