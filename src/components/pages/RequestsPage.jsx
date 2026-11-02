import { DIVISIONS, GROUPS } from '../constants.js';
import { EmptyState } from '../common/EmptyState.jsx';
import { Icon } from '../common/Icon.jsx';
import { PageHeading } from '../common/PageHeading.jsx';
import { RequestCard } from '../requests/RequestCard.jsx';

export function RequestsPage(props) {
  const {
    page,
    requestFilters,
    setRequestFilters,
    setModal,
    filteredRequests,
    openReport,
  } = props;
  return (
    <>
      {page === "requests" && (
        <section className="page-section">
          <div className="container">
            <div className="page-heading-row">
              <PageHeading
                kicker="রক্তের আবেদন"
                title={
                  <>
                    প্রয়োজনে <span>পাশে দাঁড়ান</span>
                  </>
                }
                text="সক্রিয় রক্তের আবেদন দেখুন অথবা আপনার প্রয়োজনের কথা জানান।"
              />
              <button
                className="button button-primary"
                type="button"
                onClick={() => setModal("request")}
              >
                <Icon name="plus" size={18} /> নতুন আবেদন
              </button>
            </div>
            <div className="filter-panel request-filter">
              <label className="select-field">
                <span>রক্তের গ্রুপ</span>
                <select
                  value={requestFilters.bloodGroup}
                  onChange={(event) =>
                    setRequestFilters({
                      ...requestFilters,
                      bloodGroup: event.target.value,
                    })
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
                  value={requestFilters.division}
                  onChange={(event) =>
                    setRequestFilters({
                      ...requestFilters,
                      division: event.target.value,
                    })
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
                  value={requestFilters.district}
                  placeholder="জেলা লিখুন"
                  onChange={(event) =>
                    setRequestFilters({
                      ...requestFilters,
                      district: event.target.value,
                    })
                  }
                />
              </label>
              <label className="select-field">
                <span>উপজেলা</span>
                <input
                  value={requestFilters.upazila}
                  placeholder="উপজেলা লিখুন"
                  onChange={(event) =>
                    setRequestFilters({
                      ...requestFilters,
                      upazila: event.target.value,
                    })
                  }
                />
              </label>
            </div>
            <div className="results-heading">
              <strong>
                {filteredRequests.length.toLocaleString("bn-BD")}টি সক্রিয়
                আবেদন
              </strong>
              <span>রক্তের প্রয়োজনে সাহায্যের হাত বাড়িয়ে দিন</span>
            </div>
            {filteredRequests.length ? (
              <div className="request-cards">
                {filteredRequests.map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    onDetails={() => setModal(`request:${request.id}`)}
                    onReport={(request) => openReport("blood_request", request)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon="heart"
                title="এখনো কোনো সক্রিয় আবেদন নেই"
                text="আপনার ফিল্টার পরিবর্তন করুন অথবা প্রয়োজন হলে একটি নতুন আবেদন জমা দিন।"
                action="রক্তের আবেদন করুন"
                onAction={() => setModal("request")}
              />
            )}
          </div>
        </section>
      )}
    </>
  );
}
