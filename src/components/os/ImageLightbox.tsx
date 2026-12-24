import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';

interface LightboxPayload {
  src: string;
  alt: string;
  caption?: string;
  darkSurface?: boolean;
}

interface ImageLightboxContextValue {
  openImage: (payload: LightboxPayload) => void;
  closeImage: () => void;
}

const ImageLightboxContext = createContext<ImageLightboxContextValue | null>(null);

export function ImageLightboxProvider({ children }: { children: ReactNode }) {
  const { locale } = usePreferences();
  const [item, setItem] = useState<LightboxPayload | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openImage = useCallback((payload: LightboxPayload) => {
    setZoomed(false);
    setItem(payload);
  }, []);

  const closeImage = useCallback(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    } else {
      setItem(null);
      setZoomed(false);
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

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

  return (
    <ImageLightboxContext.Provider value={{ openImage, closeImage }}>
      {children}
      <dialog
        ref={dialogRef}
        className="image-lightbox-dialog"
        aria-label={item?.caption || item?.alt || (locale === 'es' ? 'Vista ampliada' : 'Expanded image')}
        data-testid="image-lightbox"
        onClose={() => {
          if (dialogRef.current) {
            dialogRef.current.returnValue = '';
          }
          setItem(null);
          setZoomed(false);
        }}
      >
        {item && (
          <div className="image-lightbox-shell">
            <div className="image-lightbox-header">
              <p className="image-lightbox-title">{item.caption || item.alt}</p>
              <div className="image-lightbox-actions">
                <button
                  type="button"
                  className="image-lightbox-btn"
                  data-testid="image-lightbox-zoom"
                  aria-label={
                    zoomed
                      ? locale === 'es'
                        ? 'Ajustar a pantalla'
                        : 'Fit to screen'
                      : locale === 'es'
                        ? 'Acercar imagen'
                        : 'Zoom in'
                  }
                  onClick={() => setZoomed((prev) => !prev)}
                >
                  {zoomed ? <ZoomOut size={17} aria-hidden="true" /> : <ZoomIn size={17} aria-hidden="true" />}
                  <span className="image-lightbox-btn-label">
                    {zoomed
                      ? locale === 'es'
                        ? 'Ajustar'
                        : 'Fit'
                      : 'Zoom'}
                  </span>
                </button>
                <button
                  type="button"
                  className="image-lightbox-btn is-close"
                  data-testid="image-lightbox-close"
                  aria-label={locale === 'es' ? 'Cerrar imagen' : 'Close image'}
                  onClick={closeImage}
                >
                  <X size={18} aria-hidden="true" />
                  <span className="image-lightbox-btn-label">
                    {locale === 'es' ? 'Cerrar' : 'Close'}
                  </span>
                </button>
              </div>
            </div>

            <div
              className={`image-lightbox-stage ${zoomed ? 'is-zoomed' : ''} ${
                item.darkSurface ? 'is-dark-surface' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="image-lightbox-img"
                onClick={() => setZoomed((prev) => !prev)}
              />
            </div>
          </div>
        )}
      </dialog>
    </ImageLightboxContext.Provider>
  );
}

export function useImageLightbox(): ImageLightboxContextValue {
  const ctx = useContext(ImageLightboxContext);
  if (!ctx) {
    throw new Error('useImageLightbox must be used within ImageLightboxProvider');
  }
  return ctx;
}

interface ExpandableImageProps {
  src: string;
  alt: string;
  caption?: string;
  darkSurface?: boolean;
  style?: CSSProperties;
  buttonStyle?: CSSProperties;
}

export function ExpandableImage({
  src,
  alt,
  caption,
  darkSurface = false,
  style,
  buttonStyle,
}: ExpandableImageProps) {
  const { openImage } = useImageLightbox();
  const { locale } = usePreferences();

  const label =
    locale === 'es'
      ? `Ampliar imagen: ${caption || alt}`
      : `Expand image: ${caption || alt}`;

  return (
    <button
      type="button"
      className="expandable-img-btn"
      aria-label={label}
      data-testid="expandable-image"
      style={buttonStyle}
      onClick={() => openImage({ src, alt, caption, darkSurface })}
    >
      <img src={src} alt={alt} loading="lazy" decoding="async" style={style} />
    </button>
  );
}
