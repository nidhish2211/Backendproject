export default function Avatar({ name, initials, src, size = 20 }) {
  const px = `${size}px`
  if (src) {
    return (
      <img
        alt={name}
        src={src}
        className="rounded-full object-cover border border-panel-border shrink-0"
        style={{ width: px, height: px }}
      />
    )
  }
  return (
    <div
      className="rounded-full bg-surface-container-highest border border-panel-border flex items-center justify-center font-code-sm text-on-surface shrink-0"
      style={{ width: px, height: px, fontSize: size * 0.45 }}
      title={name}
    >
      {initials}
    </div>
  )
}
