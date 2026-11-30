'use client'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import PageHeader from '../../components/PageHeader'
import StatCard, { StatGrid } from '../../components/StatCard'
import Section from '../../components/Section'

const revenue = [
  { m: 'Jun', v: 31 },
  { m: 'Jul', v: 34 },
  { m: 'Aug', v: 36 },
  { m: 'Sep', v: 40 },
  { m: 'Oct', v: 44.5 },
  { m: 'Nov', v: 48.2 },
]

const growth = [
  { m: 'Jun', v: 92 },
  { m: 'Jul', v: 98 },
  { m: 'Aug', v: 105 },
  { m: 'Sep', v: 112 },
  { m: 'Oct', v: 122 },
  { m: 'Nov', v: 128 },
]

function Bars({ data, unit, color }: { data: { m: string; v: number }[]; unit: string; color: string }) {
  const max = Math.max(...data.map((d) => d.v))
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 200 }}>
      {data.map((d) => (
        <Box key={d.m} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
          <Typography variant="caption" color="text.secondary">
            {unit === '$' ? `$${d.v}k` : d.v}
          </Typography>
          <Box sx={{ width: '100%', maxWidth: 48, height: `${(d.v / max) * 80}%`, bgcolor: color, borderRadius: '6px 6px 0 0' }} />
          <Typography variant="caption" sx={{ mt: 0.5 }}>
            {d.m}
          </Typography>
        </Box>
      ))}
    </Box>
  )
}

export default function Page() {
  return (
    <>
      <PageHeader title="Reports & Analytics" subtitle="Revenue and growth trends (last 6 months)" />
      <StatGrid>
        <StatCard label="Revenue (6 mo)" value="$234k" hint="+54% since Jun" />
        <StatCard label="New Organizations" value="36" hint="+9 vs prev. period" />
        <StatCard label="Churn Rate" value="1.8%" hint="-0.3%" />
        <StatCard label="ARPU" value="$377" hint="+$12" />
      </StatGrid>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, gap: 2 }}>
        <Section title="Monthly Revenue">
          <Bars data={revenue} unit="$" color="#1976d2" />
        </Section>
        <Section title="Total Organizations">
          <Bars data={growth} unit="" color="#2e7d32" />
        </Section>
      </Box>
    </>
  )
}
