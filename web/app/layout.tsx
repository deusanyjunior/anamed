import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import AuthSessionProvider from '../components/SessionProvider';
import AniahChat from '../components/AniahChat';
import VLibrasWidget from '../components/VLibrasWidget';
import AccessibilityZoom from '../components/AccessibilityZoom';
import BackToTop from '../components/BackToTop';

export const metadata: Metadata = {
  title: 'AnaMed — Anatomia Quiz & Atlas',
  description: 'Ferramenta para estudo e memorização de conteúdos sobre anatomia humana.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="container">
          <header className="site-header">
            <div className="site-header-row">
              <Link className="title" href="/">
                <span className="brand-gradient"><span className="brand-blue">Ana</span><span className="brand-red">Med</span></span>
                <span className="site-title-subtitle"> ⚕ Anatomia Quiz & Atlas</span>
              </Link>
              <AccessibilityZoom />
            </div>
          </header>
          <AuthSessionProvider>
            {children}
            <AniahChat />
            <BackToTop />
            <VLibrasWidget />
          </AuthSessionProvider>
          <footer className="site-footer">
            <p>Desenvolvido com apoio de IA, usando o Kiro com os modelos Claude Opus 5.5 e GPT 5.6 Sol.</p>
            <p>Inspirado na amizade com Ana Clara Anunciação e dedicado a ela e à Turma 94 de Medicina da EPM/UNIFESP.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
