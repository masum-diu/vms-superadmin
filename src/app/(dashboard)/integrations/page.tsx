'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Switch from '@mui/material/Switch'
import Typography from '@mui/material/Typography'
import PageHeader from '../../components/PageHeader'

const initial = [
  { name: 'Stripe', desc: 'Payment processing for subscriptions', on: true },
  { name: 'SendGrid', desc: 'Transactional email delivery', on: true },
  { name: 'Slack', desc: 'Alerts and notifications to channels', on: false },
  { name: 'Twilio', desc: 'SMS and OTP messaging', on: true },
  { name: 'Google SSO', desc: 'Single sign-on with Google Workspace', on: false },
  { name: 'AWS S3', desc: 'File and document storage', on: true },
  { name: 'Zapier', desc: 'Workflow automation', on: false },
  { name: 'QuickBooks', desc: 'Accounting sync', on: false },
]

export default function Page() {
  const [items, setItems] = useState(initial)

  const toggle = (name: string) =>
    setItems((prev) => prev.map((i) => (i.name === name ? { ...i, on: !i.on } : i)))

  return (
    <>
      <PageHeader title="Integrations" subtitle="Connect third-party services to the platform" />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(3, 1fr)' }, gap: 2 }}>
        {items.map((i) => (
          <Paper key={i.name} variant="outlined" sx={{ p: 2.5, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <Box>
              <Typography fontWeight={600}>{i.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {i.desc}
              </Typography>
              <Typography variant="caption" color={i.on ? 'success.main' : 'text.disabled'}>
                {i.on ? 'Connected' : 'Not connected'}
              </Typography>
            </Box>
            <Switch checked={i.on} onChange={() => toggle(i.name)} />
          </Paper>
        ))}
      </Box>
    </>
  )
}
