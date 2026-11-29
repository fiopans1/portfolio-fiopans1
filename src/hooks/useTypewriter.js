import { useEffect, useState } from "react";

/**
 * Reveals text progressively. Disable it for reduced-motion users.
 */
export function useTypewriter(text, { speed = 16, enabled = true } = {}) {
  const [output, setOutput] = useState(enabled ? "" : text);

  useEffect(() => {
    if (!enabled) {
      setOutput(text);
      return undefined;
    }

    setOutput("");
    let index = 0;

    const timer = window.setInterval(() => {
      index += 1;
      setOutput(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, speed);

    return () => window.clearInterval(timer);
  }, [text, speed, enabled]);

  return output;
}

export default useTypewriter;
