import { Box, Divider, List, ListItemButton, ListItemText, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEmails } from '../context/EmailsContext';

const SIDEBAR_WIDTH = 220;
const BG = '#1a1a1a';
const GOLD = '#b8a36d';
const WHITE = '#fefaf2';

const NAV = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Skrzynka', path: '/inbox' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { emails } = useEmails();

  const pending = emails.filter(e => e.status === 'draft_ready' || e.status === 'pending').length;

  return (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        bgcolor: BG,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        color: WHITE,
      }}
    >
      <Box sx={{ p: 3, pb: 2 }}>
        <Typography sx={{ color: GOLD, fontWeight: 700, fontSize: 22, letterSpacing: 2 }}>
          IAOK
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, mt: 0.5 }}>
          Agent Dashboard
        </Typography>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

      <List sx={{ pt: 1.5, flex: 1 }}>
        {NAV.map(({ label, path }) => {
          const active =
            location.pathname === path ||
            (path === '/inbox' && location.pathname.startsWith('/email'));
          return (
            <ListItemButton
              key={path}
              onClick={() => navigate(path)}
              sx={{
                mx: 1,
                borderRadius: 1,
                mb: 0.5,
                color: active ? GOLD : 'rgba(255,255,255,0.7)',
                bgcolor: active ? 'rgba(184,163,109,0.13)' : 'transparent',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.06)' },
              }}
            >
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span>{label}</span>
                    {label === 'Skrzynka' && pending > 0 && (
                      <Box
                        sx={{
                          bgcolor: GOLD,
                          color: BG,
                          borderRadius: '10px',
                          px: 0.9,
                          fontSize: 11,
                          fontWeight: 700,
                          lineHeight: '18px',
                          minWidth: 18,
                          textAlign: 'center',
                        }}
                      >
                        {pending}
                      </Box>
                    )}
                  </Box>
                }
                primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 400 }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

      <Box sx={{ p: 2 }}>
        <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>
          Zalogowany jako
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, mt: 0.5, fontWeight: 500 }}>
          A. Kowalski
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: 11 }}>
          Agent obsługi
        </Typography>
      </Box>
    </Box>
  );
}