'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Divider from '@mui/material/Divider'
import ListItemIcon from '@mui/material/ListItemIcon'
import Menu from '@mui/material/Menu'
import LogoutOutlined from '@mui/icons-material/LogoutOutlined'
import SettingsOutlined from '@mui/icons-material/SettingsOutlined'
import Avatar from '@mui/material/Avatar'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AddIcon from '@mui/icons-material/Add'
import BusinessOutlined from '@mui/icons-material/BusinessOutlined'
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown'
import LayersOutlined from '@mui/icons-material/LayersOutlined'
import NotificationsNoneOutlined from '@mui/icons-material/NotificationsNoneOutlined'
import SearchIcon from '@mui/icons-material/Search'

export default function TopBar() {
  const router = useRouter()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(t)
  }, [])

  const time = now
    ? now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })
    : '--:--'
  const date = now
    ? now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    : ''

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 3, py: 1.5, flexWrap: 'wrap' }}>
      {/* <Select
        size="small"
        defaultValue="all"
        sx={{ minWidth: 230, bgcolor: '#fff', fontSize: 13 }}
        startAdornment={<BusinessOutlined fontSize="small" color="primary" sx={{ mr: 1 }} />}
      >
        <MenuItem value="all">OXiVMS Platform - All Tenants</MenuItem>
        <MenuItem value="abc">ABC Corporation</MenuItem>
        <MenuItem value="gp">Global Pharma Ltd.</MenuItem>
      </Select> */}

      <TextField
        size="small"
        placeholder="Search tenants, plans, subscriptions, users, requests..."
        sx={{ flexGrow: 1, maxWidth: 520, bgcolor: '#fff', '& input': { fontSize: 13 } }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
      />

      <Box sx={{ flexGrow: 1 }} />

      <Box sx={{ textAlign: 'right' }}>
        <Typography sx={{ fontSize: 11 }}>UTC {time} {now ? 'AM' : ''}</Typography>
        <Typography sx={{ fontSize: 11 }}>{date}</Typography>
      </Box>

      <IconButton>
        <Badge badgeContent={12} color="error">
          <NotificationsNoneOutlined />
        </Badge>
      </IconButton>

      {/* <Button variant="contained" disableElevation startIcon={<AddIcon />} endIcon={<KeyboardArrowDown />} sx={{ textTransform: 'none', borderRadius: 2 }}>
        Create Tenant
      </Button> */}

      <Box
        onClick={(e) => setAnchor(e.currentTarget)}
        sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer' }}
      >
        <Avatar sx={{ bgcolor: 'primary.main' }}>
          <LayersOutlined />
        </Avatar>
        <Box>
          <Typography sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}>Ether Tech Admin</Typography>
          <Typography sx={{ fontSize: 11 }} color="text.secondary">
            Platform Super Admin
          </Typography>
        </Box>
        <KeyboardArrowDown fontSize="small" />
      </Box>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { minWidth: 180, mt: 1 } } }}
      >
        <MenuItem
          onClick={() => {
            setAnchor(null)
            router.push('/settings')
          }}
        >
          <ListItemIcon><SettingsOutlined fontSize="small" /></ListItemIcon>
          Settings
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => {
            setAnchor(null)
            router.push('/login')
          }}
          sx={{ color: 'error.main' }}
        >
          <ListItemIcon sx={{ color: 'inherit' }}><LogoutOutlined fontSize="small" /></ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  )
}
