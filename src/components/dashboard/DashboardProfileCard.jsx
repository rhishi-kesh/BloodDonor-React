import { Icon } from '../common/Icon.jsx';

export function DashboardProfileCard({ currentUser, setCurrentUser, navigate, showToast }) {
  return (
<aside className="dashboard-profile-card">
                  <div className="dashboard-avatar">
                    {currentUser.name.slice(0, 1)}
                  </div>
                  <h2>{currentUser.name}</h2>
                  <p>{currentUser.email}</p>
                  <span className="blood-badge">
                    {currentUser.bloodGroup || "রক্তের গ্রুপ যোগ করুন"}
                  </span>
                  <div className="profile-location">
                    <Icon name="pin" size={16} />{" "}
                    {[
                      currentUser.upazila,
                      currentUser.district,
                      currentUser.division,
                    ]
                      .filter(Boolean)
                      .join(", ") || "এলাকা যোগ করুন"}
                  </div>
                  <button
                    type="button"
                    className="button button-outline dashboard-logout"
                    onClick={() => {
                      setCurrentUser(null);
                      navigate("home");
                      showToast("আপনি লগআউট করেছেন।");
                    }}
                  >
                    <Icon name="logout" size={17} /> লগআউট
                  </button>
                </aside>
  );
}
