import type { Metadata } from 'next';
import Dock from '@/components/dock';
import Footer from '@/components/footer';
import ScrollProgress from '@/components/scroll-progress';
import FluidCursor from '@/components/fluid-cursor';
import Mascot from '@/components/mascot/mascot';
import Terminal from '@/components/terminal/terminal';

export const metadata: Metadata = {
  title: 'Diego Paez — Full Stack Developer & Tech Lead',
  description:
    'Diego Paez — Full Stack Developer y Tech Lead. Casi 5 años construyendo productos web, mobile y de IA. Liderazgo técnico, arquitectura y desarrollo.',
};

export default function LayoutHome({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FluidCursor />
      <ScrollProgress />
      <Dock />
      {children}
      <Footer />
      <Mascot />
      <Terminal />
    </>
  );
}
