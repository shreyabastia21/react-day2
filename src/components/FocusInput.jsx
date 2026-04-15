import { useRef, useEffect } from "react";

export default function FocusInput() {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="card">
      <h3>🎯 Focus Input</h3>
      <input ref={inputRef} placeholder="Auto focus input" />
    </div>
  );
}