import { NavLink } from 'react-router-dom'
import Icon from '../common/Icon'
import { navItems, settingsItem } from './navConfig'

function NavRow({ item }) {
  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2 rounded-lg font-body-base text-body-base transition-colors duration-150 active:scale-[0.98] ${
          isActive
            ? 'text-primary font-bold border-r-2 border-primary bg-surface-container-highest'
            : 'text-on-surface-variant hover:bg-surface-container-highest'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon name={item.icon} size={20} fill={isActive} />
          <span>{item.label}</span>
        </>
      )}
    </NavLink>
  )
}

export default function SideNavBar() {
  return (
    <nav className="bg-surface-container-low w-[280px] h-screen fixed left-0 top-0 border-r border-outline-variant z-30 hidden md:flex flex-col py-stack-md justify-between">
      <div className="px-gutter">
        <div className="flex items-center gap-3 mb-stack-lg px-2">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary">
            <Icon name="terminal" size={20} fill />
          </div>
          <div>
            <h1 className="font-headline-sm text-headline-sm font-bold text-on-surface leading-tight">
              DevPulse AI
            </h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
              Engineering Intelligence
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-unit">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavRow item={item} />
            </li>
          ))}
        </ul>
      </div>
      <div className="px-gutter mt-auto">
        <NavRow item={settingsItem} />
      </div>
    </nav>
  )
}
