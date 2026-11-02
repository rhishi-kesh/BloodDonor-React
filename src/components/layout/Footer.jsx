import logo from "../../assets/logo.png";
import { Icon } from "../common/Icon.jsx";

export function Footer({ navigate, setModal, navItems, becomeDonor }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <button
              type="button"
              className="brand brand-footer"
              onClick={() => navigate("home")}
              aria-label="হোম পেজ"
            >
              <img
                className="brand-logo"
                src={logo}
                alt="রক্ত দিন জীবন বাঁচান"
              />
            </button>
            <p>
              আপনার এক ব্যাগ রক্তই পারে একটি জীবন বাঁচাতে। স্বেচ্ছায় রক্তদানের
              মাধ্যমে গড়ি মানবতার বন্ধন।
            </p>
            <div className="footer-socials">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="ফেসবুক"
              >
                f
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="ইউটিউব"
              >
                ▶
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="ইনস্টাগ্রাম"
              >
                ◎
              </a>
              <a
                href="mailto:info@blooddonation.org"
                target="_blank"
                rel="noreferrer"
                aria-label="ইমেইল"
              >
                <Icon name="mail" size={15} />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <h3>দ্রুত লিংক</h3>
            {navItems.map(([target, label]) => (
              <button
                type="button"
                key={target}
                onClick={() => navigate(target)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="footer-links">
            <h3>আপনার জন্য</h3>
            <button type="button" onClick={() => setModal("request")}>
              রক্তের আবেদন করুন
            </button>
            <button type="button" onClick={() => navigate("donors")}>
              রক্তদাতা খুঁজুন
            </button>
            <button type="button" onClick={becomeDonor}>
              রক্তদাতা হিসেবে যোগ দিন
            </button>
            <button type="button" onClick={() => navigate("dashboard")}>
              আমার ড্যাশবোর্ড
            </button>
          </div>
          <div className="footer-contact">
            <h3>একসাথে বাঁচাই প্রাণ</h3>
            <p>
              <Icon name="mail" size={18} /> আপনার সহযোগিতাই পারে একটি জীবন
              বাঁচাতে।
            </p>
            <button
              type="button"
              className="button button-primary"
              onClick={() => setModal("request")}
            >
              রক্তের আবেদন করুন <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear().toLocaleString("bn-BD")} রক্ত দিন জীবন
            বাঁচান। মানবতার পাশে, সবসময়।
          </span>
          <span className="demo-footer-note">
            ফ্রন্টএন্ড ডেমো · তথ্য এই ব্রাউজারেই সংরক্ষিত
          </span>
        </div>
      </div>
    </footer>
  );
}
