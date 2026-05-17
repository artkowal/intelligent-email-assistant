import {
  Box, Chip, Paper, Stack, Tab, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Tabs, Typography,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CategoryChip from '../components/CategoryChip';
import PriorityChip from '../components/PriorityChip';
import StatusChip from '../components/StatusChip';
import { useEmails } from '../context/EmailsContext';

const FILTERS = [
  { value: 'all',        label: 'Wszystkie'    },
  { value: 'draft_ready',label: 'Draft gotowy' },
  { value: 'pilny',      label: 'Pilne'        },
  { value: 'done',       label: 'Zakończone'   },
];

const PRIORITY_ORDER = { pilny: 0, wysoki: 1, normalny: 2, niski: 3 };

function fmt(iso) {
  return new Date(iso).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
}

export default function InboxPage() {
  const { emails } = useEmails();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const filtered = emails.filter(e => {
    if (filter === 'draft_ready') return e.status === 'draft_ready';
    if (filter === 'pilny')       return e.priority === 'pilny';
    if (filter === 'done')        return e.status === 'approved' || e.status === 'rejected';
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const pd = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    return pd !== 0 ? pd : new Date(b.receivedAt) - new Date(a.receivedAt);
  });

  const draftCount = emails.filter(e => e.status === 'draft_ready').length;

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" spacing={2} mb={3}>
        <Typography sx={{ fontSize: 24, fontWeight: 700 }}>Skrzynka odbiorcza</Typography>
        {draftCount > 0 && (
          <Chip label={`${draftCount} do przeglądu`} color="primary" size="small" />
        )}
      </Stack>

      <Tabs
        value={filter}
        onChange={(_, v) => setFilter(v)}
        sx={{ mb: 2, borderBottom: '1px solid', borderColor: 'divider' }}
      >
        {FILTERS.map(f => <Tab key={f.value} value={f.value} label={f.label} />)}
      </Tabs>

      <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: '#fafaf8' }}>
              <TableCell sx={{ fontWeight: 600, width: 130 }}>Priorytet</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Nadawca</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Temat</TableCell>
              <TableCell sx={{ fontWeight: 600, width: 170 }}>Kategoria</TableCell>
              <TableCell sx={{ fontWeight: 600, width: 130 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600, width: 60 }}>Czas</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sorted.map(email => (
              <TableRow
                key={email.id}
                hover
                onClick={() => navigate(`/email/${email.id}`)}
                sx={{
                  cursor: 'pointer',
                  bgcolor: email.status === 'draft_ready' ? 'rgba(25,118,210,0.03)' : 'transparent',
                }}
              >
                <TableCell>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <PriorityChip priority={email.priority} />
                    {email.vip && (
                      <Chip
                        label="VIP"
                        size="small"
                        sx={{ bgcolor: '#b8a36d', color: '#fff', fontWeight: 700, fontSize: 10, height: 18, px: 0.2 }}
                      />
                    )}
                  </Stack>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={email.status === 'draft_ready' ? 600 : 400}>
                    {email.fromName}
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>
                    {email.company}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" noWrap sx={{ maxWidth: 340 }}>
                    {email.subject}
                  </Typography>
                </TableCell>
                <TableCell><CategoryChip category={email.category} /></TableCell>
                <TableCell><StatusChip status={email.status} /></TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>
                    {fmt(email.receivedAt)}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
            {sorted.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                  <Typography color="text.secondary">Brak wiadomości spełniających kryteria</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}