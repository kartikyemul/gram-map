import SummaryCard from "../components/SummaryCard";
import VillageOverview from "../components/VillageOverview";
import RecentActivity from "../components/RecentActivity";
import { summaryCards, recentActivity } from "../data/sampleData";

function DashboardPage({ villages, plots, requests }) {
  const pending = requests.filter((item) => item.status === "Pending").length;
  const cards = summaryCards.map((card) =>
    card.label === "Pending Requests" ? { ...card, value: pending } : card
  );

  return (
    <>
      <section className="summary-grid">
        {cards.map((card) => (
          <SummaryCard key={card.id} label={card.label} value={card.value} note={card.note} />
        ))}
      </section>
      <VillageOverview villages={villages} plots={plots} />
      <RecentActivity items={recentActivity} />
    </>
  );
}

export default DashboardPage;
