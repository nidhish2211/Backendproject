
import Panel from '../common/Panel'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const markdownComponents = {
    h2: ({ children }) => (
        <h2 className="text-lg font-semibold text-on-surface mt-8 mb-4 pb-2 border-b border-outline-variant">
            {children}
        </h2>
    ),

    h3: ({ children }) => (
        <h3 className="text-base font-semibold text-on-surface mt-5 mb-2">
            {children}
        </h3>
    ),

    p: ({ children }) => (
        <p className="text-sm text-on-surface-variant leading-7 mb-3">
            {children}
        </p>
    ),

    ul: ({ children }) => (
        <ul className="list-disc pl-6 space-y-2 mb-4 text-sm text-on-surface-variant">
            {children}
        </ul>
    ),

    ol: ({ children }) => (
        <ol className="list-decimal pl-6 space-y-2 mb-4 text-sm text-on-surface-variant">
            {children}
        </ol>
    ),

    li: ({ children }) => (
        <li className="leading-6">{children}</li>
    ),

    strong: ({ children }) => (
        <strong className="font-semibold text-on-surface">
            {children}
        </strong>
    ),

    table: ({ children }) => (
        <div className="overflow-x-auto mb-6 rounded-xl border border-outline-variant">
            <table className="w-full text-sm text-left">
                {children}
            </table>
        </div>
    ),

    th: ({ children }) => (
        <th className="px-4 py-3 font-semibold text-on-surface bg-surface-container border-b border-outline-variant whitespace-nowrap">
            {children}
        </th>
    ),

    td: ({ children }) => (
        <td className="px-4 py-3 text-on-surface-variant border-b border-outline-variant">
            {children}
        </td>
    )
}
export default function AIInsightsPanel({
    insights,
    loading,
    error,
    onRefresh
}) {
    return (
        <Panel className="col-span-12">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                        AI Engineering Insights
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1">
                        AI-powered analysis of your GitHub repositories
                    </p>
                </div>

                <button
                    onClick={onRefresh}
                    disabled={loading}
                    className="px-4 py-2 rounded-lg border border-outline-variant text-sm hover:bg-surface-container disabled:opacity-50"
                >
                    {loading ? 'Generating...' : 'Regenerate Insights'}
                </button>
            </div>

            {loading && (
                <div className="flex items-center gap-2 mb-4 text-sm text-on-surface-variant">
                    <span className="animate-spin h-4 w-4 rounded-full border-2 border-current border-t-transparent" />
                    {insights
                        ? 'Refreshing engineering insights...'
                        : 'Analyzing repository data and generating insights...'}
                </div>
            )}

            {error && (
                <p className="text-sm text-red-500">
                    {error.message || 'Failed to load AI insights.'}
                </p>
            )}

            {insights?.insights && (
                <>
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={markdownComponents}
                        >
                            {insights.insights}
                        </ReactMarkdown>
                    </div>

                    <p className="text-xs text-on-surface-variant mt-6">
                        Generated at: {new Date(insights.generatedAt).toLocaleString()}
                    </p>
                </>
            )}
        </Panel>
    )
}
