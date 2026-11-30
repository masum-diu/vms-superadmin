'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Link from '@mui/material/Link'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import PersonOutline from '@mui/icons-material/PersonOutline'
import VerifiedUserOutlined from '@mui/icons-material/VerifiedUserOutlined'
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined'
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined'
import QueryStatsOutlined from '@mui/icons-material/QueryStatsOutlined'
import StarBorderOutlined from '@mui/icons-material/StarBorderOutlined'
import EmailOutlined from '@mui/icons-material/EmailOutlined'
import LockOutlined from '@mui/icons-material/LockOutlined'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import ArrowForward from '@mui/icons-material/ArrowForward'

const features = [
  { title: 'Vendor Onboarding', text: 'Faster, compliant onboarding', icon: PersonOutline, color: '#1677ff', bg: '#e8f0ff' },
  { title: 'Compliance Review', text: 'Mitigate risk with confidence', icon: VerifiedUserOutlined, color: '#2db55d', bg: '#e3f7ea' },
  { title: 'Approval Workflow', text: 'Streamlined procurement flow', icon: AccountTreeOutlined, color: '#6d5de6', bg: '#eceaff' },
  { title: 'RFQ / RFP / Tender', text: 'Manage sourcing efficiently', icon: DescriptionOutlined, color: '#f08c00', bg: '#fff0dc' },
  { title: 'Quotation Evaluation', text: 'Data-driven decision making', icon: QueryStatsOutlined, color: '#1677ff', bg: '#e8f0ff' },
  { title: 'Performance Tracking', text: 'Build stronger supplier relationships', icon: StarBorderOutlined, color: '#6d5de6', bg: '#eceaff' },
]

const miniStats = [
  { label: 'Total Vendors', value: '248', hint: '↑ 12%', up: true },
  { label: 'Pending Approvals', value: '18', hint: '↓ 8%', up: false },
  { label: 'Active RFQs', value: '12', hint: '↑ 20%', up: true },
  { label: 'Compliance Rate', value: '96%', hint: '↑ 4%', up: true },
]

const sideItems = ['Dashboard', 'Vendors', 'Procurement', 'Approvals', 'Compliance', 'Reports', 'Settings']
const bars = [22, 32, 30, 48, 58, 72]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']

