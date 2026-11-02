import { Icon } from '../common/Icon.jsx';

export function StatisticsSection({ stats }) {
  return (
<section className="stats-section">
            <div className="container stats-inner">
              <div className="stats-heading">
                <span className="section-kicker">আমাদের অঙ্গীকার</span>
                <h2>
                  একসাথে গড়ি <span>জীবনের সেতু</span>
                </h2>
                <p>এই ডেমোতে পরিসংখ্যান আপনার তৈরি করা তথ্য থেকে গণনা হয়।</p>
              </div>
              <div className="stat-cards">
                {stats.map((stat) => (
                  <div className="stat-card" key={stat.label}>
                    <span className={`stat-icon ${stat.color}`}>
                      <Icon name={stat.icon} size={21} />
                    </span>
                    <strong>{stat.value.toLocaleString("bn-BD")}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
  );
}
