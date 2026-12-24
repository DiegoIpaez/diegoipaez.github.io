'use client';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="shell footer mono">
      <span>
        © <span id="year">{CURRENT_YEAR}</span> DIEGO PÁEZ
      </span>
      <a href="#inicio">VOLVER ARRIBA ↑</a>
    </footer>
  );
}
