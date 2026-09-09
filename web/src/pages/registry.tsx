import { lazy } from 'react'
import type { ComponentType } from 'react'

// Maps a nav item's id (see navigation/navConfig.ts) to the component that
// renders its page. Lazy-imported so a page's code (and its dependencies —
// a calendar library, a gallery viewer, whatever it needs) only loads when
// that page is actually visited.
//
// Add an entry here for every page you build. An id with no entry falls
// back to a "not built yet" placeholder in DashboardLayout, so nav items
// can exist ahead of their pages.
export const pageRegistry: Record<string, ComponentType> = {
  dashboard: lazy(() => import('./Dashboard')),
}
