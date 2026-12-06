import type { Metadata } from "next";
import Dock from "../../components/dock";
import Footer from "../../components/footer";
import ScrollProgress from "../../components/scroll-progress";

export const metadata: Metadata = {
  title: "Diego Paez — Tech Lead & Full Stack Developer",
  description:
    "Diego Paez — Tech Lead y desarrollador full stack. Análisis, arquitectura y desarrollo de productos web, mobile y soluciones con IA.",
};

export default function LayoutHome({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ScrollProgress />
      <Dock />
      {children}
      <Footer />
    </>
  );
}
