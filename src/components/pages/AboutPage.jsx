import { Icon } from '../common/Icon.jsx';
import { PageHeading } from '../common/PageHeading.jsx';

export function AboutPage(props) {
  const { page } = props;
  return (
    <>
      {page === "about" && (
        <section className="page-section about-page">
          <div className="container">
            <PageHeading
              kicker="আমাদের সম্পর্কে"
              title={
                <>
                  রক্তের বন্ধনে <span>মানবতার পাশে</span>
                </>
              }
              text="রক্ত দিন জীবন বাঁচান—একটি বাংলা-প্রথম উদ্যোগ, যার লক্ষ্য প্রয়োজনে মানুষকে স্বেচ্ছায় রক্তদাতার সঙ্গে যুক্ত করা।"
            />
            <div className="about-card">
              <span className="about-heart">
                <Icon name="heart" size={30} />
              </span>
              <h2>সহজে খুঁজুন, সচেতনভাবে সাহায্য করুন</h2>
              <p>
                এই ওয়েবসাইটের ডেমো সংস্করণে দাতা ও আবেদনের তথ্য শুধু আপনার
                ব্রাউজারেই থাকে। কোনো তথ্য সার্ভারে পাঠানো হয় না। বাস্তব সেবা
                চালুর আগে নিরাপদ ব্যাকএন্ড, যাচাইকৃত তথ্য এবং চিকিৎসা-পরামর্শ
                সংযুক্ত করা প্রয়োজন।
              </p>
              <div className="about-values">
                <div>
                  <Icon name="shield" size={20} />
                  <strong>গোপনীয়তা</strong>
                  <span>ফোন নম্বর ডিফল্টভাবে ব্যক্তিগত</span>
                </div>
                <div>
                  <Icon name="users" size={20} />
                  <strong>স্বেচ্ছাসেবা</strong>
                  <span>নিজের ইচ্ছায় দাতা হিসেবে যুক্ত হোন</span>
                </div>
                <div>
                  <Icon name="heart" size={20} />
                  <strong>মানবতা</strong>
                  <span>প্রয়োজনে মানুষের পাশে দাঁড়ান</span>
                </div>
              </div>
            </div>
            <div className="medical-disclaimer">
              <Icon name="shield" size={19} />
              <p>
                <strong>গুরুত্বপূর্ণ:</strong> রক্তদানের আগ্রহ ও চিকিৎসাগত
                যোগ্যতা এক বিষয় নয়। দাতা ও গ্রহীতার নিরাপত্তার জন্য সব সময়
                চিকিৎসক এবং হাসপাতালের নির্দেশনা অনুসরণ করুন।
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
