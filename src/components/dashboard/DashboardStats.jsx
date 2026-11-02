export function DashboardStats({ requests }) {
  const stats = [
    ['মোট আবেদন', requests.length],
    [
      'সক্রিয় আবেদন',
      requests.filter((request) => request.status === 'active').length,
    ],
    [
      'রক্ত পাওয়া গেছে',
      requests.filter((request) => request.status === 'found').length,
    ],
  ]

  return (
    <div className="dashboard-stats">
      {stats.map(([label, value]) => (
        <div className="mini-stat" key={label}>
          <strong>{value.toLocaleString('bn-BD')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}
