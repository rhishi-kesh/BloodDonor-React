import { EmptyState } from '../common/EmptyState.jsx';
import { DonorCard } from '../donors/DonorCard.jsx';
import { Icon } from '../common/Icon.jsx';

export function FeaturedDonorsSection({ donors, navigate, handleContact, openReport, becomeDonor }) {
  return (
<section className="section donors-preview-section">
            <div className="container">
              <div className="section-heading-row">
                <div className="section-heading">
                  <span className="section-kicker">স্বেচ্ছায় রক্তদাতা</span>
                  <h2>
                    আপনার পাশে <span>আছেন যারা</span>
                  </h2>
                  <p>শুধু আগ্রহী দাতারাই এখানে দেখানো হয়।</p>
                </div>
                <button
                  className="text-link"
                  type="button"
                  onClick={() => navigate("donors")}
                >
                  সব দাতা দেখুন <Icon name="arrow" size={17} />
                </button>
              </div>
              {donors.length ? (
                <div className="donor-cards">
                  {donors.slice(0, 3).map((donor) => (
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
                  icon="users"
                  title="এখনো কোনো দাতা নিবন্ধন করেননি"
                  text="আপনিই হতে পারেন এই এলাকার প্রথম স্বেচ্ছায় রক্তদাতা।"
                  action="রক্তদাতা হিসেবে যোগ দিন"
                  onAction={becomeDonor}
                />
              )}
            </div>
          </section>
  );
}
