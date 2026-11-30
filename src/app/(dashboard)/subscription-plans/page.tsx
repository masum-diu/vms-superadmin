'use client'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import CheckIcon from '@mui/icons-material/Check'
import PageHeader from '../../components/PageHeader'

const plans = [
  { name: 'Starter', price: '$29', popular: false, features: ['Up to 25 users', '100 vendors', '5 GB storage', 'Email support'] },
  { name: 'Business', price: '$99', popular: true, features: ['Up to 150 users', '1,000 vendors', '50 GB storage', 'Priority support', 'API access'] },
  { name: 'Enterprise', price: '$299', popular: false, features: ['Unlimited users', 'Unlimited vendors', '500 GB storage', 'Dedicated manager', 'SSO & audit logs'] },
]

export default function Page() {
  return (
    <>
      <PageHeader title="Subscription Plans" subtitle="Plans available to organizations" action="New Plan" />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
        {plans.map((p) => (
          <Paper
            key={p.name}
            variant="outlined"
            sx={{ p: 3, borderRadius: 3, borderColor: p.popular ? 'primary.main' : undefined, borderWidth: p.popular ? 2 : 1 }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" fontWeight={600}>
                {p.name}
              </Typography>
              {p.popular && <Chip size="small" color="primary" label="Popular" />}
            </Box>
            <Typography variant="h4" fontWeight={700} sx={{ my: 1.5 }}>
              {p.price}
              <Typography component="span" color="text.secondary">
                {' '}
                /month
              </Typography>
            </Typography>
            {p.features.map((f) => (
              <Box key={f} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                <CheckIcon fontSize="small" color="success" />
                <Typography variant="body2">{f}</Typography>
              </Box>
            ))}
            <Button fullWidth variant={p.popular ? 'contained' : 'outlined'} disableElevation sx={{ mt: 2 }}>
              Edit Plan
            </Button>
          </Paper>
        ))}
      </Box>
    </>
  )
}
