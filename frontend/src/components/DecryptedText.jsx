import React, { useEffect, useState, useRef } from "react";

const DecryptedText = ({ text, className = "", hoverTrigger = true, duration = 1000 }) => {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

  const triggerScramble = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    let iterations = 0;
    const intervalSpeed = 25;
    const totalSteps = duration / intervalSpeed;
    const increment = text.length / totalSteps;

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iterations) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      iterations += increment;
      if (iterations >= text.length) {
        clearInterval(intervalRef.current);
        setDisplayText(text);
      }
    }, intervalSpeed);
  };

  useEffect(() => {
    // Scramble on load
    triggerScramble();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={hoverTrigger ? triggerScramble : undefined}
    >
      {displayText}
    </span>
  );
};

export default DecryptedText;
