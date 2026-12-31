import SummaryCard from "../components/SummaryCard";
import VillageOverview from "../components/VillageOverview";
import RecentActivity from "../components/RecentActivity";
import { buildActivity } from "../utils/activity";

function DashboardPage({ villages, plots, requests }) {
  const pending = requests.filter((item) => item.status === "Pending").length;
  const registered = villages.reduce((total, village) => total + village.plots, 0);

  const cards = [
    { id: 1, label: "Villages", value: villages.length, note: "In the system" },
    { id: 2, label: "Land Plots", value: registered, note: "Registered across villages" },
    { id: 3, label: "Pending Requests", value: pending, note: "Awaiting review" },
  ];

  return (
    <>
      <section className="summary-grid">
        {cards.map((card) => (
          <SummaryCard key={card.id} label={card.label} value={card.value} note={card.note} />
        ))}
      </section>
      <VillageOverview villages={villages} plots={plots} />
      <RecentActivity items={buildActivity(requests)} />
    </>
  );
}

export default DashboardPage;
