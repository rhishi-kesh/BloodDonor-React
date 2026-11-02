import { Icon } from '../common/Icon.jsx';

export function DonorAvailabilityPanel({ currentUser, updateUser, showToast }) {
  return (
<div className="dashboard-panel availability-panel">
                    <div className="panel-title">
                      <span className="panel-icon">
                        <Icon name="heart" size={20} />
                      </span>
                      <div>
                        <h3>রক্তদানের আগ্রহ</h3>
                        <p>
                          সক্রিয় করলে আপনাকে দাতা খোঁজার ফলাফলে দেখানো হবে।
                        </p>
                      </div>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={currentUser.available}
                        onChange={(event) => {
                          const enabled = event.target.checked;
                          if (
                            window.confirm(
                              enabled
                                ? "রক্তদানে আগ্রহী হিসেবে আপনার প্রোফাইল দেখানো হবে। চালু করবেন?"
                                : "আপনার প্রোফাইল দাতা খোঁজার ফলাফল থেকে সরানো হবে। বন্ধ করবেন?",
                            )
                          ) {
                            updateUser({ available: enabled });
                            showToast(
                              enabled
                                ? "আপনি এখন রক্তদানে আগ্রহী হিসেবে যুক্ত হয়েছেন।"
                                : "আপনার রক্তদানের আগ্রহ বন্ধ করা হয়েছে।",
                            );
                          }
                        }}
                      />
                      <span className="switch-track" />
                      <span className="switch-label">
                        {currentUser.available
                          ? "আমি রক্তদানে আগ্রহী"
                          : "আগ্রহী নই"}
                      </span>
                    </label>
                    <div className="eligibility-note">
                      <Icon name="shield" size={16} />
                      <span>
                        রক্তদানে আগ্রহ জানানো চিকিৎসাগত যোগ্যতার নিশ্চয়তা নয়।
                        রক্তদানের আগে চিকিৎসকের পরামর্শ নিন।
                      </span>
                    </div>
                  </div>
  );
}
