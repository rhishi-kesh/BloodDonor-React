import logo from '../../assets/logo.png';
import { Icon } from '../common/Icon.jsx';

export function Navigation({ page, menuOpen, setMenuOpen, navigate, currentUser, setModal, navItems }) {
  return (
<header className="site-header">
        <div className="header-inner">
          <button
            className="brand"
            type="button"
            onClick={() => navigate("home")}
            aria-label="হোম পেজ"
          >
            <img className="brand-logo" src={logo} alt="রক্ত দিন জীবন বাঁচান" />
          </button>
          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={23} />
          </button>
          <nav
            className={`main-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="প্রধান নেভিগেশন"
          >
            {navItems.map(([target, label]) => (
              <button
                type="button"
                key={target}
                className={page === target ? "nav-link active" : "nav-link"}
                onClick={() => navigate(target)}
              >
                {label}
              </button>
            ))}
            {currentUser && (
              <button
                type="button"
                className={`nav-link ${page === "dashboard" ? "active" : ""}`}
                onClick={() => navigate("dashboard")}
              >
                আমার ড্যাশবোর্ড
              </button>
            )}
            <button
              type="button"
              className="mobile-request-link"
              onClick={() => setModal("request")}
            >
              <Icon name="plus" size={17} /> রক্তের আবেদন করুন
            </button>
          </nav>
          <div className="header-actions">
            {currentUser ? (
              <button
                type="button"
                className="profile-chip"
                onClick={() => navigate("dashboard")}
              >
                <span className="avatar">{currentUser.name.slice(0, 1)}</span>
                <span className="profile-chip-name">
                  {currentUser.name.split(" ")[0]}
                </span>
                <Icon name="arrow" size={16} />
              </button>
            ) : (
              <>
                <button
                  className="login-button"
                  type="button"
                  onClick={() => setModal("login")}
                >
                  লগইন
                </button>
                <button
                  className="button button-primary header-register"
                  type="button"
                  onClick={() => setModal("register")}
                >
                  নিবন্ধন করুন
                </button>
              </>
            )}
          </div>
        </div>
      </header>
  );
}
