import { Icon } from '../common/Icon.jsx';
import { PasswordField } from '../forms/PasswordField.jsx';

export function LoginForm({ onSubmit, setModal, showToast }) {
  return (
<form className="modal-form" onSubmit={onSubmit}>
              <label>
                ইমেইল ঠিকানা
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="আপনার ইমেইল"
                />
              </label>
              <PasswordField
                label="পাসওয়ার্ড"
                name="password"
                required
                minLength="6"
                autoComplete="current-password"
                placeholder="পাসওয়ার্ড"
              />
              <div className="login-options">
                <label className="check-label">
                  <input type="checkbox" name="remember" defaultChecked />
                  <span>এই ব্রাউজারে লগইন রাখুন</span>
                </label>
                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    showToast(
                      "পাসওয়ার্ড পুনরুদ্ধার ব্যাকএন্ড যুক্ত হলে সক্রিয় হবে।",
                    )
                  }
                >
                  পাসওয়ার্ড ভুলে গেছেন?
                </button>
              </div>
              <p className="form-hint">
                এই ডেমোতে নিবন্ধিত ইমেইল দিয়ে প্রবেশ করুন। পাসওয়ার্ড যাচাই
                ব্যাকএন্ড যুক্ত হলে সক্রিয় হবে।
              </p>
              <button
                type="submit"
                className="button button-primary modal-submit"
              >
                লগইন করুন <Icon name="arrow" size={17} />
              </button>
              <p className="modal-switch">
                অ্যাকাউন্ট নেই?{" "}
                <button type="button" onClick={() => setModal("register")}>
                  নিবন্ধন করুন
                </button>
              </p>
            </form>
  );
}
