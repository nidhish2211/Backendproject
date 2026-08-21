import { useMemo, useState } from 'react'
import useApiData from '../hooks/useApiData'
import { getIssues } from '../services/api'
import { LoadingState, ErrorState } from '../components/common/States'
import PageHeader from '../components/layout/PageHeader'
import Icon from '../components/common/Icon'
import IssueTable from '../components/issues/IssueTable'

export default function Issues() {
  const { data: issues, loading, error, reload } = useApiData(getIssues, [])
  const [query, setQuery] = useState('')
  const [priority, setPriority] = useState('all')
  const [status, setStatus] = useState('all')

  const filtered = useMemo(() => {
    if (!issues) return []
    return issues.filter((issue) => {
      if (priority !== 'all' && issue.priority !== priority) return false
      if (status !== 'all' && issue.status !== status) return false
      if (query.trim() && !issue.title.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })
  }, [issues, query, priority, status])

  if (loading) return <LoadingState label="Loading issues..." />
  if (error) return <ErrorState description="Couldn't load issues." onRetry={reload} />

  return (
    <div className="flex flex-col gap-stack-lg">
      <PageHeader title="Issues" description="Track and triage issues across every repository." />

      <div className="flex flex-wrap gap-3">
        <div className="flex items-center bg-surface-container-low border border-outline-variant rounded px-3 py-1.5 w-full sm:w-72 focus-within:border-primary transition-colors">
          <Icon name="search" size={16} className="text-on-surface-variant mr-2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-on-surface w-full p-0 font-body-sm focus:ring-0 placeholder-on-surface-variant"
            placeholder="Search issues..."
          />
        </div>
        <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded px-2.5 py-1">
          <span className="font-label-caps text-label-caps text-on-surface-variant">PRIORITY:</span>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="bg-transparent border-none p-0 pr-4 font-body-sm text-body-sm text-primary focus:ring-0 cursor-pointer text-sm"
          >
            <option value="all">All</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded px-2.5 py-1">
          <span className="font-label-caps text-label-caps text-on-surface-variant">STATUS:</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-transparent border-none p-0 pr-4 font-body-sm text-body-sm text-primary focus:ring-0 cursor-pointer text-sm"
          >
            <option value="all">All</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      <IssueTable issues={filtered} />
    </div>
  )
}