function LaptopPreview() {
  return (
    <Box
      sx={{
        position: 'absolute',
        left: '7%',
        bottom: '-12%',
        width: '88%',
        height: '52%',
        bgcolor: '#fff',
        border: '10px solid #1f2937',
        borderRadius: '28px',
        boxShadow: '0 30px 60px rgba(15,23,42,0.35)',
        transform: 'perspective(1400px) rotateX(10deg) rotateZ(-3deg)',
        transformOrigin: 'bottom left',
        overflow: 'hidden',
        display: 'flex',
      }}
    >
      <Box sx={{ width: '21%', p: '14px', borderRight: '1px solid #eef0f4' }}>
        <Typography sx={{ fontWeight: 800, color: '#1677ff', fontSize: 15, mb: '12px' }}>OXiVMS</Typography>
        {sideItems.map((s, i) => (
          <Box key={s} sx={{ fontSize: 10, py: '7px', px: '8px', mb: '2px', borderRadius: '6px', bgcolor: i === 0 ? '#e8f0ff' : 'transparent', color: i === 0 ? '#1677ff' : '#374151', fontWeight: i === 0 ? 600 : 400 }}>
            {s}
          </Box>
        ))}
      </Box>
      <Box sx={{ flex: 1, p: '14px', bgcolor: '#f8fafd' }}>
        <Typography sx={{ fontWeight: 700, fontSize: 16 }}>Dashboard</Typography>
        <Typography sx={{ fontSize: 8, color: 'text.secondary', mb: '10px' }}>Overview of your vendor management activities</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', mb: '10px' }}>
          {miniStats.map((s) => (
            <Box key={s.label} sx={{ bgcolor: '#fff', borderRadius: '8px', p: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
              <Typography sx={{ fontSize: 8, color: 'text.secondary' }}>{s.label}</Typography>
              <Typography sx={{ fontWeight: 700, fontSize: 20, lineHeight: 1.2 }}>{s.value}</Typography>
              <Typography sx={{ fontSize: 8, color: s.up ? '#16a34a' : '#dc2626' }}>{s.hint}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '8px' }}>
          <Box sx={{ bgcolor: '#fff', borderRadius: '8px', p: '8px' }}>
            <Typography sx={{ fontSize: 9, fontWeight: 600 }}>Vendor Onboarding Trend</Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '10px', height: 70, mt: '6px' }}>
              {bars.map((h, i) => (
                <Box key={i} sx={{ flex: 1, textAlign: 'center' }}>
                  <Box sx={{ height: h, bgcolor: '#3b82f6', borderRadius: '3px 3px 0 0' }} />
                  <Typography sx={{ fontSize: 7 }}>{months[i]}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
          <Box sx={{ bgcolor: '#fff', borderRadius: '8px', p: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Box sx={{ width: 64, height: 64, borderRadius: '50%', flexShrink: 0, background: 'conic-gradient(#1677ff 0 68%, #22c55e 68% 86%, #f59e0b 86% 96%, #ef4444 96% 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Box sx={{ width: 42, height: 42, bgcolor: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12 }}>248</Box>
            </Box>
            <Box sx={{ fontSize: 7, lineHeight: 1.8 }}>Active 68%<br />Under Review 18%<br />Pending 10%<br />Inactive 4%</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default function LoginPage() {
  const router = useRouter()
  const [show, setShow] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const fitRef = useRef<HTMLDivElement>(null)
  const [imgFailed, setImgFailed] = useState(false)

  // Scale the form so it always fits the viewport height (no scrolling)
  useLayoutEffect(() => {
    const fit = () => {
      const el = fitRef.current
      if (!el) return
      el.style.zoom = '1'
      const byHeight = (window.innerHeight - 80) / el.offsetHeight
      const parentWidth = el.parentElement ? el.parentElement.clientWidth - 32 : el.offsetWidth
      const byWidth = parentWidth / el.offsetWidth
      // never grow past normal size; shrink on small screens so it always fits
      // laptop screens get a smaller form; big monitors keep full size
      const base = window.innerWidth < 1700 ? 0.8 : 1
      el.style.zoom = String(Math.min(base, byHeight, byWidth))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push('/')
  }

  const inputSx = {
    '& .MuiOutlinedInput-root': {
      height: 48,
      borderRadius: '4px',
      bgcolor: '#fff',
      fontSize: 15,
      pl: '14px',
      boxShadow: '0 2px 8px rgba(16,24,40,0.08)',
      '& fieldset': { borderColor: '#f5f5f5', borderWidth: 1 },
      '&:hover fieldset': { borderColor: '#b8c0cc' },
      '&.Mui-focused fieldset': { borderColor: '#0a63e8', borderWidth: 1 },
    },
    '& .MuiInputAdornment-root': { mr: '12px' },
    '& input': { p: 0, height: '100%' },
    '& input::placeholder': { color: '#9ca3af', opacity: 1 },
    '& input:-webkit-autofill': {
      WebkitBoxShadow: '0 0 0 100px #fff inset',
      WebkitTextFillColor: '#111827',
    },
  }

  return (
    <Box sx={{ height: '100dvh', overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'min(100dvh, 72vw) minmax(0, 1fr)' }, bgcolor: '#f8f8f8' }}>
      {/* ---------- left: branding ---------- */}
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'relative',
          overflow: 'hidden',
          height: '100dvh',
        
        }}
      >
        {/* Full design image. If /login-left.png is missing, the CSS version below is shown. */}
        {!imgFailed && (
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: -40,
              backgroundImage: 'url(/login-left.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center top',
              filter: 'blur(30px) saturate(1.1)',
            }}
          />
        )}
        {!imgFailed && (
          <img
            src="/login-left.png"
            alt="OXiVMS - Smart Vendor Management"
            onError={() => setImgFailed(true)}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'left top',
            }}
          />
        )}
        {imgFailed && (
          <>
        {/* building glass panel (placeholder for photo) */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '44%',
            height: '68%',
            background:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0 2px, transparent 2px 42px), repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0 2px, transparent 2px 36px), linear-gradient(110deg, rgba(255,255,255,0) 0%, #bcd4f2 45%, #8fb4e3 100%)',
            maskImage: 'linear-gradient(90deg, transparent 0%, #000 55%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 55%)',
          }}
        />
        <Typography
          sx={{
            position: 'absolute',
            top: '12%',
            right: '4%',
            width: '24%',
            fontSize: 30,
            fontWeight: 600,
            lineHeight: 1.15,
            color: '#2f5aa8',
            transform: 'skewY(-10deg) rotate(-4deg)',
            opacity: 0.85,
          }}
        >
          Stronger
          <br />
          Suppliers
          <br />
          Brighter
          <br />
          Possibilities
        </Typography>

        {/* blue wave */}
        <Box
          sx={{
            position: 'absolute',
            right: '-25%',
            bottom: '-30%',
            width: '130%',
            height: '55%',
            background: 'linear-gradient(120deg, #3b82f6 0%, #0b5ce6 60%, #0a4fd0 100%)',
            borderRadius: '50%',
            transform: 'rotate(-8deg)',
          }}
        />

        {/* content */}
        <Box sx={{ position: 'relative', zIndex: 1, p: '40px 62px' }}>
          <img src="/logo.png" alt="OXiVMS" style={{ width: 224, height: 'auto', display: 'block' }} />
          <Typography sx={{ fontSize: 44, fontWeight: 700, lineHeight: 1.12, mt: '14px' }}>
            Smart Vendor Management
            <br />
            for Procurement Excellence
          </Typography>
          <Typography sx={{ fontSize: 19, color: '#4b5563', mt: '20px', maxWidth: 500, lineHeight: 1.5 }}>
            Streamline vendor onboarding, ensure compliance, manage procurement workflows, and build stronger supplier
            relationships — all in one secure platform.
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px 18px', mt: '28px', maxWidth: 710 }}>
            {features.map((f) => {
              const Icon = f.icon
              return (
                <Box key={f.title} sx={{ height: 80, px: '18px', display: 'flex', alignItems: 'center', gap: '16px', bgcolor: 'rgba(255,255,255,0.92)', borderRadius: '10px', boxShadow: '0 2px 10px rgba(16,24,40,0.06)' }}>
                  <Box sx={{ width: 46, height: 46, borderRadius: '50%', bgcolor: f.bg, color: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon />
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: 17, fontWeight: 600, lineHeight: 1.2 }}>{f.title}</Typography>
                    <Typography sx={{ fontSize: 13.5, color: '#4b5563' }}>{f.text}</Typography>
                  </Box>
                </Box>
              )
            })}
          </Box>
        </Box>

        <LaptopPreview />
          </>
        )}
      </Box>

      {/* ---------- right: form ---------- */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: '16px', pb: '48px', height: '100dvh', overflow: 'hidden', position: 'relative' }}>
        <Box ref={fitRef} sx={{ width: '100%', maxWidth: 610 }}>
        <Box
          component="form"
          onSubmit={submit}
          sx={{ width: '100%', maxWidth: 610, p: { xs: '24px', sm: '34px 40px' }, }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: '18px' }}>
            <img src="/logo.png" alt="OXiVMS" style={{ width: 224, maxWidth: '100%', height: 'auto' }} />
          </Box>
          <Typography sx={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2 }}>Sign In</Typography>
          <Typography sx={{ fontSize: 15, color: '#6b7280', mt: '6px', mb: '22px' }}>
            Access your vendor management workspace
          </Typography>

          <Typography sx={{ fontSize: 14, fontWeight: 600, mb: '8px' }}>Work Email</Typography>
          <TextField
            fullWidth
            required
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><EmailOutlined sx={{ color: '#6b7280' }} /></InputAdornment> }}
            sx={{ ...inputSx, mb: '18px' }}
          />

          <Typography sx={{ fontSize: 14, fontWeight: 600, mb: '8px' }}>Password</Typography>
          <TextField
            fullWidth
            required
            type={show ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><LockOutlined sx={{ color: '#6b7280' }} /></InputAdornment>,
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShow((s) => !s)} edge="end" aria-label="toggle password visibility">
                    {show ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={inputSx}
          />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', my: '14px' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} sx={{ p: 0, mr: '10px' }} />
              <Typography sx={{ fontSize: 14 }}>Remember me</Typography>
            </Box>
            <Link href="#" underline="none" sx={{ fontSize: 14 }}>Forgot Password?</Link>
          </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disableElevation
            endIcon={<ArrowForward />}
            sx={{ textTransform: 'none', height: 50, borderRadius: '6px', fontSize: 16, fontWeight: 500, bgcolor: '#0a63e8' }}
          >
            Sign In
          </Button>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px', my: '16px', color: '#6b7280', fontSize: 12 }}>
            <Box sx={{ flex: 1, height: '1px', bgcolor: '#e5e7eb' }} />
            OR
            <Box sx={{ flex: 1, height: '1px', bgcolor: '#e5e7eb' }} />
          </Box>
          <Typography align="center" sx={{ fontSize: 14 }}>
            Need access? <Link href="#">Contact your administrator</Link>
          </Typography>

          <Box sx={{ mt: '18px', p: '14px 18px', borderRadius: '8px', bgcolor: '#e9f3ff', display: 'flex', gap: '18px', alignItems: 'center' }}>
            <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: '#e0eaff', color: '#1677ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <VerifiedUserOutlined />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 14, fontWeight: 600 }}>Secure enterprise access</Typography>
              <Typography sx={{ fontSize: 12, color: '#6b7280', lineHeight: 1.4 }}>
                Your data is protected with industry-standard encryption and security practices.
              </Typography>
            </Box>
          </Box>
        </Box>

        </Box>

        <Box sx={{ position: 'absolute', bottom: 14, left: 0, right: 0, mx: 'auto', width: 'calc(100% - 48px)', maxWidth: 610, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', fontSize: 12, color: '#6b7280' }}>
          <span>© 2026 OxiVMS. All rights reserved.</span>
          <span>
            v2.4.0 &nbsp;|&nbsp; <Link href="#" underline="none">Help</Link> &nbsp;|&nbsp; <Link href="#" underline="none">Privacy</Link> &nbsp;|&nbsp; <Link href="#" underline="none">Terms</Link>
          </span>
        </Box>
      </Box>
    </Box>
  )
}
