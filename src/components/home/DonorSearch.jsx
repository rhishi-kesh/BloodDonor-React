import { Icon } from '../common/Icon.jsx';
import { DIVISIONS, GROUPS } from '../constants.js';

export function DonorSearch({ filters, setFilters, navigate }) {
  return (
<form
                className="hero-search"
                onSubmit={(event) => {
                  event.preventDefault();
                  setFilters({
                    ...filters,
                    division: event.currentTarget.elements.division.value,
                    bloodGroup: event.currentTarget.elements.bloodGroup.value,
                    district: event.currentTarget.elements.district.value,
                  });
                  navigate("donors");
                }}
              >
                <div className="search-intro">
                  <span className="search-icon">
                    <Icon name="search" size={21} />
                  </span>
                  <span>
                    <strong>আপনার কাছের দাতা খুঁজুন</strong>
                    <small>এলাকা ও রক্তের গ্রুপ বেছে নিন</small>
                  </span>
                </div>
                <label className="select-field">
                  <span>বিভাগ</span>
                  <select name="division" defaultValue="">
                    <option value="">সব বিভাগ</option>
                    {DIVISIONS.map((division) => (
                      <option key={division}>{division}</option>
                    ))}
                  </select>
                </label>
                <label className="select-field">
                  <span>জেলা</span>
                  <input name="district" placeholder="জেলার নাম লিখুন" />
                </label>
                <label className="select-field blood-select">
                  <span>রক্তের গ্রুপ</span>
                  <select name="bloodGroup" defaultValue="">
                    <option value="">যেকোনো গ্রুপ</option>
                    {GROUPS.map((group) => (
                      <option key={group}>{group}</option>
                    ))}
                  </select>
                </label>
                <button
                  className="button button-primary search-submit"
                  type="submit"
                >
                  <Icon name="search" size={18} /> খুঁজুন
                </button>
              </form>
  );
}
