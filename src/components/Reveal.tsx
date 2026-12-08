import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Décalage d'apparition en ms (cascade entre cards d'une même grille). */
  delay?: number;
  /** Ampleur de la translation de départ — classes littérales pour le JIT Tailwind. */
  offset?: 'none' | 'sm' | 'lg';
}

const OFFSET_CLASSES: Record<NonNullable<RevealProps['offset']>, string> = {
  none: '',
  sm: 'translate-y-3',
  lg: 'translate-y-6',
};

/**
 * Révélation au scroll via IntersectionObserver — zéro dépendance.
 * - Se déclenche une seule fois (`disconnect` à l'intersection).
 * - Filet de sécurité : contenu visible après 1200ms même si l'observer
 *   ne s'exécute pas (impression, capture, environnement exotique).
 * - Sous prefers-reduced-motion, la translation est neutralisée via
 *   motion-reduce: — seul un fondu doux reste.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0, offset = 'lg' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    // Filet de sécurité : le contenu reste visible même si l'observateur
    // ne se déclenche pas (impression, capture, navigation particulière).
    const fallback = window.setTimeout(() => setVisible(true), 1200);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            window.clearTimeout(fallback);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : `opacity-0 ${OFFSET_CLASSES[offset]}`
      } motion-reduce:translate-y-0 motion-reduce:opacity-100 ${className}`}
    >
      {children}
    </div>
  );
};
