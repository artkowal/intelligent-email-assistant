import {
  Alert, Box, Button, Chip, CircularProgress, Divider,
  LinearProgress, Paper, Snackbar, Stack, Typography,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CategoryChip from '../components/CategoryChip';
import PriorityChip from '../components/PriorityChip';
import StatusChip from '../components/StatusChip';
import { useEmails } from '../context/EmailsContext';

function fmtDateTime(iso) {
  return new Date(iso).toLocaleString('pl-PL', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function SourceCard({ src }) {
  return (
    <Box sx={{ p: 1.5, bgcolor: '#f9f9f7', borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
        <Typography sx={{ fontSize: 11, fontWeight: 600 }}>{src.document}</Typography>
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 700,
            color: src.relevance >= 0.9 ? 'success.main' : src.relevance >= 0.8 ? 'warning.main' : 'text.secondary',
          }}
        >
          {Math.round(src.relevance * 100)}%
        </Typography>
      </Stack>
      <Typography sx={{ fontSize: 12, color: 'text.secondary', lineHeight: 1.55 }}>
        „{src.fragment}"
      </Typography>
    </Box>
  );
}

export default function EmailDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { emails, approve, reject, updateDraft } = useEmails();
  const email = emails.find(e => e.id === id);

  const [editing, setEditing] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [snackbar, setSnackbar] = useState(null);

  if (!email) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Wiadomość nie istnieje.</Typography>
        <Button onClick={() => navigate('/inbox')} sx={{ mt: 2 }}>← Wróć</Button>
      </Box>
    );
  }

  const canAct = email.status === 'draft_ready';

  const handleApprove = () => {
    approve(id);
    setSnackbar({ msg: 'Odpowiedź zatwierdzona i wysłana.', severity: 'success' });
    setTimeout(() => navigate('/inbox'), 1400);
  };

  const handleReject = () => {
    reject(id);
    setSnackbar({ msg: 'Draft odrzucony. Wiadomość przekazana do ręcznej obsługi.', severity: 'info' });
    setTimeout(() => navigate('/inbox'), 1400);
  };

  const handleEdit = () => {
    setDraftText(email.draft?.content ?? '');
    setEditing(true);
  };

  const handleSaveEdit = () => {
    updateDraft(id, draftText);
    setEditing(false);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200 }}>
      {/* Back */}
      <Button
        disableRipple
        onClick={() => navigate('/inbox')}
        sx={{
          mb: 2, p: 0, minWidth: 0, color: 'text.secondary',
          bgcolor: 'transparent', '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
        }}
      >
        ← Skrzynka odbiorcza
      </Button>

      {/* Header */}
      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', p: 3, mb: 2, borderRadius: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={2}>
          <Box>
            <Typography sx={{ fontSize: 20, fontWeight: 700, mb: 1 }}>{email.subject}</Typography>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              <Typography variant="body2" color="text.secondary">
                Od: <strong>{email.fromName}</strong> &lt;{email.from}&gt;
              </Typography>
              <Typography variant="body2" color="text.secondary">·</Typography>
              <Typography variant="body2" color="text.secondary">{email.company}</Typography>
              <Typography variant="body2" color="text.secondary">·</Typography>
              <Typography variant="body2" color="text.secondary">{fmtDateTime(email.receivedAt)}</Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            <PriorityChip priority={email.priority} />
            <CategoryChip category={email.category} />
            <StatusChip status={email.status} />
            {email.vip && (
              <Chip label="VIP" size="small" sx={{ bgcolor: '#b8a36d', color: '#fff', fontWeight: 700 }} />
            )}
          </Stack>
        </Stack>
      </Paper>

      {/* Two-column body */}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="flex-start">
        {/* Left: email body */}
        <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', p: 3, borderRadius: 2, flex: '0 0 54%' }}>
          <Typography sx={{ fontWeight: 600, mb: 1.5 }}>Treść wiadomości</Typography>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="body2" sx={{ whiteSpace: 'pre-line', lineHeight: 1.85 }}>
            {email.body}
          </Typography>
        </Paper>

        {/* Right: draft / status panel */}
        <Box sx={{ flex: 1, minWidth: 0 }}>

          {/* Pending */}
          {email.status === 'pending' && (
            <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', p: 3, borderRadius: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <CircularProgress size={18} thickness={4} />
                <Typography variant="body2" color="text.secondary">
                  Generowanie draftu odpowiedzi…
                </Typography>
              </Stack>
            </Paper>
          )}

          {/* Auto-ACK */}
          {email.status === 'auto_ack' && (
            <Paper
              elevation={0}
              sx={{ border: '1px solid', borderColor: 'warning.light', p: 3, borderRadius: 2, bgcolor: 'rgba(255,152,0,0.05)' }}
            >
              <Typography sx={{ fontWeight: 600, mb: 1 }}>Auto-ACK wysłany</Typography>
              <Typography variant="body2" color="text.secondary">
                Sprawa sklasyfikowana jako złożona / pilna. System automatycznie wysłał potwierdzenie odbioru
                o {fmtDateTime(email.autoAckSentAt)} z deklarowanym czasem odpowiedzi. Oczekuje na ręczną obsługę.
              </Typography>
            </Paper>
          )}

          {/* Approved / Rejected without draft */}
          {(email.status === 'approved' || email.status === 'rejected') && !email.draft && (
            <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', p: 3, borderRadius: 2 }}>
              <Typography sx={{ fontWeight: 600, mb: 1 }}>
                {email.status === 'approved' ? 'Odpowiedź wysłana' : 'Obsługa ręczna'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {email.status === 'approved'
                  ? 'Wiadomość zatwierdzona i wysłana do nadawcy.'
                  : 'Draft odrzucony. Wiadomość wymaga ręcznej obsługi przez agenta.'}
              </Typography>
            </Paper>
          )}

          {/* Draft panel */}
          {email.draft && (
            <Paper
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: canAct ? 'primary.light' : 'divider',
                p: 3,
                borderRadius: 2,
              }}
            >
              {/* Confidence bar */}
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography sx={{ fontWeight: 600 }}>Wygenerowany draft</Typography>
                <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>
                  Pewność: {Math.round(email.draft.confidence * 100)}%
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={email.draft.confidence * 100}
                color={
                  email.draft.confidence >= 0.85 ? 'success'
                  : email.draft.confidence >= 0.70 ? 'warning'
                  : 'error'
                }
                sx={{ mb: 2, height: 4, borderRadius: 2 }}
              />

              {email.draft.requiresCarefulReview && (
                <Alert severity="warning" sx={{ mb: 2, py: 0.5, fontSize: 13 }}>
                  Zawiera liczby lub daty - zweryfikuj przed zatwierdzeniem.
                </Alert>
              )}

              <Divider sx={{ mb: 2 }} />

              {/* Draft text */}
              {editing ? (
                <Box>
                  <textarea
                    value={draftText}
                    onChange={e => setDraftText(e.target.value)}
                    style={{
                      width: '100%',
                      minHeight: 200,
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: 13,
                      lineHeight: 1.75,
                      border: '1px solid #ddd',
                      borderRadius: 4,
                      padding: 12,
                      resize: 'vertical',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                  <Stack direction="row" spacing={1} my={1}>
                    <Button size="small" onClick={handleSaveEdit}>Zapisz</Button>
                    <Button size="small" variant="text" onClick={() => setEditing(false)}>
                      Anuluj
                    </Button>
                  </Stack>
                </Box>
              ) : (
                <Typography variant="body2" sx={{ whiteSpace: 'pre-line', lineHeight: 1.85, mb: 2.5 }}>
                  {email.draft.content}
                </Typography>
              )}

              {/* RAG sources */}
              <Divider sx={{ mb: 1.5 }} />
              <Typography sx={{ fontSize: 11, fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.8, mb: 1.5 }}>
                Źródła RAG
              </Typography>
              <Stack spacing={1}>
                {email.draft.sources.map((src, i) => <SourceCard key={i} src={src} />)}
              </Stack>

              {/* Actions */}
              {canAct && !editing && (
                <Stack direction="row" spacing={1.5} mt={3}>
                  <Button variant="contained" color="success" onClick={handleApprove} sx={{ flex: 1 }}>
                    Zatwierdź i wyślij
                  </Button>
                  <Button variant="outlined" onClick={handleEdit}
                    sx={{ flex: 1, borderColor: 'divider' }}>
                    Edytuj
                  </Button>
                  <Button variant="outlined" color="error" onClick={handleReject} sx={{ flex: 1 }}>
                    Odrzuć
                  </Button>
                </Stack>
              )}

              {/* Post-decision banner */}
              {!canAct && (email.status === 'approved' || email.status === 'rejected') && (
                <Alert severity={email.status === 'approved' ? 'success' : 'info'} sx={{ mt: 2, py: 0.5 }}>
                  {email.status === 'approved' ? 'Odpowiedź wysłana.' : 'Draft odrzucony - obsługa ręczna.'}
                </Alert>
              )}
            </Paper>
          )}
        </Box>
      </Stack>

      <Snackbar
        open={!!snackbar}
        autoHideDuration={3000}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar?.severity} onClose={() => setSnackbar(null)}>
          {snackbar?.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
