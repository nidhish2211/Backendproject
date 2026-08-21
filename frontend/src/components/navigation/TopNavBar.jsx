import { useEffect, useState } from 'react'
import Icon from '../common/Icon'
import Avatar from '../common/Avatar'
import { getCurrentUser } from '../../services/api'

export default function TopNavBar({ searchPlaceholder = 'Search repos, PRs, issues...' }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    getCurrentUser().then(setUser)
  }, [])

  return (
    <header className="bg-surface text-primary font-body-sm text-body-sm fixed w-full top-0 border-b border-outline-variant z-20 flex justify-between items-center h-16 pl-gutter md:pl-[296px] pr-margin-desktop">
      <div className="flex items-center bg-surface-container-low border border-outline-variant rounded px-3 py-1.5 w-64 focus-within:border-primary transition-colors">
        <Icon name="search" size={18} className="text-on-surface-variant mr-2" />
        <input
          className="bg-transparent border-none outline-none text-on-surface w-full p-0 font-body-sm focus:ring-0 placeholder-on-surface-variant"
          placeholder={searchPlaceholder}
          type="text"
        />
        <div className="hidden sm:flex items-center gap-1 border border-outline-variant rounded px-1.5 py-0.5 bg-surface">
          <span className="font-code-sm text-code-sm text-on-surface-variant text-[10px]">⌘K</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-on-surface-variant hover:text-primary transition-opacity opacity-80 hover:opacity-100 duration-150 relative">
          <Icon name="notifications" size={22} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border border-surface" />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-opacity opacity-80 hover:opacity-100 duration-150">
          <Icon name="help_outline" size={22} />
        </button>
        {user && (
          <div className="ml-2 cursor-pointer hover:opacity-80 transition-opacity">
            <Avatar name={user.name} src={user.avatar} size={32} />
          </div>
        )}
      </div>
    </header>
  )
}
