import { useMemo, useState } from 'react'
import useApiData from '../hooks/useApiData'
import { getPullRequests, getRepositories } from '../services/api'
import { LoadingState, ErrorState } from '../components/common/States'
import PageHeader from '../components/layout/PageHeader'
import Icon from '../components/common/Icon'
import PRFilterBar from '../components/pullRequests/PRFilterBar'
import PRTable from '../components/pullRequests/PRTable'

const PAGE_SIZE = 6

export default function PullRequests() {
  const { data: prs, loading, error, reload } = useApiData(getPullRequests, [])
  const { data: repos } = useApiData(getRepositories, [])
  const [filters, setFilters] = useState({ status: 'all', repo: 'all', risk: 'any' })
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    if (!prs) return []
    return prs.filter((pr) => {
      if (filters.status !== 'all' && pr.status !== filters.status) return false
      if (filters.repo !== 'all' && pr.repositoryId !== filters.repo) return false
      if (filters.risk === 'high' && pr.aiRiskScore <= 70) return false
      if (filters.risk === 'medium' && (pr.aiRiskScore < 30 || pr.aiRiskScore > 70)) return false
      if (filters.risk === 'low' && pr.aiRiskScore >= 30) return false
      return true
    })
  }, [prs, filters])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  if (loading) return <LoadingState label="Loading pull requests..." />
  if (error) return <ErrorState description="Couldn't load pull requests." onRetry={reload} />

  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader
        title="Pull Requests"
        description="Manage and review active merges across all repositories."
        actions={
          <>
            <button className="flex items-center gap-2 bg-panel-raised border border-panel-border text-primary px-3 py-1.5 rounded font-body-sm text-body-sm hover:border-panel-border-hover transition-colors">
              <Icon name="filter_list" size={18} /> Filter
            </button>
            <button className="flex items-center gap-2 bg-primary text-canvas-deep px-4 py-1.5 rounded font-body-sm text-body-sm font-medium hover:bg-primary/90 transition-colors">
              <Icon name="add" size={18} /> New PR
            </button>
          </>
        }
      />
      <PRFilterBar
        filters={filters}
        onChange={(f) => {
          setFilters(f)
          setPage(1)
        }}
        repositoryOptions={(repos ?? []).map((r) => r.id)}
      />
      <div>
        <PRTable pullRequests={pageItems} />
        {filtered.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t-0 bg-panel-raised/30 border border-t-0 border-panel-border rounded-b-lg -mt-px">
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} PRs
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 flex items-center justify-center rounded border border-panel-border bg-panel-deep text-on-surface-variant hover:text-primary hover:border-panel-border-hover disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon name="chevron_left" size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`w-8 h-8 flex items-center justify-center rounded border text-sm font-medium ${
                    n === page
                      ? 'border-panel-border-hover bg-panel-border text-primary'
                      : 'border-panel-border bg-panel-deep text-on-surface-variant hover:text-primary hover:border-panel-border-hover'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded border border-panel-border bg-panel-deep text-on-surface-variant hover:text-primary hover:border-panel-border-hover disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon name="chevron_right" size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
