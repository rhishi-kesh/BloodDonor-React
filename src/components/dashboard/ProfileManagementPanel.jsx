import { DIVISIONS, GROUPS } from '../constants.js';
import { Icon } from '../common/Icon.jsx';

export function ProfileManagementPanel({ currentUser, profileEdit, setProfileEdit, updateUser, showToast }) {
  return (
<div className="dashboard-panel profile-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>আমার প্রোফাইল</h3>
                        <p>আপনার তথ্য হালনাগাদ রাখুন</p>
                      </div>
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => setProfileEdit(!profileEdit)}
                      >
                        {profileEdit ? "বাতিল" : "সম্পাদনা"}{" "}
                        <Icon name="arrow" size={15} />
                      </button>
                    </div>
                    {profileEdit ? (
                      <form
                        className="profile-edit-form"
                        onSubmit={(event) => {
                          event.preventDefault();
                          const data = new FormData(event.currentTarget);
                          updateUser({
                            name: String(data.get("name")).trim(),
                            mobile: String(data.get("mobile")).trim(),
                            division: String(data.get("division")),
                            district: String(data.get("district")).trim(),
                            upazila: String(data.get("upazila")).trim(),
                            bloodGroup: String(data.get("bloodGroup")),
                            lastDonation: String(data.get("lastDonation")),
                          });
                          setProfileEdit(false);
                          showToast("আপনার প্রোফাইল হালনাগাদ হয়েছে।");
                        }}
                      >
                        <label>
                          পূর্ণ নাম
                          <input
                            name="name"
                            defaultValue={currentUser.name}
                            required
                          />
                        </label>
                        <label>
                          মোবাইল নম্বর
                          <input
                            name="mobile"
                            defaultValue={currentUser.mobile}
                            required
                          />
                        </label>
                        <label>
                          রক্তের গ্রুপ
                          <select
                            name="bloodGroup"
                            defaultValue={currentUser.bloodGroup}
                          >
                            {GROUPS.map((group) => (
                              <option key={group}>{group}</option>
                            ))}
                          </select>
                        </label>
                        <label>
                          বিভাগ
                          <select
                            name="division"
                            defaultValue={currentUser.division}
                          >
                            {DIVISIONS.map((division) => (
                              <option key={division}>{division}</option>
                            ))}
                          </select>
                        </label>
                        <label>
                          জেলা
                          <input
                            name="district"
                            defaultValue={currentUser.district}
                            required
                          />
                        </label>
                        <label>
                          উপজেলা
                          <input
                            name="upazila"
                            defaultValue={currentUser.upazila}
                            required
                          />
                        </label>
                        <label>
                          সর্বশেষ রক্তদানের তারিখ
                          <input
                            name="lastDonation"
                            type="date"
                            defaultValue={currentUser.lastDonation}
                          />
                        </label>
                        <button className="button button-primary" type="submit">
                          পরিবর্তন সংরক্ষণ
                        </button>
                      </form>
                    ) : (
                      <div className="profile-details">
                        <div>
                          <span>মোবাইল</span>
                          <strong>
                            {currentUser.isNumberPrivate
                              ? "ব্যক্তিগত"
                              : currentUser.mobile || "যোগ করা হয়নি"}
                          </strong>
                        </div>
                        <div>
                          <span>সর্বশেষ রক্তদান</span>
                          <strong>
                            {currentUser.lastDonation
                              ? new Date(
                                  currentUser.lastDonation,
                                ).toLocaleDateString("bn-BD")
                              : "তথ্য দেওয়া হয়নি"}
                          </strong>
                        </div>
                        <div className="privacy-setting">
                          <span>
                            <Icon name="shield" size={16} /> দাতা খোঁজায় আমার
                            ফোন নম্বর দেখান
                          </span>
                          <label className="switch switch-small">
                            <input
                              type="checkbox"
                              checked={currentUser.isNumberPrivate === false}
                              onChange={(event) =>
                                updateUser({
                                  isNumberPrivate: !event.target.checked,
                                })
                              }
                            />
                            <span className="switch-track" />
                            <span className="sr-only">
                              দাতা খোঁজায় আমার ফোন নম্বর দেখান
                            </span>
                          </label>
                        </div>
                      </div>
                    )}
                  </div>
  );
}
