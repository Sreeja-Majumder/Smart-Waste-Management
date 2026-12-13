// A small colored pill for any status value used across the app —
// complaint statuses (Pending / In Progress / Resolved) and
// reward statuses (Pending / Redeemed / Delivered) both fit here.
const STATUS_STYLES = {
  Pending: { background: '#fff3cd', color: '#8a6100' },
  'In Progress': { background: '#cfe2ff', color: '#0b3d91' },
  Resolved: { background: '#d4edda', color: '#1b5e20' },
  Redeemed: { background: '#d4edda', color: '#1b5e20' },
  Delivered: { background: '#e2d9f3', color: '#4a2f7a' },
}

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || { background: '#eee', color: '#333' }

  return (
    <span
      className="status-pill"
      style={{
        background: style.background,
        color: style.color,
        padding: '5px 12px',
        borderRadius: '20px',
        fontSize: '13px',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
      }}
    >
      {status}
    </span>
  )
}

export default StatusBadge
