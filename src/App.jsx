import "./App.css";
import { DashboardPage } from './components/pages/DashboardPage.jsx';
import { DonorsPage } from './components/pages/DonorsPage.jsx';
import { HomePage } from './components/pages/HomePage.jsx';
import { RequestsPage } from './components/pages/RequestsPage.jsx';
import { AboutPage } from "./components/pages/AboutPage.jsx";
import { Navigation } from "./components/layout/Navigation.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { AppDialogs } from "./components/dialogs/AppDialogs.jsx";
import { Toast } from "./components/common/Toast.jsx";
import { useBloodDonorApp } from "./hooks/useBloodDonorApp.js";

function App() {
  const { page, menuOpen, setMenuOpen, modal, setModal, closeModal, toast, storageWarning, showToast, navigate, submitLogin, submitRegistration, submitRequest, pageProps, navItems, requests } = useBloodDonorApp();

  return (
    <div className="app-shell">
      {storageWarning && <div className="storage-warning" role="status">{storageWarning} পেজ বন্ধ করলে ডেমোর তথ্য হারিয়ে যেতে পারে।</div>}
      <Navigation page={page} menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} currentUser={pageProps.currentUser} setModal={setModal} navItems={navItems} />
      <main>
        <HomePage {...pageProps} />
        <DonorsPage {...pageProps} />
        <RequestsPage {...pageProps} />
        <DashboardPage {...pageProps} />
        <AboutPage {...pageProps} />
      </main>
      <Footer navigate={navigate} setModal={setModal} navItems={navItems} becomeDonor={pageProps.becomeDonor} />
      <AppDialogs modal={modal} setModal={setModal} closeModal={closeModal} submitLogin={submitLogin} submitRegistration={submitRegistration} submitRequest={submitRequest} submitReport={pageProps.submitReport} reportTarget={pageProps.reportTarget} openReport={pageProps.openReport} showToast={showToast} requests={requests} currentUser={pageProps.currentUser} />
      {toast && <Toast message={toast} />}
    </div>
  );
}

export default App;
