import { useEffect, useMemo, useState } from 'react'
import { Search, Upload, FolderInput, Star, MoreHorizontal, CheckSquare, Square, Trash2, Eye, BarChart2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Tabs } from '@/components/ui/Tabs'
import { Badge } from '@/components/ui/Badge'
import { Thumb } from '@/components/ui/Thumb'
import { Dropdown } from '@/components/ui/Dropdown'
import { CardGridSkeleton, EmptyState } from '@/components/ui/States'
import { imageService } from '@/services/imageService'
import type { ImageAsset } from '@/types'
import { useToast } from '@/context/ToastContext'
import { imageLibraryTotals } from '@/data/mockImages'

const PAGE_SIZE = 30

export function ImageLibraryPage() {
  const [images, setImages] = useState<ImageAsset[] | null>(null)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const { showToast } = useToast()

  useEffect(() => {
    imageService.list().then(setImages)
  }, [])

  const filtered = useMemo(() => {
    if (!images) return []
    return images.filter((img) => {
      if (filter === 'unused' && img.used) return false
      if (filter === 'used' && !img.used) return false
      if (filter === 'favorites' && !img.favorite) return false
      if (query && !img.id.includes(query.toLowerCase()) && !img.tags.some((t) => t.includes(query.toLowerCase()))) return false
      return true
    })
  }, [images, filter, query])

  const visible = filtered.slice(0, visibleCount)

  function toggleSelect(id: string) {
    setSelected((s) => {
      const next = new Set(s)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function bulkAction(action: 'delete' | 'used' | 'unused' | 'favorite' | 'unfavorite') {
    const ids = Array.from(selected)
    if (ids.length === 0) return
    if (action === 'delete') {
      await imageService.remove(ids)
      setImages((imgs) => (imgs ? imgs.filter((i) => !ids.includes(i.id)) : imgs))
      showToast(`${ids.length} image(s) deleted.`, 'error')
    } else if (action === 'used' || action === 'unused') {
      await imageService.setUsed(ids, action === 'used')
      setImages((imgs) => (imgs ? imgs.map((i) => (ids.includes(i.id) ? { ...i, used: action === 'used' } : i)) : imgs))
      showToast(`Marked ${ids.length} image(s) as ${action}.`)
    } else {
      const favorite = action === 'favorite'
      await imageService.setFavorite(ids, favorite)
      setImages((imgs) => (imgs ? imgs.map((i) => (ids.includes(i.id) ? { ...i, favorite } : i)) : imgs))
      showToast(favorite ? 'Added to favorites.' : 'Removed from favorites.')
    }
    setSelected(new Set())
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Image Library"
        description={`${imageLibraryTotals.total.toLocaleString()} images · ${imageLibraryTotals.unused.toLocaleString()} unused`}
        actions={
          <>
            <Button
              variant="outline"
              onClick={async () => {
                const uploaded = await imageService.upload(6)
                setImages((imgs) => (imgs ? [...uploaded, ...imgs] : imgs))
                showToast(`${uploaded.length} image(s) uploaded.`)
              }}
            >
              <Upload className="h-4 w-4" /> Upload Images
            </Button>
            <Button variant="outline" onClick={() => showToast('Import started (mock).', 'info')}>
              <FolderInput className="h-4 w-4" /> Import Images
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          active={filter}
          onChange={(f) => {
            setFilter(f)
            setVisibleCount(PAGE_SIZE)
          }}
          tabs={[
            { key: 'all', label: 'All', count: images?.length ?? 0 },
            { key: 'unused', label: 'Unused', count: images?.filter((i) => !i.used).length ?? 0 },
            { key: 'used', label: 'Used', count: images?.filter((i) => i.used).length ?? 0 },
            { key: 'favorites', label: 'Favorites', count: images?.filter((i) => i.favorite).length ?? 0 },
          ]}
        />
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-base-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search images or tags…"
            aria-label="Search images"
            className="input h-10 pl-9"
          />
        </div>
      </div>

      {selected.size > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-brand-500/40 bg-brand-500/10 px-4 py-3">
          <span className="text-sm font-medium text-brand-200">Selected: {selected.size}</span>
          <button className="text-xs text-base-300 underline underline-offset-2" onClick={() => setSelected(new Set())}>
            Select None
          </button>
          <button className="text-xs text-base-300 underline underline-offset-2" onClick={() => setSelected(new Set(visible.map((i) => i.id)))}>
            Select All Visible
          </button>
          <div className="ml-auto flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => bulkAction('used')}>Mark Used</Button>
            <Button size="sm" variant="outline" onClick={() => bulkAction('unused')}>Mark Unused</Button>
            <Button size="sm" variant="outline" onClick={() => bulkAction('favorite')}>Add Favorite</Button>
            <Button size="sm" variant="danger" onClick={() => bulkAction('delete')}><Trash2 className="h-3.5 w-3.5" /> Delete</Button>
          </div>
        </div>
      )}

      {images === null && <CardGridSkeleton count={20} />}

      {images !== null && filtered.length === 0 && (
        <EmptyState title="No images match this view." description="Try a different filter, or upload some images to get started." action={{ label: 'Upload Images', onClick: async () => { const u = await imageService.upload(6); setImages((imgs) => (imgs ? [...u, ...imgs] : imgs)) } }} />
      )}

      {images !== null && filtered.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {visible.map((img) => (
              <div key={img.id} className="group relative overflow-hidden rounded-xl border border-base-700 bg-base-850">
                <button
                  onClick={() => toggleSelect(img.id)}
                  aria-label={selected.has(img.id) ? 'Deselect image' : 'Select image'}
                  className="absolute left-2 top-2 z-10 rounded-md bg-black/40 p-1 text-white"
                >
                  {selected.has(img.id) ? <CheckSquare className="h-4 w-4 text-brand-400" /> : <Square className="h-4 w-4" />}
                </button>
                {img.favorite && (
                  <span className="absolute right-2 top-2 z-10 rounded-md bg-black/40 p-1 text-accent-amber">
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </span>
                )}
                <Thumb gradient={img.color} className="aspect-[9/16] w-full" rounded="rounded-none" />
                <div className="p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="truncate text-xs font-medium text-base-200">{img.id}</span>
                    <Dropdown
                      align="right"
                      trigger={<span className="rounded p-0.5 text-base-400 hover:text-base-100"><MoreHorizontal className="h-3.5 w-3.5" /></span>}
                      items={[
                        { label: 'Preview', icon: <Eye className="h-4 w-4" />, onClick: () => showToast(`Previewing ${img.id}`, 'info') },
                        { label: 'View Usage', icon: <BarChart2 className="h-4 w-4" />, onClick: () => showToast(`${img.id} used in ${img.usageCount} video(s).`, 'info') },
                        { divider: true, label: '' },
                        {
                          label: 'Delete',
                          icon: <Trash2 className="h-4 w-4" />,
                          danger: true,
                          onClick: () =>
                            imageService.remove([img.id]).then(() => {
                              setImages((imgs) => (imgs ? imgs.filter((i) => i.id !== img.id) : imgs))
                              showToast('Image deleted.', 'error')
                            }),
                        },
                      ]}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <Badge tone={img.used ? 'success' : 'neutral'}>{img.used ? 'Used' : 'Unused'}</Badge>
                    <span className="text-[11px] text-base-500">{img.usageCount}×</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {visible.length < filtered.length && (
            <div className="flex justify-center pt-2">
              <Button variant="outline" onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}>
                Load More ({filtered.length - visible.length} remaining)
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
