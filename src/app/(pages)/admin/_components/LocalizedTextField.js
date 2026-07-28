'use client';

import { ui } from './AdminUi';

export default function LocalizedTextField({
  label,
  value = { id: '', en: '' },
  onChange,
  placeholderId = 'Teks Indonesia',
  placeholderEn = 'English text',
  multiline = false,
}) {
  const baseClass = multiline ? ui.textarea : ui.input;
  const InputTag = multiline ? 'textarea' : 'input';

  return (
    <div className={ui.field}>
      <label className={ui.label}>{label}</label>
      <div className={ui.row}>
        <div className={ui.field}>
          <label className={ui.label}>ID</label>
          <InputTag
            className={baseClass}
            value={value?.id || ''}
            placeholder={placeholderId}
            onChange={(event) => onChange({ ...value, id: event.target.value })}
          />
        </div>
        <div className={ui.field}>
          <label className={ui.label}>EN</label>
          <InputTag
            className={baseClass}
            value={value?.en || ''}
            placeholder={placeholderEn}
            onChange={(event) => onChange({ ...value, en: event.target.value })}
          />
        </div>
      </div>
    </div>
  );
}