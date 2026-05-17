import { Chip } from '@mui/material';

const CONFIG = {
  niski:   { label: 'Niski',   color: 'default' },
  normalny:{ label: 'Normalny',color: 'primary' },
  wysoki:  { label: 'Wysoki',  color: 'warning' },
  pilny:   { label: 'Pilny',   color: 'error'   },
};

export default function PriorityChip({ priority, size = 'small' }) {
  const { label, color } = CONFIG[priority] ?? CONFIG.normalny;
  return <Chip label={label} color={color} size={size} />;
}
