
function CommitList({ commits = [] }) {
  if (commits.length === 0) {
    return (
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-stack-md text-on-surface-variant">
        No commits found for this repository.
      </div>
    )
  }

  return (
    <div className="bg-surface-container-low border border-outline-variant rounded-xl divide-y divide-outline-variant">
      {commits.map((commit) => (
        <div
          key={commit.id}
          className="flex items-start gap-3 p-stack-md"
        >
          <img
            src={
              commit.avatarUrl ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(commit.author)}`
            }
            alt={commit.author}
            className="w-9 h-9 rounded-full"
          />

          <div className="flex-1 min-w-0">
            <p className="text-on-surface font-medium">
              {commit.message.split("\n")[0]}
            </p>

            <p className="text-sm text-on-surface-variant mt-1">
              {commit.author} ·{" "}
              {new Date(commit.committedAt).toLocaleString()}
            </p>
          </div>

          <a
            href={commit.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-primary text-sm hover:underline shrink-0"
          >
            {commit.githubId?.slice(0, 7)}
          </a>
        </div>
      ))}
    </div>
  )
}

export default CommitList
