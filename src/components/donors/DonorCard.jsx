import { Icon } from '../common/Icon.jsx';

export function DonorCard({ donor, onContact, onReport }) {
  const canCall = donor.mobile && donor.isNumberPrivate === false;

  return (
    <article className="donor-card">
      <div className="donor-card-top">
        <div className="donor-avatar">{donor.name.slice(0, 1)}</div>
        <span className="available-badge"><i /> রক্তদানে আগ্রহী</span>
      </div>
      <div className="donor-main">
        <h3>{donor.name}</h3>
        <span className="blood-badge">{donor.bloodGroup}</span>
      </div>
      <div className="donor-location">
        <Icon name="pin" size={16} />
        <span>{[donor.upazila, donor.district, donor.division].filter(Boolean).join(', ')}</span>
      </div>
      <div className="donor-donation">
        <Icon name="calendar" size={15} /> সর্বশেষ রক্তদান: {donor.lastDonation ? new Date(donor.lastDonation).toLocaleDateString('bn-BD') : 'তথ্য দেওয়া হয়নি'}
      </div>
      <div className="donor-card-actions">
        {canCall ? (
          <a className="button button-outline donor-contact" href={`tel:${donor.mobile}`}>
            <Icon name="phone" size={16} /> যোগাযোগ করুন
          </a>
        ) : (
          <button type="button" className="button button-outline donor-contact" onClick={() => onContact(donor)}>
            <Icon name="phone" size={16} /> যোগাযোগ করুন
          </button>
        )}
        {onReport && (
          <button type="button" className="donor-report-button" onClick={() => onReport(donor)} aria-label={`${donor.name}-কে রিপোর্ট করুন`}>
            <Icon name="flag" size={16} /> রিপোর্ট
          </button>
        )}
      </div>
    </article>
  );
}
