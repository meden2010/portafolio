import { FileX2 } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';

export function TrashApp() {
  const { content } = usePreferences();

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
    </div>
  );
}
