import React from 'react'
import StatsGrid from './StatsGrid'

function Dashboard({dark}) {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <StatsGrid dark={dark} />
    </div>
  )
}

export default Dashboard
