'use client'
import { useEffect, useState } from 'react'
import { DollarSign, Plus, TrendingUp, FileText, Users, Loader2 } from 'lucide-react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import PageHeader from '@/components/ui/PageHeader'
import EmptyState from '@/components/ui/EmptyState'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { useAuthStore } from '@/lib/store'
import { financialApi } from '@/lib/api'
import { toast } from 'sonner'
import { useForm } from 'react-hook-form'
import { formatCurrency, formatDate } from '@/lib/utils'

type Tab = 'budgets' | 'vendors' | 'invoices'

export default function FinancialPage() {
  const { currentEstate } = useAuthStore()
  const [tab, setTab] = useState<Tab>('budgets')
  const [budgets, setBudgets] = useState<any[]>([])
  const [vendors, setVendors] = useState<any[]>([])
  const [invoices, setInvoices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [creating, setCreating] = useState(false)
  const { register, handleSubmit, reset } = useForm()

  const load = async () => {
    if (!currentEstate) return
    setLoading(true)
    try {
      const [bRes, vRes, iRes] = await Promise.all([
        financialApi.listBudgets(currentEstate.id),
        financialApi.listVendors(currentEstate.id),
        financialApi.listInvoices(currentEstate.id),
      ])
      setBudgets(bRes.data || [])
      setVendors(vRes.data || [])
      setInvoices(iRes.data || [])
    } catch { } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [currentEstate?.id])

  const handleCreateBudget = async (data: any) => {
    if (!currentEstate) return
    setCreating(true)
    try {
      await financialApi.createBudget(currentEstate.id, {
        ...data,
        fiscal_year: Number(data.fiscal_year),
        total_allocated: Number(data.total_allocated),
        fiscal_period_start: `${data.fiscal_year}-01-01`,
        fiscal_period_end: `${data.fiscal_year}-12-31`,
      })
      toast.success('Budget created.')
      setModalOpen(false)
      reset()
      load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create budget.')
    } finally { setCreating(false) }
  }

  const handleCreateVendor = async (data: any) => {
    if (!currentEstate) return
    setCreating(true)
    try {
      await financialApi.createVendor(currentEstate.id, data)
      toast.success('Vendor added.')
      setModalOpen(false)
      reset()
      load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to add vendor.')
    } finally { setCreating(false) }
  }

  const totalAllocated = budgets.reduce((a, b) => a + Number(b.total_allocated || 0), 0)
  const totalSpent = budgets.reduce((a, b) => a + Number(b.total_spent || 0), 0)
  const currency = currentEstate?.currency || 'USD'

  return (
    <DashboardLayout>
      <div className="p-8">
        <PageHeader
          title="Financial"
          subtitle="Budgets, vendors, and invoices"
          action={
            <button onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
              style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
              <Plus className="w-4 h-4" />
              {tab === 'budgets' ? 'New budget' : tab === 'vendors' ? 'Add vendor' : 'New invoice'}
            </button>
          }
        />

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="stat-card rounded-2xl p-5">
            <p className="text-xs text-dark-400 mb-1">Total Allocated</p>
            <p className="text-xl font-bold text-white">{formatCurrency(totalAllocated, currency)}</p>
          </div>
          <div className="stat-card rounded-2xl p-5">
            <p className="text-xs text-dark-400 mb-1">Total Spent</p>
            <p className="text-xl font-bold text-white">{formatCurrency(totalSpent, currency)}</p>
          </div>
          <div className="stat-card rounded-2xl p-5">
            <p className="text-xs text-dark-400 mb-1">Remaining</p>
            <p className="text-xl font-bold" style={{ color: '#22c55e' }}>{formatCurrency(totalAllocated - totalSpent, currency)}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-xl w-fit" style={{ background: '#1a1c2e' }}>
          {(['budgets', 'vendors', 'invoices'] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all"
              style={{
                background: tab === t ? '#0e0f1a' : 'transparent',
                color: tab === t ? '#d4a916' : '#6e7285',
                border: tab === t ? '1px solid #2d3049' : '1px solid transparent',
              }}>
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-gold-500" />
          </div>
        ) : (
          <>
            {/* Budgets */}
            {tab === 'budgets' && (
              budgets.length === 0 ? (
                <EmptyState icon={TrendingUp} title="No budgets yet" description="Create your first CapEx or OpEx budget." />
              ) : (
                <div className="space-y-4">
                  {budgets.map((b: any) => {
                    const used = Number(b.total_allocated) > 0 ? (Number(b.total_spent) / Number(b.total_allocated)) * 100 : 0
                    return (
                      <div key={b.id} className="rounded-2xl p-6" style={{ background: '#1a1c2e', border: '1px solid #2d3049' }}>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-white">{b.name}</h3>
                            <p className="text-sm text-dark-400 mt-0.5">{b.fiscal_year} · {b.budget_type.toUpperCase()} · {b.currency}</p>
                          </div>
                          <Badge status={b.status} />
                        </div>
                        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                          <div><p className="text-dark-400 text-xs mb-1">Allocated</p><p className="font-semibold text-white">{formatCurrency(Number(b.total_allocated), b.currency)}</p></div>
                          <div><p className="text-dark-400 text-xs mb-1">Spent</p><p className="font-semibold text-white">{formatCurrency(Number(b.total_spent), b.currency)}</p></div>
                          <div><p className="text-dark-400 text-xs mb-1">Remaining</p><p className="font-semibold" style={{ color: '#22c55e' }}>{formatCurrency(Number(b.remaining), b.currency)}</p></div>
                        </div>
                        <div className="h-2 rounded-full overflow-hidden" style={{ background: '#0e0f1a' }}>
                          <div className="h-full rounded-full transition-all"
                            style={{ width: `${Math.min(used, 100)}%`, background: used > 90 ? '#ef4444' : used > 70 ? '#f59e0b' : '#d4a916' }} />
                        </div>
                        <p className="text-xs text-dark-400 mt-1">{used.toFixed(1)}% utilised</p>
                      </div>
                    )
                  })}
                </div>
              )
            )}

            {/* Vendors */}
            {tab === 'vendors' && (
              vendors.length === 0 ? (
                <EmptyState icon={Users} title="No vendors yet" description="Add your first vendor or service provider." />
              ) : (
                <div className="rounded-2xl overflow-hidden" style={{ background: '#1a1c2e', border: '1px solid #2d3049' }}>
                  <table className="w-full data-table">
                    <thead><tr><th className="text-left">Vendor</th><th className="text-left">Category</th><th className="text-left">Contact</th><th className="text-left">Status</th></tr></thead>
                    <tbody>
                      {vendors.map((v: any) => (
                        <tr key={v.id}>
                          <td><p className="font-medium text-white text-sm">{v.name}</p><p className="text-xs text-dark-400">{v.payment_terms?.replace(/_/g, ' ')}</p></td>
                          <td className="text-sm text-dark-300 capitalize">{v.category}</td>
                          <td className="text-sm text-dark-300">{v.primary_contact_email || '—'}</td>
                          <td><Badge status={v.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {/* Invoices */}
            {tab === 'invoices' && (
              invoices.length === 0 ? (
                <EmptyState icon={FileText} title="No invoices yet" description="Record your first vendor invoice." />
              ) : (
                <div className="rounded-2xl overflow-hidden" style={{ background: '#1a1c2e', border: '1px solid #2d3049' }}>
                  <table className="w-full data-table">
                    <thead><tr><th className="text-left">Invoice #</th><th className="text-left">Amount</th><th className="text-left">Due date</th><th className="text-left">Status</th></tr></thead>
                    <tbody>
                      {invoices.map((inv: any) => (
                        <tr key={inv.id}>
                          <td><p className="font-medium text-white text-sm">{inv.invoice_number}</p></td>
                          <td className="text-sm text-white font-medium">{formatCurrency(Number(inv.total_base), inv.base_currency)}</td>
                          <td className="text-sm text-dark-300">{formatDate(inv.due_date)}</td>
                          <td><Badge status={inv.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}
          </>
        )}
      </div>

      {/* Budget Modal */}
      {tab === 'budgets' && (
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Budget">
          <form onSubmit={handleSubmit(handleCreateBudget)} className="space-y-4">
            <div><label className="block text-sm font-medium text-dark-200 mb-2">Name *</label>
              <input {...register('name', { required: true })} placeholder="2025 Operating Budget"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-dark-200 mb-2">Type</label>
                <select {...register('budget_type')} className="dark-input w-full px-4 py-3 rounded-xl text-sm">
                  <option value="opex">OpEx</option><option value="capex">CapEx</option>
                </select></div>
              <div><label className="block text-sm font-medium text-dark-200 mb-2">Fiscal year</label>
                <input {...register('fiscal_year')} type="number" defaultValue={new Date().getFullYear()}
                  className="dark-input w-full px-4 py-3 rounded-xl text-sm" /></div>
            </div>
            <div><label className="block text-sm font-medium text-dark-200 mb-2">Total allocated *</label>
              <input {...register('total_allocated', { required: true })} type="number" placeholder="500000"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" /></div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setModalOpen(false)}
                className="flex-1 py-3 rounded-xl text-sm font-medium border" style={{ borderColor: '#2d3049', color: '#9699a8' }}>Cancel</button>
              <button type="submit" disabled={creating}
                className="flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
                {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {creating ? 'Creating...' : 'Create'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Vendor Modal */}
      {tab === 'vendors' && (
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Vendor">
          <form onSubmit={handleSubmit(handleCreateVendor)} className="space-y-4">
            <div><label className="block text-sm font-medium text-dark-200 mb-2">Vendor name *</label>
              <input {...register('name', { required: true })} placeholder="Acme HVAC Services"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" /></div>
            <div><label className="block text-sm font-medium text-dark-200 mb-2">Category *</label>
              <input {...register('category', { required: true })} placeholder="hvac, plumbing, landscaping..."
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" /></div>
            <div><label className="block text-sm font-medium text-dark-200 mb-2">Contact email</label>
              <input {...register('primary_contact_email')} type="email" placeholder="contact@vendor.com"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" /></div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setModalOpen(false)}
                className="flex-1 py-3 rounded-xl text-sm font-medium border" style={{ borderColor: '#2d3049', color: '#9699a8' }}>Cancel</button>
              <button type="submit" disabled={creating}
                className="flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
                {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {creating ? 'Adding...' : 'Add vendor'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </DashboardLayout>
  )
}
