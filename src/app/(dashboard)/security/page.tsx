'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Switch from '@mui/material/Switch'
import Typography from '@mui/material/Typography'
import PageHeader from '../../components/PageHeader'
import Section from '../../components/Section'
import DataTable from '../../components/DataTable'

const policies = [
  { key: 'mfa', label: 'Require two-factor authentication', desc: 'All platform staff must use 2FA', on: true },
  { key: 'sso', label: 'Enforce SSO for staff', desc: 'Disable password login for staff accounts', on: false },
  { key: 'ip', label: 'IP allow-list', desc: 'Restrict admin access to approved IP ranges', on: true },
  { key: 'timeout', label: 'Auto logout after 30 minutes', desc: 'End idle sessions automatically', on: true },
]

const sessions = [
  { user: 'Kapil Sharma', ip: '103.21.44.10', device: 'Chrome / Windows', location: 'Dhaka, BD', started: '2026-11-30 09:12', status: 'Active' },
  { user: 'Rina Das', ip: '103.21.44.58', device: 'Safari / macOS', location: 'Dhaka, BD', started: '2026-11-30 08:40', status: 'Active' },
  { user: 'Tom Hardy', ip: '81.2.69.142', device: 'Firefox / Linux', location: 'London, UK', started: '2026-11-29 17:05', status: 'Disabled' },
]

export default function Page() {
  const [state, setState] = useState<Record<string, boolean>>(Object.fromEntries(policies.map((p) => [p.key, p.on])))

  return (
    <>
      <PageHeader title="Security & Access" subtitle="Access policies and active sessions" />
      <Section title="Security Policies">
        {policies.map((p) => (
          <Box key={p.key} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1 }}>
            <Box>
              <Typography fontWeight={500}>{p.label}</Typography>
              <Typography variant="body2" color="text.secondary">
                {p.desc}
              </Typography>
            </Box>
            <Switch checked={state[p.key]} onChange={() => setState((s) => ({ ...s, [p.key]: !s[p.key] }))} />
          </Box>
        ))}
      </Section>
      <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1.5 }}>
        Recent Sessions
      </Typography>
      <DataTable
        searchable={false}
        columns={[
          { key: 'user', label: 'User' },
          { key: 'ip', label: 'IP Address' },
          { key: 'device', label: 'Device' },
          { key: 'location', label: 'Location' },
          { key: 'started', label: 'Started' },
          { key: 'status', label: 'Status', status: true },
        ]}
        rows={sessions}
      />
    </>
  )
}
