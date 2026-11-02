import { Icon } from '../common/Icon.jsx';
import { FAQS } from '../constants.js';

export function FAQSection({ navigate, faqOpen, setFaqOpen }) {
  return (
<section className="section faq-section">
            <div className="container faq-layout">
              <div className="section-heading">
                <span className="section-kicker">সাধারণ জিজ্ঞাসা</span>
                <h2>
                  আপনার মনে <span>যা আছে</span>
                </h2>
                <p>
                  রক্তদান ও এই প্ল্যাটফর্ম সম্পর্কে কিছু সাধারণ প্রশ্নের উত্তর।
                </p>
                <button
                  className="text-link"
                  type="button"
                  onClick={() => navigate("about")}
                >
                  আরও জানুন <Icon name="arrow" size={17} />
                </button>
              </div>
              <div className="faq-list">
                {FAQS.map((faq, index) => (
                  <div
                    className={`faq-item ${faqOpen === index ? "faq-open" : ""}`}
                    key={faq.question}
                  >
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={faqOpen === index}
                      onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-toggle">
                        {faqOpen === index ? "−" : "+"}
                      </span>
                    </button>
                    {faqOpen === index && (
                      <p className="faq-answer">{faq.answer}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
  );
}
