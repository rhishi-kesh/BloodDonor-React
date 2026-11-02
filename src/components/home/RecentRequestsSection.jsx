import { EmptyState } from '../common/EmptyState.jsx';
import { RequestCard } from '../requests/RequestCard.jsx';
import { Icon } from '../common/Icon.jsx';

export function RecentRequestsSection({ activeRequests, navigate, setModal, openReport }) {
  return (
<section className="section requests-preview-section">
            <div className="container">
              <div className="section-heading-row">
                <div className="section-heading">
                  <span className="section-kicker">সাহায্যের আবেদন</span>
                  <h2>
                    সাম্প্রতিক <span>রক্তের আবেদন</span>
                  </h2>
                  <p>জরুরি প্রয়োজনে আপনার সহযোগিতার হাত বাড়িয়ে দিন।</p>
                </div>
                <button
                  className="text-link"
                  type="button"
                  onClick={() => navigate("requests")}
                >
                  সব আবেদন দেখুন <Icon name="arrow" size={17} />
                </button>
              </div>
              {activeRequests.length ? (
                <div className="request-cards">
                  {activeRequests.slice(0, 2).map((request) => (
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
                  title="এই মুহূর্তে কোনো আবেদন নেই"
                  text="কারও রক্তের প্রয়োজন হলে নতুন আবেদন জমা দিন।"
                  action="রক্তের আবেদন করুন"
                  onAction={() => setModal("request")}
                />
              )}
            </div>
          </section>
  );
}
