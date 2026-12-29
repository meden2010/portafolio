import { useEffect, useRef } from 'react';
import { Download, FileCheck2, Sparkles, X } from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { content, locale } = usePreferences();
  const { cvFiles } = content.profile;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Light-dismiss fallback for browsers without closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      if (!dialog.open) return;
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dialog.open) return;
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointerup', onPointerUp);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const options = [
    {
      id: 'modern_es',
      title: 'CV Moderno (Español)',
      subtitle:
        locale === 'es'
          ? 'Diseño visual limpio para lectura humana y entrevistas.'
          : 'Clean visual layout for human review & interviews.',
      badge: locale === 'es' ? content.ui.labels.recommendedForLang : 'ES',
      href: cvFiles.modern_es,
      recommended: locale === 'es',
      ats: false,
    },
    {
      id: 'ats_es',
      title: 'CV ATS (Español)',
      subtitle:
        locale === 'es'
          ? 'Formato de una columna optimizado para filtros ATS.'
          : 'Single-column format optimized for ATS parsers.',
      badge: 'ATS · ES',
      href: cvFiles.ats_es,
      recommended: false,
      ats: true,
    },
    {
      id: 'modern_en',
      title: 'Modern Resume (English)',
      subtitle:
        locale === 'es'
          ? 'Versión visual en inglés para procesos internacionales.'
          : 'Visual English version for international hiring teams.',
      badge: locale === 'en' ? content.ui.labels.recommendedForLang : 'EN',
      href: cvFiles.modern_en,
      recommended: locale === 'en',
      ats: false,
    },
    {
      id: 'ats_en',
      title: 'ATS Resume (English)',
      subtitle:
        locale === 'es'
          ? 'Formato ATS en inglés listo para portales de empleo.'
          : 'ATS-friendly English format ready for job portals.',
      badge: 'ATS · EN',
      href: cvFiles.ats_en,
      recommended: false,
      ats: true,
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="cv-dialog"
      aria-labelledby="cv-dialog-title"
      data-testid="cv-modal"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
    >
      <div className="cv-dialog-header">
        <div>
          <h2 id="cv-dialog-title" className="cv-dialog-title">
            {locale === 'es' ? 'Descargar CV — 4 versiones' : 'Download Resume — 4 versions'}
          </h2>
          <p className="cv-dialog-lead">
            {locale === 'es'
              ? 'Elige formato Moderno (lectura humana) o ATS (sistemas de reclutamiento) en español o inglés.'
              : 'Choose Modern (human review) or ATS (applicant tracking systems) in Spanish or English.'}
          </p>
        </div>
        <button
          type="button"
          className="cv-dialog-close"
          aria-label={locale === 'es' ? 'Cerrar selector de CV' : 'Close resume picker'}
          data-testid="cv-modal-close"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="cv-dialog-grid">
        {options.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            data-testid={`cv-option-${item.id}`}
            className={`cv-option-card ${item.recommended ? 'is-recommended' : ''}`}
            onClick={() => dialogRef.current?.close()}
          >
            <div className="cv-option-top">
              <span className="cv-option-icon" aria-hidden="true">
                {item.ats ? <FileCheck2 size={16} /> : <Sparkles size={16} />}
              </span>
              <span className={`cv-option-badge ${item.recommended ? 'is-recommended' : ''}`}>
                {item.badge}
              </span>
            </div>
            <strong className="cv-option-title">{item.title}</strong>
            <span className="cv-option-sub">{item.subtitle}</span>
            <span className="cv-option-cta">
              <Download size={14} aria-hidden="true" />
              <span>
                {locale === 'es'
                  ? `Abrir PDF · ${item.ats ? '~245 KB' : '~1.2 MB'}`
                  : `Open PDF · ${item.ats ? '~245 KB' : '~1.2 MB'}`}
              </span>
            </span>
          </a>
        ))}
      </div>
    </dialog>
  );
}
