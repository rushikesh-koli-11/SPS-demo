import { useEffect, useState } from 'react';

const useCounter = (target, start = 0, duration = 1200, active = true) => {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!active) return undefined;
    let raf;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(start + (target - start) * progress);
      setCount(value);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, duration, start, target]);

  return count;
};

export default useCounter;
