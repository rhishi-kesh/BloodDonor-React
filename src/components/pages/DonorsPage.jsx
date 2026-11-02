import { DIVISIONS, EMPTY_FILTERS, GROUPS } from '../constants.js';
import { DonorCard } from '../donors/DonorCard.jsx';
import { EmptyState } from '../common/EmptyState.jsx';
import { PageHeading } from '../common/PageHeading.jsx';

export function DonorsPage(props) {
  const {
    page,
    filters,
    setFilters,
    filteredDonors,
    donors,
    handleContact,
    openReport,
    becomeDonor,
  } = props;
  return (
    <>
      {page === "donors" && (
        <section className="page-section">
          <div className="container">
            <PageHeading
              kicker="দাতা খুঁজুন"
              title={
                <>
                  আপনার কাছের <span>রক্তদাতা</span>
                </>
              }
              text="রক্তের গ্রুপ ও এলাকা অনুযায়ী স্বেচ্ছায় রক্তদাতা খুঁজে নিন।"
            />
            <div className="filter-panel">
              <label className="select-field">
                <span>রক্তের গ্রুপ</span>
                <select
                  value={filters.bloodGroup}
                  onChange={(event) =>
                    setFilters({ ...filters, bloodGroup: event.target.value })
                  }
                >
                  <option value="">সব গ্রুপ</option>
                  {GROUPS.map((group) => (
                    <option key={group}>{group}</option>
                  ))}
                </select>
              </label>
              <label className="select-field">
                <span>বিভাগ</span>
                <select
                  value={filters.division}
                  onChange={(event) =>
                    setFilters({ ...filters, division: event.target.value })
                  }
                >
                  <option value="">সব বিভাগ</option>
                  {DIVISIONS.map((division) => (
                    <option key={division}>{division}</option>
                  ))}
                </select>
              </label>
              <label className="select-field">
                <span>জেলা</span>
                <input
                  value={filters.district}
                  placeholder="জেলা লিখুন"
                  onChange={(event) =>
                    setFilters({ ...filters, district: event.target.value })
                  }
                />
              </label>
              <label className="select-field">
                <span>উপজেলা</span>
                <input
                  value={filters.upazila}
                  placeholder="উপজেলা লিখুন"
                  onChange={(event) =>
                    setFilters({ ...filters, upazila: event.target.value })
                  }
                />
              </label>
              <button
                className="button button-outline filter-reset"
                type="button"
                onClick={() => setFilters(EMPTY_FILTERS)}
              >
                মুছে ফেলুন
              </button>
            </div>
            <div className="results-heading">
              <strong>
                {filteredDonors.length.toLocaleString("bn-BD")} জন দাতা
              </strong>
              <span>শুধু রক্তদানে আগ্রহী সক্রিয় দাতারা</span>
            </div>
            {filteredDonors.length ? (
              <div className="donor-cards">
                {filteredDonors.map((donor) => (
                  <DonorCard
                    key={donor.id}
                    donor={donor}
                    onContact={handleContact}
                    onReport={(donor) => openReport("donor", donor)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon="search"
                title="কোনো রক্তদাতা পাওয়া যায়নি"
                text={
                  donors.length
                    ? "অন্য রক্তের গ্রুপ বা এলাকার তথ্য দিয়ে আবার চেষ্টা করুন।"
                    : "এখনো কোনো স্বেচ্ছায় দাতা যোগ দেননি। রক্তদাতা হিসেবে নিবন্ধন করে প্রথমজন হোন।"
                }
                action={
                  donors.length
                    ? "ফিল্টার মুছে ফেলুন"
                    : "রক্তদাতা হিসেবে যোগ দিন"
                }
                onAction={() =>
                  donors.length
                    ? setFilters(EMPTY_FILTERS)
                  : becomeDonor()
                }
              />
            )}
          </div>
        </section>
      )}
    </>
  );
}
