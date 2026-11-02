import { Icon } from '../common/Icon.jsx'

export function ReportForm({ target, onSubmit }) {
  const isDonor = target?.type === 'donor'

  return (
    <form className="modal-form" onSubmit={onSubmit}>
      <p className="report-target">
        {isDonor ? 'রক্তদাতা' : 'রক্তের আবেদন'}: <strong>{target?.label}</strong>
      </p>
      <label>
        রিপোর্টের কারণ
        <textarea
          name="description"
          rows="4"
          required
          minLength="10"
          maxLength="1000"
          placeholder="সমস্যাটি সংক্ষেপে লিখুন"
        />
      </label>
      <p className="form-hint">রিপোর্টটি পর্যালোচনার জন্য এই ডেমো ব্রাউজারে সংরক্ষিত হবে।</p>
      <button type="submit" className="button button-primary modal-submit">
        <Icon name="flag" size={17} /> রিপোর্ট জমা দিন
      </button>
    </form>
  )
}
