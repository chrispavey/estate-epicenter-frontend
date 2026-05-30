'use client'
import Link from 'next/link'
import { Shield, BarChart3, Cpu, Users, ChevronRight, Building2, Zap, Lock } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-950 text-white overflow-hidden">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{ background: 'linear-gradient(to bottom, rgba(14,15,26,0.95), transparent)', backdropFilter: 'blur(8px)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold-gradient flex items-center justify-center">
            <Building2 className="w-4 h-4 text-dark-950" />
          </div>
          <span className="font-display font-semibold text-lg tracking-wide">The Estate Epicenter</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth/login" className="text-sm text-dark-300 hover:text-white transition-colors">Sign in</Link>
          <Link href="/auth/register"
            className="text-sm px-4 py-2 rounded-lg font-medium transition-all"
            style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(ellipse, #d4a916 0%, transparent 70%)' }} />
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(to right, transparent, #d4a916, transparent)' }} />
        </div>

        <div className="relative text-center max-w-5xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8 border"
            style={{ background: 'rgba(212,169,22,0.08)', borderColor: 'rgba(212,169,22,0.2)', color: '#d4a916' }}>
            <Zap className="w-3 h-3" />
            Enterprise Estate Intelligence Platform
          </div>

          <h1 className="font-display text-6xl md:text-8xl font-bold leading-tight mb-6">
            <span className="text-white">Your Estate.</span>
            <br />
            <span className="gold-text">Perfectly Managed.</span>
          </h1>

          <p className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            The complete operating system for ultra-high-net-worth estates. 
            Manage properties, staff, IoT infrastructure, and financials from one platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/register"
              className="group flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all shadow-gold-lg hover:shadow-gold hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
              Create your estate
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/auth/login"
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium border transition-all hover:border-gold-500"
              style={{ borderColor: '#2d3049', color: '#9699a8' }}>
              Sign in
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mt-20 pt-10 border-t" style={{ borderColor: '#2d3049' }}>
            {[
              { value: '5-tier', label: 'Asset hierarchy' },
              { value: 'Real-time', label: 'IoT telemetry' },
              { value: 'Full', label: 'Financial suite' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl font-bold gold-text">{stat.value}</div>
                <div className="text-sm text-dark-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-32 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Everything your estate needs
          </h2>
          <p className="text-dark-300 text-lg max-w-xl mx-auto">
            Built for properties that demand more than off-the-shelf software.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Building2,
              title: 'Asset Management',
              desc: 'Track every property, structure, zone, room, and component with full lifecycle visibility.',
            },
            {
              icon: Cpu,
              title: 'IoT & Telemetry',
              desc: 'Real-time sensor data ingestion with intelligent alerting and auto work-order creation.',
            },
            {
              icon: Shield,
              title: 'Maintenance',
              desc: 'State-machine work orders, SLA monitoring, predictive scheduling, and dispatch tracking.',
            },
            {
              icon: BarChart3,
              title: 'Financial Suite',
              desc: 'CapEx/OpEx budgets, vendor contracts, multi-currency invoicing, and depreciation engine.',
            },
            {
              icon: Users,
              title: 'Staff & Tasks',
              desc: 'Shift scheduling, task assignment, GPS clock-in/out, and proof-of-work validation.',
            },
            {
              icon: Lock,
              title: 'Role-Based Access',
              desc: 'Owner, Manager, Security, Maintenance, Staff, Vendor, and Viewer roles with granular permissions.',
            },
            {
              icon: Zap,
              title: 'Estate Party System',
              desc: 'Claim unclaimed estates, invite your team via email, and manage memberships with ease.',
            },
            {
              icon: ChevronRight,
              title: 'API-First',
              desc: 'Every feature is available via REST API. Connect any device, gateway, or external system.',
            },
          ].map((feature) => (
            <div key={feature.title} className="stat-card rounded-2xl p-6 group cursor-default">
              <div className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center"
                style={{ background: 'rgba(212,169,22,0.1)' }}>
                <feature.icon className="w-5 h-5 text-gold-500" />
              </div>
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-dark-300 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="max-w-3xl mx-auto text-center rounded-3xl p-12 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a1c2e 0%, #0e0f1a 100%)', border: '1px solid rgba(212,169,22,0.2)' }}>
          <div className="absolute inset-0 opacity-5"
            style={{ background: 'radial-gradient(ellipse at center, #d4a916, transparent 70%)' }} />
          <div className="relative">
            <h2 className="font-display text-4xl font-bold mb-4">Ready to take control?</h2>
            <p className="text-dark-300 mb-8 text-lg">
              Create your account, set up your estate, and invite your team in minutes.
            </p>
            <Link href="/auth/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
              Get started free
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t text-center text-sm text-dark-400" style={{ borderColor: '#2d3049' }}>
        <p>© 2025 The Estate Epicenter. Enterprise estate management.</p>
      </footer>
    </div>
  )
}
