import { EmptyState } from '../common/EmptyState.jsx'
import { PageHeading } from '../common/PageHeading.jsx'
import { DashboardProfileCard } from '../dashboard/DashboardProfileCard.jsx'
import { DashboardStats } from '../dashboard/DashboardStats.jsx'
import { DonorAvailabilityPanel } from '../dashboard/DonorAvailabilityPanel.jsx'
import { MyRequestsPanel } from '../dashboard/MyRequestsPanel.jsx'
import { ProfileManagementPanel } from '../dashboard/ProfileManagementPanel.jsx'

export function DashboardPage({
  page,
  currentUser,
  setCurrentUser,
  navigate,
  myRequests,
  profileEdit,
  setProfileEdit,
  updateUser,
  showToast,
  updateRequestStatus,
  setModal,
}) {
  if (page !== 'dashboard') return null

  if (!currentUser) {
    return (
      <section className="page-section">
        <div className="container">
          <EmptyState
            icon="user"
            title="ড্যাশবোর্ড দেখতে লগইন করুন"
            text="অ্যাকাউন্টে প্রবেশ করুন অথবা নতুন অ্যাকাউন্ট তৈরি করুন।"
            action="লগইন করুন"
            onAction={() => setModal('login')}
          />
          <button
            className="button button-outline dashboard-register-link"
            type="button"
            onClick={() => setModal('register')}
          >
            নিবন্ধন করুন
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="page-section dashboard-page">
      <div className="container">
        <PageHeading
          kicker="আমার ড্যাশবোর্ড"
          title={
            <>
              স্বাগতম, <span>{currentUser.name.split(' ')[0]}</span>
            </>
          }
          text="আপনার প্রোফাইল, রক্তদানের আগ্রহ এবং আবেদনগুলো এক জায়গায় পরিচালনা করুন।"
        />
        <div className="dashboard-grid">
          <DashboardProfileCard
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            navigate={navigate}
            showToast={showToast}
          />
          <div className="dashboard-main">
            <DashboardStats requests={myRequests} />
            <DonorAvailabilityPanel
              currentUser={currentUser}
              updateUser={updateUser}
              showToast={showToast}
            />
            <ProfileManagementPanel
              currentUser={currentUser}
              profileEdit={profileEdit}
              setProfileEdit={setProfileEdit}
              updateUser={updateUser}
              showToast={showToast}
            />
            <MyRequestsPanel
              myRequests={myRequests}
              setModal={setModal}
              updateRequestStatus={updateRequestStatus}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
