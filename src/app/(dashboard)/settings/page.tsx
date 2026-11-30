'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import Snackbar from '@mui/material/Snackbar'
import Switch from '@mui/material/Switch'
import TextField from '@mui/material/TextField'
import PageHeader from '../../components/PageHeader'
import Section from '../../components/Section'

export default function Page() {
  const [saved, setSaved] = useState(false)

  return (
    <>
      <PageHeader title="Platform Settings" subtitle="General configuration for the platform" />
      <Section title="General">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2 }}>
          <TextField label="Platform name" defaultValue="OXIVMS" />
          <TextField label="Support email" defaultValue="support@oxivms.com" />
          <TextField select label="Default currency" defaultValue="USD">
            <MenuItem value="USD">USD ($)</MenuItem>
            <MenuItem value="EUR">EUR (€)</MenuItem>
            <MenuItem value="GBP">GBP (£)</MenuItem>
            <MenuItem value="BDT">BDT (৳)</MenuItem>
          </TextField>
          <TextField select label="Timezone" defaultValue="Asia/Dhaka">
            <MenuItem value="Asia/Dhaka">Asia/Dhaka</MenuItem>
            <MenuItem value="UTC">UTC</MenuItem>
            <MenuItem value="Europe/London">Europe/London</MenuItem>
            <MenuItem value="America/New_York">America/New_York</MenuItem>
          </TextField>
        </Box>
      </Section>
      <Section title="Preferences">
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <FormControlLabel control={<Switch defaultChecked />} label="Allow new organization sign-ups" />
          <FormControlLabel control={<Switch defaultChecked />} label="Send email notifications to admins" />
          <FormControlLabel control={<Switch />} label="Maintenance mode" />
        </Box>
      </Section>
      <Button variant="contained" disableElevation onClick={() => setSaved(true)}>
        Save Changes
      </Button>
      <Snackbar open={saved} autoHideDuration={2500} onClose={() => setSaved(false)} message="Settings saved" />
    </>
  )
}
