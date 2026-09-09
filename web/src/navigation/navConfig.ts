import type { NavCategory } from './types'

// Add categories and pages here as they're built. Each item's optional
// `permissionKey` is looked up against the permissions map returned by the
// API (see usePermissions.ts) to decide whether it's shown, hidden, or
// rendered as locked.
export const navCategories: NavCategory[] = [
  {
    id: 'general',
    label: 'General',
    items: [
      { id: 'overview', label: 'Overview' },
      { id: 'downloads', label: 'Downloads' },
      { id: 'gallery', label: 'Gallery' },
      { id: 'quotes', label: 'Quotes' },
    ],
  },
  {
    id: 'tommy-mommy',
    label: 'Tommy Mommy',
    items: [
      { id: 'tms1', label: 'TM Season 1' },
      { id: 'tms2', label: 'TM Season 2' },
      { id: 'tms3', label: 'TM Season 3' },
    ],
  },
  {
    id: 'server',
    label: 'Server',
    items: [
      { id: 'server-actions', label: 'Server Actions' },
      { id: 'server-console', label: 'Console' },
      { id: 'server-backups', label: 'Backups' },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    items: [
      { id: 'user-management', label: 'User Management' },
      { id: 'audit-logs', label: 'Audit Log' },
      { id: 'settings', label: 'Settings' },
    ],
  },
]
