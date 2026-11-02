import { Icon } from '../common/Icon.jsx';
import { RequestCard } from '../requests/RequestCard.jsx';
import { EMPTY_FILTERS } from '../constants.js';

export function AreaRequestsSection({ currentUser, guestUpazila, setGuestUpazila, areaUpazila, myAreaRequests, setRequestFilters, navigate, setModal, openReport }) {
  return (
<section className="section area-section">
            <div className="container area-banner">
              <div className="area-copy">
                <span className="section-kicker">আপনার আশেপাশে</span>
                <h2>
                  আপনার উপজেলায় <span>রক্তের প্রয়োজন</span>
                </h2>
                <p>
                  {currentUser
                    ? "আপনার এলাকার সক্রিয় আবেদনগুলো দেখুন এবং পাশে দাঁড়ান।"
                    : "আপনার এলাকার রক্তের আবেদনগুলো দেখতে উপজেলা লিখুন।"}
                </p>
                {!currentUser && (
                  <label className="area-location-field">
                    <span className="sr-only">আপনার উপজেলা</span>
                    <Icon name="pin" size={17} />
                    <input
                      value={guestUpazila}
                      onChange={(event) => setGuestUpazila(event.target.value)}
                      placeholder="আপনার উপজেলা লিখুন"
                    />
                  </label>
                )}
                <div className="area-pills">
                  <span>
                    <Icon name="pin" size={16} />{" "}
                    {areaUpazila || "আপনার উপজেলা"}
                  </span>
                  <span>
                    <Icon name="heart" size={16} />{" "}
                    {myAreaRequests.length.toLocaleString("bn-BD")}টি সক্রিয়
                    আবেদন
                  </span>
                </div>
                <button
                  className="button button-white"
                  type="button"
                  onClick={() => {
                    setRequestFilters({
                      ...EMPTY_FILTERS,
                      upazila: areaUpazila,
                    });
                    navigate("requests");
                  }}
                >
                  এলাকার আবেদন দেখুন <Icon name="arrow" size={17} />
                </button>
              </div>
              <div className="area-art">
                <div className="area-ring ring-one" />
                <div className="area-ring ring-two" />
                <span className="area-pin">
                  <Icon name="pin" size={34} />
                </span>
                <span className="area-art-drop">
                  <Icon name="drop" size={40} />
                </span>
                <span className="area-art-heart">
                  <Icon name="heart" size={30} />
                </span>
              </div>
            </div>
            {areaUpazila && (
              <div className="container area-results">
                {myAreaRequests.length ? (
                  <div className="request-cards">
                    {myAreaRequests.slice(0, 3).map((request) => (
                      <RequestCard
                        key={request.id}
                        request={request}
                        onDetails={() => setModal(`request:${request.id}`)}
                        onReport={(request) => openReport("blood_request", request)}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="area-no-results">
                    এই উপজেলায় এখনো কোনো সক্রিয় আবেদন নেই।
                  </p>
                )}
              </div>
            )}
          </section>
  );
}
