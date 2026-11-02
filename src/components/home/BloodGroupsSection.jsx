import { Icon } from '../common/Icon.jsx';
import { EMPTY_FILTERS, GROUPS } from '../constants.js';

export function BloodGroupsSection({ navigate, setFilters }) {
  return (
<section className="section blood-groups-section">
            <div className="container">
              <div className="section-heading centered">
                <span className="section-kicker">রক্তের গ্রুপ</span>
                <h2>
                  আপনার গ্রুপের <span>দাতা খুঁজুন</span>
                </h2>
                <p>একটি ক্লিকেই আপনার রক্তের গ্রুপের দাতাদের খুঁজে নিন।</p>
              </div>
              <div className="blood-group-grid">
                {GROUPS.map((group) => (
                  <button
                    type="button"
                    key={group}
                    className="blood-group-card"
                    onClick={() => {
                      setFilters({ ...EMPTY_FILTERS, bloodGroup: group });
                      navigate("donors");
                    }}
                  >
                    <span className="blood-group-drop">
                      <Icon name="drop" size={22} />
                    </span>
                    <strong>{group}</strong>
                    <Icon name="arrow" size={16} className="group-arrow" />
                  </button>
                ))}
              </div>
            </div>
          </section>
  );
}
