import { Icon } from '../common/Icon.jsx';
import { Modal } from '../common/Modal.jsx';
import { RequestDetails } from '../requests/RequestDetails.jsx';
import { LoginForm } from '../auth/LoginForm.jsx';
import { RegistrationForm } from '../auth/RegistrationForm.jsx';
import { BloodRequestForm } from '../requests/BloodRequestForm.jsx';
import { ReportForm } from '../reports/ReportForm.jsx';

export function AppDialogs({ modal, setModal, closeModal, submitLogin, submitRegistration, submitRequest, submitReport, reportTarget, openReport, showToast, requests, currentUser }) {
  if (!modal) return null;
  return (
<Modal
          title={
            modal === "login"
              ? "আপনার অ্যাকাউন্টে প্রবেশ করুন"
              : modal === "register"
                ? "রক্তদাতা হিসেবে যুক্ত হোন"
                : modal === "request"
                  ? currentUser
                    ? "রক্তের আবেদন জমা দিন"
                    : "রক্তের আবেদন করতে লগইন করুন"
                  : modal === "report"
                    ? "রিপোর্ট জমা দিন"
                  : "আবেদনের বিস্তারিত"
          }
          onClose={closeModal}
        >
          <div className="demo-notice">
            <Icon name="shield" size={17} />
            <span>
              ফ্রন্টএন্ড ডেমো: ব্যাকএন্ড যুক্ত না হওয়া পর্যন্ত কোনো তথ্য
              সার্ভারে পাঠানো হবে না।
            </span>
          </div>
          {modal === "login" && (
            <LoginForm onSubmit={submitLogin} setModal={setModal} showToast={showToast} />
          )}
          {modal === "register" && (
            <RegistrationForm onSubmit={submitRegistration} setModal={setModal} />
          )}
          {modal === "request" && (
            currentUser
              ? <BloodRequestForm onSubmit={submitRequest} />
              : <LoginForm onSubmit={submitLogin} setModal={setModal} showToast={showToast} />
          )}
          {modal === "report" && (
            <ReportForm target={reportTarget} onSubmit={submitReport} />
          )}
          {modal.startsWith("request:") && (
            <RequestDetails
              request={requests.find(
                (request) => request.id === modal.slice("request:".length),
              )}
              onReport={(request) => openReport("blood_request", request)}
            />
          )}
        </Modal>
  );
}
