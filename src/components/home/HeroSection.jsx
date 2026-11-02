import heroVideo from '../../assets/video.mp4';
import { Icon } from '../common/Icon.jsx';
import { DonorSearch } from './DonorSearch.jsx';

export function HeroSection({ navigate, setModal, filters, setFilters, becomeDonor }) {
  return (
<section className="hero-section">
            <div className="hero-shape hero-shape-one" />
            <div className="hero-shape hero-shape-two" />
            <div className="container hero-grid">
              <div className="hero-content">
                <div className="eyebrow">
                  <span className="eyebrow-dot" /> মানবতার পাশে, সবসময়
                </div>
                <h1>
                  রক্ত দিন,
                  <br />
                  <span>জীবন বাঁচান</span>
                </h1>
                <p className="hero-description">
                  আপনার এক ব্যাগ রক্তই পারে একটি মুমূর্ষু মানুষের মুখে হাসি
                  ফোটাতে। আসুন, স্বেচ্ছায় রক্তদানে এগিয়ে আসি।
                </p>
                <div className="hero-actions">
                  <button
                    className="button button-primary button-large"
                    type="button"
                    onClick={() => navigate("donors")}
                  >
                    রক্তদাতা খুঁজুন <Icon name="arrow" size={19} />
                  </button>
                  <button
                    className="button button-outline button-large"
                    type="button"
                    onClick={() => setModal("request")}
                  >
                    <Icon name="plus" size={18} /> রক্তের জন্য আবেদন
                  </button>
                </div>
                <button
                  className="hero-secondary-link"
                  type="button"
                  onClick={becomeDonor}
                >
                  রক্তদাতা হতে চাই <Icon name="arrow" size={16} />
                </button>
                <div className="hero-trust">
                  <span className="trust-avatars">
                    <i>র</i>
                    <i>জ</i>
                    <i>আ</i>
                  </span>
                  <span>একটি ছোট উদ্যোগ, একটি বড় পরিবর্তন</span>
                </div>
              </div>
              <div className="hero-visual">
                <div className="hero-image-frame">
                  <div className="hero-image-glow" />
                  <div
                    className="hero-illustration"
                    aria-label="রক্তদানের অ্যানিমেশন"
                  >
                    <video
                      className="hero-video"
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                    >
                      <source src={heroVideo} type="video/mp4" />
                    </video>
                    <div className="hero-video-overlay" />
                    <div className="hero-illustration-art">
                      <div className="illustration-sun" />
                      <div className="illustration-heart">
                        <Icon name="heart" size={68} />
                      </div>
                      <div className="illustration-drop">
                        <Icon name="drop" size={58} />
                      </div>
                      <div className="illustration-bandage">
                        <span />
                        <span />
                      </div>
                      <div className="illustration-person person-one">
                        <span className="person-head" />
                        <span className="person-body" />
                      </div>
                      <div className="illustration-person person-two">
                        <span className="person-head" />
                        <span className="person-body" />
                      </div>
                      <span className="illustration-spark spark-one">✦</span>
                      <span className="illustration-spark spark-two">✦</span>
                    </div>
                  </div>
                  <div className="hero-note-card">
                    <span className="note-icon">
                      <Icon name="heart" size={19} />
                    </span>
                    <span>
                      <strong>একটি দান</strong>
                      <small>বাঁচাতে পারে একাধিক প্রাণ</small>
                    </span>
                  </div>
                  <div className="hero-float-badge">
                    <Icon name="shield" size={18} /> নিরাপদ ও স্বেচ্ছায়
                  </div>
                </div>
                <div className="hero-visual-caption">
                  <span className="caption-line" />{" "}
                  <span>মানবতার বন্ধনে আমরা এক</span>
                </div>
              </div>
            </div>
            <div className="container hero-search-wrap">
              <DonorSearch filters={filters} setFilters={setFilters} navigate={navigate} />
            </div>
          </section>
  );
}
