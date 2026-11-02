import { Icon } from '../common/Icon.jsx'
import { EmptyState } from '../common/EmptyState.jsx'

export function RequestDetails({ request, onReport }) {
  if (!request) {
    return (
      <EmptyState
        icon="search"
        title="আবেদনটি পাওয়া যায়নি"
        text="আবেদনটি হয়তো সরিয়ে ফেলা হয়েছে।"
      />
    )
  }

  return (
    <div className="request-detail-view">
      <div className="request-detail-blood">
        <span className="blood-badge">{request.bloodGroup}</span>
        <span className={`status-badge ${request.status}`}>
          {request.status === 'active'
            ? 'সক্রিয় আবেদন'
            : request.status === 'found'
              ? 'রক্ত পাওয়া গেছে'
              : 'বাতিল'}
        </span>
      </div>
      <h3>{request.patientName}</h3>
      <div className="detail-list">
        <p>
          <Icon name="drop" size={17} />
          <span><strong>প্রয়োজনীয় রক্ত</strong>{request.units} ব্যাগ</span>
        </p>
        <p>
          <Icon name="hospital" size={17} />
          <span><strong>হাসপাতাল</strong>{request.hospital}</span>
        </p>
        <p>
          <Icon name="calendar" size={17} />
          <span>
            <strong>প্রয়োজনীয় সময়</strong>
            {request.requiredAt
              ? new Date(request.requiredAt).toLocaleString('bn-BD')
              : 'উল্লেখ নেই'}
          </span>
        </p>
        <p>
          <Icon name="pin" size={17} />
          <span>
            <strong>ঠিকানা</strong>
            {[request.upazila, request.district, request.division]
              .filter(Boolean)
              .join(', ')}
          </span>
        </p>
      </div>
      {request.contact ? (
        <a
          className="button button-primary modal-submit"
          href={`tel:${request.contact}`}
        >
          <Icon name="phone" size={17} /> আবেদনকারীর সঙ্গে যোগাযোগ করুন
        </a>
      ) : (
        <button type="button" className="button button-outline modal-submit" disabled>
          <Icon name="phone" size={17} /> যোগাযোগের নম্বর দেওয়া হয়নি
        </button>
      )}
      <p className="form-hint">
        যোগাযোগের আগে রোগীর পরিবারের সম্মতি নিন এবং হাসপাতালের নির্দেশনা অনুসরণ করুন।
      </p>
      {onReport && (
        <button
          type="button"
          className="request-report-button detail-report-button"
          onClick={() => onReport(request)}
        >
          <Icon name="flag" size={15} /> এই আবেদনটি রিপোর্ট করুন
        </button>
      )}
    </div>
  )
}
