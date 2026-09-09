import { Suspense, useState } from 'react'
import Sidebar from '../navigation/Sidebar'
import type { NavItem } from '../navigation/types'
import { pageRegistry } from '../pages/registry'
import './DashboardLayout.css'

function DashboardLayout() {
  const [selectedItem, setSelectedItem] = useState<NavItem | null>(null)
  const PageComponent = selectedItem ? pageRegistry[selectedItem.id] : undefined

  return (
    <div className="dashboard">
      <Sidebar selectedId={selectedItem?.id ?? null} onSelect={setSelectedItem} />
      <main className="dashboard__main">
        <div className="dashboard__content">
          {!selectedItem && (
            <p className="dashboard__placeholder">Select a page from the menu to get started.</p>
          )}

          {selectedItem && !PageComponent && (
            <>
              <h1>{selectedItem.label}</h1>
              <p className="dashboard__placeholder">This page hasn't been built yet.</p>
            </>
          )}

          {selectedItem && PageComponent && (
            <Suspense fallback={<p className="dashboard__placeholder">Loading…</p>}>
              <PageComponent />
            </Suspense>
          )}
        </div>
      </main>
    </div>
  )
}

export default DashboardLayout
