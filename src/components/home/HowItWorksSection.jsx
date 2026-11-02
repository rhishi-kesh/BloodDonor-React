import { Icon } from '../common/Icon.jsx';

export function HowItWorksSection() {
  return (
<section className="section how-section">
            <div className="container">
              <div className="section-heading centered">
                <span className="section-kicker">সহজ তিনটি ধাপ</span>
                <h2>
                  রক্তদানে <span>পাশে থাকুন</span>
                </h2>
                <p>সহজেই পৌঁছে যান প্রয়োজনের সময়ে, পাশে দাঁড়ান জীবনের।</p>
              </div>
              <div className="steps-grid">
                {[
                  [
                    "01",
                    "রক্তের আবেদন করুন",
                    "প্রয়োজনীয় তথ্য দিয়ে কয়েক মিনিটেই রক্তের আবেদন জমা দিন।",
                    "hospital",
                  ],
                  [
                    "02",
                    "আপনার এলাকার দাতা খুঁজুন",
                    "রক্তের গ্রুপ ও এলাকা অনুযায়ী স্বেচ্ছায় রক্তদাতা খুঁজে নিন।",
                    "search",
                  ],
                  [
                    "03",
                    "যোগাযোগ করুন, জীবন বাঁচান",
                    "হাসপাতালের নির্দেশনা মেনে দাতার সঙ্গে যোগাযোগ করুন।",
                    "heart",
                  ],
                ].map(([number, title, text, icon]) => (
                  <div className="step-card" key={number}>
                    <span className="step-number">{number}</span>
                    <span className="step-icon">
                      <Icon name={icon} size={23} />
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
  );
}
