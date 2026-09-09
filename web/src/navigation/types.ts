export type PermissionState = 'visible' | 'hidden' | 'locked'

export interface NavItem {
  id: string
  label: string
  // Key checked against the permissions map from the API. Omit for items
  // that are always visible to anyone who can see the parent category.
  permissionKey?: string
}

export interface NavCategory {
  id: string
  label: string
  items: NavItem[]
  // Key checked against the permissions map from the API. Omit for
  // categories that are always visible.
  permissionKey?: string
}
