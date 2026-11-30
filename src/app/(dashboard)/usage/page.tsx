'use client'

import Box from '@mui/material/Box'
import LinearProgress from '@mui/material/LinearProgress'
import Typography from '@mui/material/Typography'
import PageHeader from '../../components/PageHeader'
import Section from '../../components/Section'

const orgs = [
  { name: 'Acme Logistics', users: [240, 500], storage: [180, 500], api: [820, 1000] },
  { name: 'BlueWave Foods', users: [85, 150], storage: [22, 50], api: [310, 500] },
  { name: 'Nova Retail', users: [18, 25], storage: [4.8, 5], api: [90, 100] },
  { name: 'Orbit Supplies', users: [310, 500], storage: [260, 500], api: [640, 1000] },
]

function Meter({ label, used, limit, unit = '' }: { label: string; used: number; limit: number; unit?: string }) {
  const pct = Math.min(100, (used / limit) * 100)
  return (
    <Box sx={{ mb: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="body2">{label}</Typography>
        <Typography variant="body2" color="text.secondary">
          {used}
          {unit} / {limit}
          {unit}
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={pct}
        color={pct > 90 ? 'error' : pct > 75 ? 'warning' : 'primary'}
        sx={{ height: 8, borderRadius: 4 }}
      />
    </Box>
  )
}

export default function Page() {
  return (
    <>
      <PageHeader title="Usage & Limits" subtitle="Resource consumption per organization" />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2 }}>
        {orgs.map((o) => (
          <Section key={o.name} title={o.name}>
            <Meter label="Users" used={o.users[0]} limit={o.users[1]} />
            <Meter label="Storage" used={o.storage[0]} limit={o.storage[1]} unit=" GB" />
            <Meter label="API calls (k/day)" used={o.api[0]} limit={o.api[1]} />
          </Section>
        ))}
      </Box>
    </>
  )
}
