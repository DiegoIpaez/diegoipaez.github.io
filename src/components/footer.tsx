"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="shell footer mono">
      <span>
        © <span id="year">{year}</span> DIEGO PÁEZ
      </span>
      <a href="#inicio">VOLVER ARRIBA ↑</a>
    </footer>
  );
}
