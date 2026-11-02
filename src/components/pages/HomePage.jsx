import { HeroSection } from '../home/HeroSection.jsx';
import { StatisticsSection } from '../home/StatisticsSection.jsx';
import { BloodGroupsSection } from '../home/BloodGroupsSection.jsx';
import { FeaturedDonorsSection } from '../home/FeaturedDonorsSection.jsx';
import { RecentRequestsSection } from '../home/RecentRequestsSection.jsx';
import { AreaRequestsSection } from '../home/AreaRequestsSection.jsx';
import { HowItWorksSection } from '../home/HowItWorksSection.jsx';
import { BecomeDonorSection } from '../home/BecomeDonorSection.jsx';
import { FAQSection } from '../home/FAQSection.jsx';

export function HomePage(props) {
  const {
    page,
    navigate,
    setModal,
    setFilters,
    filters,
    stats,
    donors,
    activeRequests,
    currentUser,
    guestUpazila,
    setGuestUpazila,
    areaUpazila,
    myAreaRequests,
    setRequestFilters,
    faqOpen,
    setFaqOpen,
    handleContact,
    openReport,
    becomeDonor,
  } = props;
  return (
    <>
      {page === "home" && (
        <>
          <HeroSection navigate={navigate} setModal={setModal} filters={filters} setFilters={setFilters} becomeDonor={becomeDonor} />

          <StatisticsSection stats={stats} />

          <BloodGroupsSection navigate={navigate} setFilters={setFilters} />

          <FeaturedDonorsSection donors={donors} navigate={navigate} handleContact={handleContact} openReport={openReport} becomeDonor={becomeDonor} />

          <RecentRequestsSection activeRequests={activeRequests} navigate={navigate} setModal={setModal} openReport={openReport} />

          <AreaRequestsSection currentUser={currentUser} guestUpazila={guestUpazila} setGuestUpazila={setGuestUpazila} areaUpazila={areaUpazila} myAreaRequests={myAreaRequests} setRequestFilters={setRequestFilters} navigate={navigate} setModal={setModal} openReport={openReport} />

          <HowItWorksSection  />

          <BecomeDonorSection becomeDonor={becomeDonor} />

          <FAQSection navigate={navigate} faqOpen={faqOpen} setFaqOpen={setFaqOpen} />
        </>
      )}
    </>
  );
}
