'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import HomeOutlined from '@mui/icons-material/HomeOutlined'
import BusinessOutlined from '@mui/icons-material/BusinessOutlined'
import LayersOutlined from '@mui/icons-material/LayersOutlined'
import CreditCardOutlined from '@mui/icons-material/CreditCardOutlined'
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined'
import QueryStatsOutlined from '@mui/icons-material/QueryStatsOutlined'
import PersonOutline from '@mui/icons-material/PersonOutline'
import WidgetsOutlined from '@mui/icons-material/WidgetsOutlined'
import SignalCellularAltOutlined from '@mui/icons-material/SignalCellularAltOutlined'
import HeadsetMicOutlined from '@mui/icons-material/HeadsetMicOutlined'
import VerifiedUserOutlined from '@mui/icons-material/VerifiedUserOutlined'
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined'
import InsightsOutlined from '@mui/icons-material/InsightsOutlined'
import SettingsOutlined from '@mui/icons-material/SettingsOutlined'

export const SIDEBAR_WIDTH = 264

const menu = [
  { label: 'Dashboard', href: '/', icon: HomeOutlined },
  { label: 'Organizations', href: '/organizations', icon: BusinessOutlined },
  { label: 'Subscription Plans', href: '/subscription-plans', icon: LayersOutlined },
  { label: 'Subscriptions', href: '/subscriptions', icon: CreditCardOutlined },
  { label: 'Billing & Invoices', href: '/billing', icon: ReceiptLongOutlined },
  { label: 'Usage & Limits', href: '/usage', icon: QueryStatsOutlined },
  { label: 'Platform Users & Roles', href: '/users', icon: PersonOutline },
  { label: 'Integrations', href: '/integrations', icon: WidgetsOutlined },
  { label: 'System Health', href: '/system-health', icon: SignalCellularAltOutlined },
  { label: 'Support & Requests', href: '/support', icon: HeadsetMicOutlined },
  { label: 'Security & Access', href: '/security', icon: VerifiedUserOutlined },
  { label: 'Audit Logs', href: '/audit-logs', icon: DescriptionOutlined },
  { label: 'Reports & Analytics', href: '/reports', icon: InsightsOutlined },
  { label: 'Platform Settings', href: '/settings', icon: SettingsOutlined },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          borderRight: '1px solid',
          borderColor: 'divider',
          px: 1.5,
        },
      }}
    >
      <Box sx={{ py: 2.5, px: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Replace with <Image src="/logo.png" .../> once the logo file is added to /public */}
        <img src="/logo.png" alt="Logo"  style={{ width: "100%", maxWidth: "224px", height: "auto" }} />
      </Box>

      <List sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        {menu.map(({ label, href, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
          return (
            <ListItemButton
              key={href}
              component={Link}
              href={href}
              selected={active}
              sx={{
                borderRadius: 2,
                py: 1,
                color: active ? 'primary.main' : 'text.primary',
                '&.Mui-selected': {
                  bgcolor: 'rgba(25, 118, 210, 0.1)',
                  '&:hover': { bgcolor: 'rgba(25, 118, 210, 0.15)' },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={label}
                primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 400 }}
              />
            </ListItemButton>
          )
        })}
      </List>

      <Box
        sx={{
          mt: 'auto',
          mb: 2,
          p: 2,
          borderRadius: 3,
          background: 'linear-gradient(180deg, #f3f7ff 0%, #dbe8ff 100%)',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1.5 }}>
          <Box sx={{ width: 56, height: 56, borderRadius: '50%', bgcolor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LayersOutlined color="primary" />
          </Box>
        </Box>
        <Typography variant="h6" fontWeight={700} color="primary" lineHeight={1.2}>
          Platform Operations
        </Typography>
        <Typography sx={{ fontSize: 11, mt: 0.5 }} color="text.secondary">
          Manage tenants, plans, limits, security and overall platform performance.
        </Typography>
        <Box sx={{ mt: 1.5, height: 3, borderRadius: 2, bgcolor: '#fff' }}>
          <Box sx={{ width: '25%', height: '100%', borderRadius: 2, bgcolor: 'primary.main' }} />
        </Box>
      </Box>
    </Drawer>
  )
}
