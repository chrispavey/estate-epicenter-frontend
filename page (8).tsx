'use client'
import { useEffect, useState } from 'react'
import { Building2, Plus, Loader2, MapPin, Layers, Box, Activity } from 'lucide-react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import PageHeader from '@/components/ui/PageHeader'
import EmptyState from '@/components/ui/EmptyState'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { useAuthStore } from '@/lib/store'
import { assetsApi } from '@/lib/api'
import { toast } from 'sonner'
import { useForm } from 'react-hook-form'
import { formatDate } from '@/lib/utils'

const ASSET_CATEGORIES = [
  'hvac','electrical','plumbing','solar','pool_filtration',
  'security','it_infrastructure','elevator','generator',
  'water_treatment','landscaping_equipment','home_theatre','smart_home','appliance','other'
]

const LIFECYCLE_STATUSES = ['operational','degraded','under_maintenance','offline','end_of_life']

type Tab = 'properties' | 'assets'

export default function AssetsPage() {
  const { currentEstate } = useAuthStore()
  const [tab, setTab] = useState<Tab>('properties')
  const [properties, setProperties] = useState<any[]>([])
  const [assets, setAssets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [propOpen, setPropOpen] = useState(false)
  const [assetOpen, setAssetOpen] = useState(false)
  const [creating, setCreating] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const propForm = useForm()
  const assetForm = useForm()

  const load = async () => {
    if (!currentEstate) return
    setLoading(true)
    try {
      const [pRes, aRes] = await Promise.all([
        assetsApi.listProperties(currentEstate.id),
        assetsApi.listAssets(currentEstate.id),
      ])
      setProperties(pRes.data || [])
      setAssets(aRes.data || [])
    } catch { } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [currentEstate?.id])

  const handleCreateProperty = async (data: any) => {
    if (!currentEstate) return
    setCreating(true)
    try {
      await assetsApi.createProperty(currentEstate.id, data)
      toast.success('Property added.')
      setPropOpen(false)
      propForm.reset()
      load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to add property.')
    } finally { setCreating(false) }
  }

  const handleCreateAsset = async (data: any) => {
    if (!currentEstate) return
    setCreating(true)
    try {
      await assetsApi.createAsset(currentEstate.id, {
        ...data,
        acquisition_cost: data.acquisition_cost ? Number(data.acquisition_cost) : undefined,
        useful_life_years: data.useful_life_years ? Number(data.useful_life_years) : undefined,
      })
      toast.success('Asset component added.')
      setAssetOpen(false)
      assetForm.reset()
      load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to add asset.')
    } finally { setCreating(false) }
  }

  const filteredAssets = assets.filter(a => {
    if (categoryFilter !== 'all' && a.category !== categoryFilter) return false
    if (statusFilter !== 'all' && a.lifecycle_status !== statusFilter) return false
    return true
  })

  const lifecycleColor = (status: string) => {
    const map: Record<string, string> = {
      operational: 'text-green-400 bg-green-400/10',
      degraded: 'text-yellow-400 bg-yellow-400/10',
      under_maintenance: 'text-blue-400 bg-blue-400/10',
      offline: 'text-red-400 bg-red-400/10',
      end_of_life: 'text-gray-400 bg-gray-400/10',
    }
    return map[status] || 'text-gray-400 bg-gray-400/10'
  }

  return (
    <DashboardLayout>
      <div className="p-8">
        <PageHeader
          title="Assets"
          subtitle="Properties, structures, and asset components"
          action={
            <div className="flex gap-3">
              <button onClick={() => setPropOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all hover:border-gold-600"
                style={{ borderColor: '#2d3049', color: '#9699a8' }}>
                <MapPin className="w-4 h-4" /> Add property
              </button>
              <button onClick={() => setAssetOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
                style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
                <Plus className="w-4 h-4" /> Add asset
              </button>
            </div>
          }
        />

        {/* Summary */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Properties', value: properties.length, icon: MapPin, color: '#d4a916' },
            { label: 'Asset Components', value: assets.length, icon: Box, color: '#818cf8' },
            { label: 'Operational', value: assets.filter(a => a.lifecycle_status === 'operational').length, icon: Activity, color: '#22c55e' },
            { label: 'Needs Attention', value: assets.filter(a => ['degraded','offline','end_of_life'].includes(a.lifecycle_status)).length, icon: Layers, color: '#ef4444' },
          ].map((s) => (
            <div key={s.label} className="stat-card rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${s.color}15` }}>
                  <s.icon className="w-4 h-4" style={{ color: s.color }} />
                </div>
              </div>
              <p className="text-xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-dark-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-xl w-fit" style={{ background: '#1a1c2e' }}>
          {(['properties', 'assets'] as Tab[]).map((t) => (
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
        ) : tab === 'properties' ? (
          properties.length === 0 ? (
            <EmptyState icon={MapPin} title="No properties yet"
              description="Add your first physical property to begin building your asset hierarchy."
              action={
                <button onClick={() => setPropOpen(true)}
                  className="px-6 py-3 rounded-xl font-semibold text-sm"
                  style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
                  Add property
                </button>
              }
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {properties.map((prop: any) => (
                <div key={prop.id} className="stat-card rounded-2xl p-6">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: 'rgba(212,169,22,0.1)' }}>
                    <MapPin className="w-5 h-5 text-gold-500" />
                  </div>
                  <h3 className="font-semibold text-white mb-1">{prop.name}</h3>
                  <p className="text-xs text-dark-400 capitalize mb-3">{prop.property_type?.replace(/_/g, ' ')}</p>
                  {prop.city && (
                    <p className="text-xs text-dark-400">
                      {[prop.city, prop.state_province, prop.country].filter(Boolean).join(', ')}
                    </p>
                  )}
                  {prop.current_valuation && (
                    <p className="text-sm font-semibold mt-2" style={{ color: '#d4a916' }}>
                      {new Intl.NumberFormat('en-US', { style: 'currency', currency: prop.purchase_currency || 'USD', minimumFractionDigits: 0 }).format(Number(prop.current_valuation))}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )
        ) : (
          <>
            {/* Asset filters */}
            <div className="flex gap-3 mb-4 flex-wrap">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="dark-input px-3 py-2 rounded-lg text-xs">
                <option value="all">All categories</option>
                {ASSET_CATEGORIES.map(c => <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>)}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="dark-input px-3 py-2 rounded-lg text-xs">
                <option value="all">All statuses</option>
                {LIFECYCLE_STATUSES.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
              </select>
            </div>

            {filteredAssets.length === 0 ? (
              <EmptyState icon={Box} title="No asset components"
                description="Track individual components like HVAC units, solar arrays, generators, and more."
                action={
                  <button onClick={() => setAssetOpen(true)}
                    className="px-6 py-3 rounded-xl font-semibold text-sm"
                    style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
                    Add asset
                  </button>
                }
              />
            ) : (
              <div className="rounded-2xl overflow-hidden" style={{ background: '#1a1c2e', border: '1px solid #2d3049' }}>
                <table className="w-full data-table">
                  <thead>
                    <tr>
                      <th className="text-left">Asset</th>
                      <th className="text-left">Category</th>
                      <th className="text-left">Status</th>
                      <th className="text-left">Warranty</th>
                      <th className="text-left">Book Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAssets.map((asset: any) => (
                      <tr key={asset.id}>
                        <td>
                          <p className="font-medium text-white text-sm">{asset.name}</p>
                          {asset.manufacturer && <p className="text-xs text-dark-400">{asset.manufacturer} {asset.model_number || ''}</p>}
                        </td>
                        <td className="text-sm text-dark-300 capitalize">{asset.category?.replace(/_/g, ' ')}</td>
                        <td>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${lifecycleColor(asset.lifecycle_status)}`}>
                            {asset.lifecycle_status?.replace(/_/g, ' ')}
                          </span>
                        </td>
                        <td className="text-sm text-dark-300">
                          {asset.warranty_expiry ? formatDate(asset.warranty_expiry) : '—'}
                        </td>
                        <td className="text-sm font-medium text-white">
                          {asset.book_value
                            ? new Intl.NumberFormat('en-US', { style: 'currency', currency: asset.acquisition_currency || 'USD', minimumFractionDigits: 0 }).format(Number(asset.book_value))
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add Property Modal */}
      <Modal open={propOpen} onClose={() => setPropOpen(false)} title="Add Property">
        <form onSubmit={propForm.handleSubmit(handleCreateProperty)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">Property name *</label>
            <input {...propForm.register('name', { required: true })} placeholder="Westbrook Main House"
              className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">Property type</label>
            <select {...propForm.register('property_type')} className="dark-input w-full px-4 py-3 rounded-xl text-sm">
              <option value="primary_residence">Primary Residence</option>
              <option value="secondary_residence">Secondary Residence</option>
              <option value="commercial">Commercial</option>
              <option value="agricultural">Agricultural</option>
              <option value="mixed_use">Mixed Use</option>
              <option value="undeveloped_land">Undeveloped Land</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">City</label>
              <input {...propForm.register('city')} placeholder="London"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Country (2-letter)</label>
              <input {...propForm.register('country')} placeholder="GB" maxLength={2}
                className="dark-input w-full px-4 py-3 rounded-xl text-sm uppercase" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">Current valuation</label>
            <input {...propForm.register('current_valuation')} type="number" placeholder="5000000"
              className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setPropOpen(false)}
              className="flex-1 py-3 rounded-xl text-sm font-medium border"
              style={{ borderColor: '#2d3049', color: '#9699a8' }}>Cancel</button>
            <button type="submit" disabled={creating}
              className="flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
              {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {creating ? 'Adding...' : 'Add property'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Asset Modal */}
      <Modal open={assetOpen} onClose={() => setAssetOpen(false)} title="Add Asset Component">
        <form onSubmit={assetForm.handleSubmit(handleCreateAsset)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">Asset name *</label>
            <input {...assetForm.register('name', { required: true })} placeholder="Main HVAC Unit — Building A"
              className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Category *</label>
              <select {...assetForm.register('category', { required: true })} className="dark-input w-full px-4 py-3 rounded-xl text-sm">
                {ASSET_CATEGORIES.map(c => <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Manufacturer</label>
              <input {...assetForm.register('manufacturer')} placeholder="Trane"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Serial number</label>
              <input {...assetForm.register('serial_number')} placeholder="SN-00123"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Acquisition cost</label>
              <input {...assetForm.register('acquisition_cost')} type="number" placeholder="25000"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Install date</label>
              <input {...assetForm.register('install_date')} type="date"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-200 mb-2">Warranty expiry</label>
              <input {...assetForm.register('warranty_expiry')} type="date"
                className="dark-input w-full px-4 py-3 rounded-xl text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">Depreciation method</label>
            <select {...assetForm.register('depreciation_method')} className="dark-input w-full px-4 py-3 rounded-xl text-sm">
              <option value="straight_line">Straight Line</option>
              <option value="declining_balance">Declining Balance</option>
              <option value="double_declining">Double Declining</option>
              <option value="sum_of_years_digits">Sum of Years Digits</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setAssetOpen(false)}
              className="flex-1 py-3 rounded-xl text-sm font-medium border"
              style={{ borderColor: '#2d3049', color: '#9699a8' }}>Cancel</button>
            <button type="submit" disabled={creating}
              className="flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #d4a916, #b88a0f)', color: '#0e0f1a' }}>
              {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {creating ? 'Adding...' : 'Add asset'}
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  )
}
