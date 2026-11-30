import Box from '@mui/material/Box'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden', bgcolor: '#f5f7fb' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, minWidth: 0, height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ flexShrink: 0 }}>
          <TopBar />
        </Box>
        <Box component="main" sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto', p: 3, pt: 1 }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}
