import { useEffect, useState } from 'react'
import type { PermissionState } from './types'

export type PermissionMap = Record<string, PermissionState>

// TODO: replace with a real request once the permissions API exists, e.g.
//   const res = await fetch('/api/permissions')
//   return res.json()
// Keys not present in the returned map default to 'visible' (see
// resolvePermission below), so this stub currently leaves everything shown.
async function fetchPermissions(): Promise<PermissionMap> {
  return {}
}

export function usePermissions() {
  const [permissions, setPermissions] = useState<PermissionMap>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    fetchPermissions().then((result) => {
      if (!cancelled) {
        setPermissions(result)
        setLoading(false)
      }
    })

    return () => {
      cancelled = true
    }
  }, [])

  return { permissions, loading }
}

export function resolvePermission(
  permissions: PermissionMap,
  key?: string,
): PermissionState {
  if (!key) return 'visible'
  return permissions[key] ?? 'visible'
}
