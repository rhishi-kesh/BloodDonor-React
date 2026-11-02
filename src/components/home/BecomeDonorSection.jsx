import { Icon } from '../common/Icon.jsx';

export function BecomeDonorSection({ becomeDonor }) {
  return (
<section className="section become-donor-section">
            <div className="container">
              <div className="become-donor-banner">
                <div className="donor-banner-mark">
                  <Icon name="drop" size={40} />
                </div>
                <div className="donor-banner-copy">
                  <span>একটি সিদ্ধান্ত, একটি নতুন সকাল</span>
                  <h2>
                    আপনার রক্তে বাঁচতে পারে <strong>একটি প্রাণ</strong>
                  </h2>
                  <p>
                    আজই স্বেচ্ছায় রক্তদাতা হিসেবে যুক্ত হোন। আপনার প্রতিশ্রুতিই
                    কারও পরিবারের আশার আলো।
                  </p>
                </div>
                <button
                  type="button"
                  className="button button-white"
                  onClick={becomeDonor}
                >
                  রক্তদাতা হিসেবে নিবন্ধন করুন <Icon name="arrow" size={17} />
                </button>
              </div>
            </div>
          </section>
  );
}
