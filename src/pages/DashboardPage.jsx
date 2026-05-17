import {
  Box, Divider, Paper, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import CategoryChip from '../components/CategoryChip';
import StatusChip from '../components/StatusChip';
import { CATEGORY_META } from '../data/emails';
import { useEmails } from '../context/EmailsContext';

function StatCard({ label, value, unit, sub, valueColor }) {
  return (
    <Paper
      elevation={0}
      sx={{ border: '1px solid', borderColor: 'divider', p: 3, borderRadius: 2, flex: 1, minWidth: 150 }}
    >
      <Typography sx={{ fontSize: 11, fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.8 }}>
        {label}
      </Typography>
      <Stack direction="row" alignItems="baseline" spacing={0.5} mt={1}>
        <Typography sx={{ fontSize: 32, fontWeight: 700, color: valueColor || 'text.primary', lineHeight: 1.1 }}>
          {value}
        </Typography>
        {unit && <Typography variant="body2" color="text.secondary">{unit}</Typography>}
      </Stack>
      {sub && (
        <Typography sx={{ fontSize: 11, color: 'text.secondary', mt: 0.5 }}>{sub}</Typography>
      )}
    </Paper>
  );
}

export default function DashboardPage() {
  const { emails } = useEmails();

  const approved = emails.filter(e => e.status === 'approved').length;
  const rejected = emails.filter(e => e.status === 'rejected').length;
  const draftReady = emails.filter(e => e.status === 'draft_ready').length;
  const total = emails.length;
  const decided = approved + rejected;
  const approvalRate = decided > 0 ? Math.round((approved / decided) * 100) : 0;

  // Category distribution
  const catCounts = emails.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + 1;
    return acc;
  }, {});
  const categories = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);
  const maxCount = categories[0]?.[1] || 1;

  // Recent 5 sorted by date desc
  const recent = [...emails]
    .sort((a, b) => new Date(b.receivedAt) - new Date(a.receivedAt))
    .slice(0, 5);

  return (
    <Box sx={{ p: 3 }}>
      <Typography sx={{ fontSize: 24, fontWeight: 700, mb: 3 }}>Dashboard</Typography>

      {/* KPI row */}
      <Stack direction="row" spacing={2} flexWrap="wrap" mb={3} useFlexGap>
        <StatCard
          label="Draft Approval Rate"
          value={`${approvalRate}%`}
          sub={`${approved} zatwierdzone / ${decided} rozstrzygnięte`}
          valueColor={approvalRate >= 55 ? '#2e7d32' : '#e65100'}
        />
        <StatCard
          label="Wiadomości dziś"
          value={total}
          sub={`${draftReady} oczekuje na przegląd`}
        />
        <StatCard
          label="Avg. Handle Time"
          value="4,2"
          unit="min"
          sub="p50 - sesja pilotażowa"
        />
        <StatCard
          label="RAG Coverage"
          value="81%"
          sub="zapytań z dopasowaniem ≥ 0,72"
          valueColor="#1565c0"
        />
        <StatCard
          label="Uptime"
          value="99,8%"
          sub="ostatnie 30 dni"
          valueColor="#2e7d32"
        />
      </Stack>

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="flex-start">
        {/* Category distribution */}
        <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', p: 3, borderRadius: 2, minWidth: 280 }}>
          <Typography sx={{ fontWeight: 600, mb: 1.5 }}>Kategorie wiadomości</Typography>
          <Divider sx={{ mb: 2 }} />
          <Stack spacing={1.5}>
            {categories.map(([cat, count]) => (
              <Box key={cat}>
                <Stack direction="row" justifyContent="space-between" mb={0.5}>
                  <Typography sx={{ fontSize: 13 }}>
                    {CATEGORY_META[cat]?.label ?? cat}
                  </Typography>
                  <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{count}</Typography>
                </Stack>
                <Box sx={{ bgcolor: '#eeede9', borderRadius: 1, height: 6, overflow: 'hidden' }}>
                  <Box
                    sx={{ width: `${(count / maxCount) * 100}%`, height: '100%', bgcolor: '#b8a36d', borderRadius: 1 }}
                  />
                </Box>
              </Box>
            ))}
          </Stack>
        </Paper>

        {/* Recent activity */}
        <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', p: 3, borderRadius: 2, flex: 1 }}>
          <Typography sx={{ fontWeight: 600, mb: 1.5 }}>Ostatnia aktywność</Typography>
          <Divider sx={{ mb: 2 }} />
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Nadawca</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Kategoria</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Czas</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recent.map(email => (
                  <TableRow key={email.id}>
                    <TableCell>
                      <Typography variant="body2">{email.fromName}</Typography>
                      <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>{email.company}</Typography>
                    </TableCell>
                    <TableCell><CategoryChip category={email.category} /></TableCell>
                    <TableCell><StatusChip status={email.status} /></TableCell>
                    <TableCell>
                      <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>
                        {new Date(email.receivedAt).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Stack>
    </Box>
  );
}
