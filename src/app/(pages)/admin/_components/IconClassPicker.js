'use client';

import { ui } from './AdminUi';

export const ADMIN_ICON_OPTIONS = [
  { value: 'fas fa-code', label: 'Code' },
  { value: 'fas fa-server', label: 'Server' },
  { value: 'fas fa-laptop-code', label: 'Laptop Code' },
  { value: 'fas fa-database', label: 'Database' },
  { value: 'fas fa-network-wired', label: 'Network' },
  { value: 'fas fa-cloud', label: 'Cloud' },
  { value: 'fas fa-shield-halved', label: 'Security' },
  { value: 'fas fa-screwdriver-wrench', label: 'Tools' },
  { value: 'fas fa-gear', label: 'Settings' },
  { value: 'fas fa-terminal', label: 'Terminal' },
  { value: 'fas fa-cubes', label: 'Architecture' },
  { value: 'fas fa-microchip', label: 'Infrastructure' },
  { value: 'fas fa-building', label: 'Building' },
  { value: 'fas fa-briefcase', label: 'Briefcase' },
  { value: 'fas fa-layer-group', label: 'Layer Group' },
  { value: 'fas fa-star', label: 'Star' },
  { value: 'fas fa-bolt', label: 'Bolt' },
  { value: 'fas fa-user', label: 'User' },
  { value: 'fab fa-react', label: 'React' },
  { value: 'fab fa-node-js', label: 'Node.js' },
  { value: 'fab fa-js', label: 'JavaScript' },
  { value: 'fab fa-python', label: 'Python' },
  { value: 'fab fa-docker', label: 'Docker' },
  { value: 'fas fa-circle', label: 'Circle' },
];

export default function IconClassPicker({
  label,
  value,
  onChange,
  options = ADMIN_ICON_OPTIONS,
  placeholder = 'Icon class (opsional custom)',
  previewFallback = 'fas fa-circle',
  allowCustomInput = true,
}) {
  return (
    <div className={ui.field}>
      {label ? <label className={ui.label}>{label}</label> : null}
      <div className="flex items-center gap-2">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#34445E] bg-[#0B111C] text-cyan-200">
          <i className={value || previewFallback} />
        </span>
        <select
          className={`${ui.input} h-10`}
          value={value || options[0]?.value || ''}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {allowCustomInput ? (
        <input
          className={ui.input}
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      ) : null}
    </div>
  );
}
