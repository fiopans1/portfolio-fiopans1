import { useEffect, useState } from "react";

/**
 * Reveals text progressively. Disable it for reduced-motion users.
 * Characters are revealed in small batches to keep re-renders cheap.
 */
export function useTypewriter(
  text,
  { speed = 24, chunk = 2, enabled = true } = {},
) {
  const [output, setOutput] = useState(enabled ? "" : text);

  useEffect(() => {
    if (!enabled) {
      setOutput(text);
      return undefined;
    }

    if (!text) {
      setOutput("");
      return undefined;
    }

    const step = Math.max(1, chunk);
    let index = 0;
    setOutput("");

    const timer = window.setInterval(() => {
      index = Math.min(text.length, index + step);
      setOutput(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, speed);

    return () => window.clearInterval(timer);
  }, [text, speed, chunk, enabled]);

  return output;
}

export default useTypewriter;
