import { useState } from 'react'
import { navCategories } from './navConfig'
import { resolvePermission, usePermissions } from './usePermissions'
import type { NavItem } from './types'
import './Sidebar.css'

interface SidebarProps {
  selectedId: string | null
  onSelect: (item: NavItem) => void
}

function Sidebar({ selectedId, onSelect }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [openCategories, setOpenCategories] = useState<Set<string>>(
    () => new Set(navCategories.map((category) => category.id)),
  )
  const { permissions } = usePermissions()

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <nav className={`sidebar${collapsed ? ' sidebar--collapsed' : ''}`}>
      <div className="sidebar__header">
        {!collapsed && <span className="sidebar__title">Menu</span>}
        <button
          type="button"
          className="sidebar__toggle"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '»' : '«'}
        </button>
      </div>

      <div className="sidebar__categories">
        {navCategories.map((category) => {
          const categoryState = resolvePermission(permissions, category.permissionKey)
          if (categoryState === 'hidden') return null

          const isLocked = categoryState === 'locked'
          const isOpen = openCategories.has(category.id)

          return (
            <div className="sidebar__category" key={category.id}>
              <button
                type="button"
                className="sidebar__category-header"
                onClick={() => toggleCategory(category.id)}
                disabled={isLocked}
                aria-expanded={isOpen}
              >
                <span className="sidebar__category-label">{category.label}</span>
                {isLocked ? (
                  <span className="sidebar__lock-icon" aria-hidden="true">
                    🔒
                  </span>
                ) : (
                  <span
                    className={`sidebar__chevron${isOpen ? ' sidebar__chevron--open' : ''}`}
                    aria-hidden="true"
                  >
                    ›
                  </span>
                )}
              </button>

              {!isLocked && isOpen && (
                <ul className="sidebar__items">
                  {category.items.map((item) => {
                    const itemState = resolvePermission(permissions, item.permissionKey)
                    if (itemState === 'hidden') return null

                    const itemLocked = itemState === 'locked'

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          className={`sidebar__item${selectedId === item.id ? ' sidebar__item--active' : ''}${itemLocked ? ' sidebar__item--locked' : ''}`}
                          disabled={itemLocked}
                          onClick={() => onSelect(item)}
                        >
                          <span>{item.label}</span>
                          {itemLocked && (
                            <span className="sidebar__lock-icon" aria-hidden="true">
                              🔒
                            </span>
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </nav>
  )
}

export default Sidebar
