import { Icon } from '../common/Icon.jsx';
import { DIVISIONS, GROUPS } from '../constants.js';

export function BloodRequestForm({ onSubmit }) {
  return (
<form className="modal-form" onSubmit={onSubmit}>
              <div className="form-two-col">
                <label>
                  রোগীর নাম
                  <input
                    name="patientName"
                    required
                    placeholder="রোগীর পূর্ণ নাম"
                  />
                </label>
                <label>
                  রক্তের গ্রুপ
                  <select name="bloodGroup" required defaultValue="">
                    <option value="" disabled>
                      নির্বাচন করুন
                    </option>
                    {GROUPS.map((group) => (
                      <option key={group}>{group}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-two-col">
                <label>
                  রক্তের পরিমাণ (ব্যাগ)
                  <input
                    name="units"
                    type="number"
                    min="1"
                    max="10"
                    required
                    defaultValue="1"
                  />
                </label>
                <label>
                  প্রয়োজনের তারিখ ও সময়
                  <input name="requiredAt" type="datetime-local" required />
                </label>
              </div>
              <label>
                হাসপাতালের নাম
                <input name="hospital" required placeholder="হাসপাতালের নাম" />
              </label>
              <label>
                যোগাযোগের নম্বর
                <input
                  name="contact"
                  type="tel"
                  required
                  pattern="01[0-9]{9}"
                  placeholder="01XXXXXXXXX"
                />
              </label>
              <div className="form-two-col">
                <label>
                  বিভাগ
                  <select name="division" required defaultValue="">
                    <option value="" disabled>
                      নির্বাচন করুন
                    </option>
                    {DIVISIONS.map((division) => (
                      <option key={division}>{division}</option>
                    ))}
                  </select>
                </label>
                <label>
                  জেলা
                  <input name="district" required placeholder="জেলার নাম" />
                </label>
              </div>
              <label>
                উপজেলা
                <input name="upazila" required placeholder="উপজেলার নাম" />
              </label>
              <p className="form-hint">
                আবেদনটি ডেমো হিসেবে এই ব্রাউজারে সংরক্ষিত হবে। রোগীর ব্যক্তিগত
                তথ্য শেয়ার করার আগে সম্মতি নিন।
              </p>
              <button
                type="submit"
                className="button button-primary modal-submit"
              >
                আবেদন জমা দিন <Icon name="arrow" size={17} />
              </button>
            </form>
  );
}
