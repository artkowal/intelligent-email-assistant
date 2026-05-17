import { Chip } from '@mui/material';
import { CATEGORY_META } from '../data/emails';

export default function CategoryChip({ category, size = 'small' }) {
  const label = CATEGORY_META[category]?.label ?? category;
  return <Chip label={label} variant="outlined" size={size} />;
}
