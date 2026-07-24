'use client';

export default function LocalizedTextField({
  label,
  value = { id: '', en: '' },
  onChange,
  placeholderId = 'Teks Indonesia',
  placeholderEn = 'English text',
  multiline = false,
}) {
  const baseClass = 'adm-input';
  const InputTag = multiline ? 'textarea' : 'input';

  return (
    <div className="adm-field">
      <label className="adm-label">{label}</label>
      <div className="adm-form-row">
        <div className="adm-field">
          <label className="adm-label">ID</label>
          <InputTag
            className={baseClass}
            value={value?.id || ''}
            placeholder={placeholderId}
            onChange={(event) => onChange({ ...value, id: event.target.value })}
          />
        </div>
        <div className="adm-field">
          <label className="adm-label">EN</label>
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