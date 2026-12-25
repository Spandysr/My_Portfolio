import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";

const AvatarScene = lazy(() => import("./AvatarScene"));

type AvatarStatus = "ready" | "error";

const AvatarPortrait = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [status, setStatus] = useState<AvatarStatus | "loading">("loading");

  const handleStatus = useCallback((nextStatus: AvatarStatus) => {
    setStatus(nextStatus);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setShouldLoad(true);
      },
      { rootMargin: "160px" }
    );
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const ready = status === "ready";

  return (
    <div
      className={`hero-art${ready ? " hero-art-ready" : ""}`}
      ref={containerRef}
      role="img"
      aria-label="Female 3D avatar in a developer-inspired scene"
    >
      <img className="avatar-fallback" src="/avatar-fallback.svg" alt="" aria-hidden="true" />
      {shouldLoad && (
        <Suspense fallback={null}>
          <AvatarScene active={isVisible} onStatus={handleStatus} />
        </Suspense>
      )}
      <p className="art-note" aria-live="polite">
        {status === "loading" && "Loading 3D portrait…"}
        {status === "ready" && "Animated 3D portrait"}
        {status === "error" && "Static artwork shown"}
      </p>
    </div>
  );
};

export default AvatarPortrait;
