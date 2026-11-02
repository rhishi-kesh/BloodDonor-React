import { Icon } from '../common/Icon.jsx';
import { PasswordField } from '../forms/PasswordField.jsx';
import { DIVISIONS, GROUPS } from '../constants.js';

export function RegistrationForm({ onSubmit, setModal }) {
  return (
<form className="modal-form" onSubmit={onSubmit}>
              <div className="form-two-col">
                <label>
                  পূর্ণ নাম
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="আপনার নাম"
                  />
                </label>
                <label>
                  মোবাইল নম্বর
                  <input
                    name="mobile"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="01XXXXXXXXX"
                    pattern="01[0-9]{9}"
                  />
                </label>
              </div>
              <label>
                ইমেইল ঠিকানা
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="আপনার ইমেইল"
                />
              </label>
              <div className="form-two-col">
                <PasswordField
                  label="পাসওয়ার্ড"
                  name="password"
                  required
                  minLength="6"
                  autoComplete="new-password"
                  placeholder="কমপক্ষে ৬ অক্ষর"
                />
                <PasswordField
                  label="পাসওয়ার্ড নিশ্চিত করুন"
                  name="confirmPassword"
                  required
                  minLength="6"
                  autoComplete="new-password"
                  placeholder="আবার লিখুন"
                />
              </div>
              <div className="form-two-col">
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
              </div>
              <div className="form-two-col">
                <label>
                  জেলা
                  <input name="district" required placeholder="জেলার নাম" />
                </label>
                <label>
                  উপজেলা
                  <input name="upazila" required placeholder="উপজেলার নাম" />
                </label>
              </div>
              <label>
                এলাকা <span className="optional-label">(ঐচ্ছিক)</span>
                <input name="area" placeholder="এলাকার নাম" />
              </label>
              <label className="check-label">
                <input type="checkbox" name="available" />
                <span>আমি রক্তদানে আগ্রহী</span>
              </label>
              <label className="check-label terms-check">
                <input type="checkbox" required />
                <span>আমি ব্যবহারের শর্তাবলি ও গোপনীয়তা নীতিতে সম্মত।</span>
              </label>
              <p className="form-hint">
                স্বেচ্ছায় রক্তদানের আগ্রহ চিকিৎসাগত যোগ্যতার নিশ্চয়তা নয়।
              </p>
              <button
                type="submit"
                className="button button-primary modal-submit"
              >
                অ্যাকাউন্ট তৈরি করুন <Icon name="arrow" size={17} />
              </button>
              <p className="modal-switch">
                আগে থেকেই অ্যাকাউন্ট আছে?{" "}
                <button type="button" onClick={() => setModal("login")}>
                  লগইন করুন
                </button>
              </p>
            </form>
  );
}
