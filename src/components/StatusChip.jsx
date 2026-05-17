import { Chip } from '@mui/material';

const CONFIG = {
  draft_ready: { label: 'Draft gotowy', color: 'primary'  },
  pending:     { label: 'W kolejce',    color: 'default'  },
  approved:    { label: 'Wysłano',      color: 'success'  },
  rejected:    { label: 'Odrzucono',    color: 'default'  },
  auto_ack:    { label: 'Auto-ACK',     color: 'warning'  },
};

export default function StatusChip({ status, size = 'small' }) {
  const { label, color } = CONFIG[status] ?? { label: status, color: 'default' };
  return <Chip label={label} color={color} size={size} />;
}