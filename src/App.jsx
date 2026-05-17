import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden', bgcolor: '#f7f6f3' }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, minHeight: '100vh', overflow: 'auto' }}>
        <Outlet />
      </Box>
    </Box>
  );
}

export default App;

