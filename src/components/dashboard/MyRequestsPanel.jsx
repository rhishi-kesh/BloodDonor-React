import { Icon } from '../common/Icon.jsx'

export function MyRequestsPanel({ myRequests, setModal, updateRequestStatus }) {
  return (
    <section className="dashboard-panel">
      <div className="panel-heading">
        <div>
          <h3>আমার রক্তের আবেদন</h3>
          <p>আপনার জমা দেওয়া আবেদনগুলো পরিচালনা করুন</p>
        </div>
        <button
          type="button"
          className="text-link"
          onClick={() => setModal('request')}
        >
          নতুন আবেদন <Icon name="plus" size={16} />
        </button>
      </div>
      {myRequests.length ? (
        <div className="my-request-list">
          {myRequests.map((request) => (
            <div className="my-request-row" key={request.id}>
              <span className="blood-badge">{request.bloodGroup}</span>
              <div>
                <strong>{request.patientName}</strong>
                <small>
                  {request.hospital} · {request.upazila}
                </small>
              </div>
              <span className={`status-badge ${request.status}`}>
                {request.status === 'active'
                  ? 'সক্রিয়'
                  : request.status === 'found'
                    ? 'রক্ত পাওয়া গেছে'
                    : 'বাতিল'}
              </span>
              {request.status === 'active' && (
                <div className="request-actions">
                  <button
                    title="রক্ত পাওয়া গেছে"
                    type="button"
                    onClick={() => updateRequestStatus(request.id, 'found')}
                  >
                    <Icon name="check" size={17} />
                  </button>
                  <button
                    title="আবেদন বাতিল"
                    type="button"
                    onClick={() => {
                      if (window.confirm('এই আবেদনটি বাতিল করতে চান?')) {
                        updateRequestStatus(request.id, 'cancelled')
                      }
                    }}
                  >
                    <Icon name="close" size={17} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="dashboard-empty">আপনি এখনো কোনো রক্তের আবেদন করেননি।</p>
      )}
    </section>
  )
}
