import { useState, useMemo } from 'react'
import useApiData from '../hooks/useApiData'
import { getRepositories } from '../services/api'
import { LoadingState, ErrorState, EmptyState } from '../components/common/States'
import PageHeader from '../components/layout/PageHeader'
import RepositoryCard from '../components/repositories/RepositoryCard'
import Icon from '../components/common/Icon'

export default function Repositories() {
  const { data: repos, loading, error, reload } = useApiData(getRepositories, [])
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!repos) return []
    if (!query.trim()) return repos
    const q = query.toLowerCase()
    return repos.filter((r) => r.name.toLowerCase().includes(q) || r.language.toLowerCase().includes(q))
  }, [repos, query])

  if (loading) return <LoadingState label="Loading repositories..." />
  if (error) return <ErrorState description="Couldn't load repositories." onRetry={reload} />

  return (
    <div>
      <PageHeader
        title="Repositories"
        description={`${repos.length} repositories tracked across your organization.`}
        actions={
          <div className="flex items-center bg-surface-container-low border border-outline-variant rounded px-3 py-1.5 w-64 focus-within:border-primary transition-colors">
            <Icon name="search" size={16} className="text-on-surface-variant mr-2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-on-surface w-full p-0 font-body-sm focus:ring-0 placeholder-on-surface-variant"
              placeholder="Filter repositories..."
            />
          </div>
        }
      />
      {filtered.length === 0 ? (
        <EmptyState icon="inventory_2" title="No repositories match" description="Try a different search term." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-stack-md">
          {filtered.map((repo) => (
            <RepositoryCard key={repo.id} repo={repo} />
          ))}
        </div>
      )}
    </div>
  )
}
