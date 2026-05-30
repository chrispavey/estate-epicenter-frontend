'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Building2, Eye, EyeOff, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { authApi } from '@/lib/api'
import { useAuthStore } from '@/lib/store'

const schema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
  confirm_password: z.string(),
}).refine((d) => d.password === d.confirm_password, {
  message: 'Passwords do not match',
  path: ['confirm_password'],
})

type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const router = useRouter()
  const { setAuth } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      await authApi.register({
        email: data.email,
        password: data.password,
        first_name: data.first_name,
        last_name: data.last_name,
      })
      const loginRes = await authApi.login({ email: data.email, password: data.password })
      const { access_token, refresh_token } = loginRes.data
      const meRes = await authApi.me()
      setAuth(meRes.data, access_token, refresh_token)
      toast.success('Account created. Welcome to The Estate Epicenter.')
      router.push('/dashboard')
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Something went wrong. Please try again.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0e0f1a 0%, #1a1c2e 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ background: 'radial-gradient(ellipse at 30% 50%, #d4a916, transparent 70%)' }} />
        <div className="relative flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)' }}>
            <Building2 className="w-5 h-5 text-dark-950" />
          </div>
          <span className="font-display font-semibold text-xl">The Estate Epicenter</span>
        </div>
        <div className="relative space-y-6">
          {[
            { step: '01', title: 'Create your account', desc: 'Set up your personal profile in seconds.' },
            { step: '02', title: 'Create or claim an estate', desc: 'Set up your first property portfolio.' },
            { step: '03', title: 'Invite your team', desc: 'Add managers, staff, and vendors by email.' },
          ].map((item) => (
            <div key={item.step} className="flex items-start gap-4">
              <div className="text-xs font-bold tabular-nums mt-1" style={{ color: '#d4a916' }}>{item.step}</div>
              <div>
                <p className="font-medium text-white text-sm">{item.title}</p>
                <p className="text-dark-400 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-slide-up">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)' }}>
              <Building2 className="w-4 h-4 text-dark-950" />
            </div>
            <span className="font-display font-semibold text-lg">The Estate Epicenter</span>
          </div>

          <h1 className="font-display text-3xl font-bold text-white mb-2">Create your account</h1>
          <p className="text-dark-400 mb-8">Join the platform built for elite estate management.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-2">First name</label>
                <input {...register('first_name')} placeholder="James"
                  className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
                {errors.first_name && <p className="text-red-400 text-xs mt-1">{errors.first_name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-2">Last name</label>
                <input {...register('last_name')} placeholder="Worthington"
                  className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
                {errors.last_name && <p className="text-red-400 text-xs mt-1">{errors.last_name.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Email address</label>
              <input {...register('email')} type="email" placeholder="you@example.com"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Password</label>
              <div className="relative">
                <input {...register('password')} type={showPassword ? 'text' : 'password'} placeholder="••••••••"
                  className="dark-input w-full px-4 py-3 rounded-xl text-sm pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Confirm password</label>
              <input {...register('confirm_password')} type="password" placeholder="••••••••"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
              {errors.confirm_password && <p className="text-red-400 text-xs mt-1">{errors.confirm_password.message}</p>}
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] disabled:opacity-60 disabled:scale-100 flex items-center justify-center gap-2 mt-2"
              style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="text-center text-sm text-dark-400 mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-gold-500 hover:text-gold-400 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
