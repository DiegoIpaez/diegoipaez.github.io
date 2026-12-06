"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="shell footer mono">
      <span>
        © <span id="year">{year ?? ""}</span> DIEGO PÁEZ
      </span>
      <a href="#inicio">VOLVER ARRIBA ↑</a>
    </footer>
  );
}
