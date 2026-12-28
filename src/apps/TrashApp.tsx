import { FileX2 } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';
import { getSessionEggCode } from '../utils/easterEgg';

export function TrashApp() {
  const { content, locale } = usePreferences();
  const trashCode = getSessionEggCode('trash');

  return (
    <div className="stack-md">
      {content.trashItems.map((item) => (
        <div key={item.name} className="surface-panel">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 4,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12.5,
              fontWeight: 600,
            }}
          >
            <FileX2 size={15} />
            <span>{item.name}</span>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>{item.note}</p>
        </div>
      ))}

      <p
        className="egg-clue-inline"
        data-testid="egg-clue-trash"
      >
        {locale === 'es'
          ? `[debug] frag 1/3: ${trashCode} · prueba "unlock" en Terminal`
          : `[debug] frag 1/3: ${trashCode} · try "unlock" in Terminal`}
      </p>
    </div>
  );
}
