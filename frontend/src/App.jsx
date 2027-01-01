import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ErrorBoundary from "./components/ErrorBoundary";
import DashboardPage from "./pages/DashboardPage";
import VillagesPage from "./pages/VillagesPage";
import PlotsPage from "./pages/PlotsPage";
import RequestsPage from "./pages/RequestsPage";
import ReportsPage from "./pages/ReportsPage";
import ProfilePage from "./pages/ProfilePage";
import PlaceholderPage from "./pages/PlaceholderPage";
import { getData, postData, patchData } from "./api";
import { useStoredState } from "./hooks/useStoredState";
import { profile as defaultProfile } from "./data/profile";
import {
  villages as sampleVillages,
  plots as samplePlots,
  requests as sampleRequests,
} from "./data/sampleData";
import { useRoute, getTitle } from "./navigation";

function App() {
  const route = useRoute();
  const [profile, setProfile] = useStoredState("grammap-profile", defaultProfile);
  const [villages, setVillages] = useState(sampleVillages);
  const [plots, setPlots] = useState(samplePlots);
  const [requests, setRequests] = useState(sampleRequests);
  const [status, setStatus] = useState("loading");

  function load() {
    setStatus("loading");
    Promise.all([getData("/villages"), getData("/plots"), getData("/requests")])
      .then(([villageData, plotData, requestData]) => {
        setVillages(villageData);
        setPlots(plotData);
        setRequests(requestData);
        setStatus("online");
      })
      .catch(() => setStatus("offline"));
  }

  useEffect(() => {
    load();
  }, []);

  async function addPlot(newPlot) {
    const created = await postData("/plots", newPlot);
    setPlots((current) => [created, ...current]);
  }

  async function updatePlotStatus(id, status) {
    const updated = await patchData("/plots/" + encodeURIComponent(id), { status });
    setPlots((current) => current.map((item) => (item.id === id ? updated : item)));
  }

  async function addRequest(newRequest) {
    const created = await postData("/requests", newRequest);
    setRequests((current) => [created, ...current]);
  }

  async function decideRequest(id, status) {
    const updated = await patchData("/requests/" + id, { status });
    setRequests((current) => current.map((item) => (item.id === id ? updated : item)));
    // approving a request can verify its plot, so reload the plots
    getData("/plots")
      .then(setPlots)
      .catch(() => {});
  }

  const pendingCount = requests.filter((item) => item.status === "Pending").length;

  function renderPage() {
    if (route === "dashboard") {
      return <DashboardPage villages={villages} plots={plots} requests={requests} />;
    }
    if (route === "villages") {
      return <VillagesPage villages={villages} plots={plots} />;
    }
    if (route === "plots") {
      return <PlotsPage villages={villages} plots={plots} onAddPlot={addPlot} onStatusChange={updatePlotStatus} />;
    }
    if (route === "requests") {
      return (
        <RequestsPage
          requests={requests}
          plots={plots}
          onAdd={addRequest}
          onDecide={decideRequest}
        />
      );
    }
    if (route === "reports") {
      return <ReportsPage villages={villages} plots={plots} requests={requests} />;
    }
    if (route === "profile") {
      return (
        <ProfilePage
          profile={profile}
          villages={villages}
          plots={plots}
          onSaveProfile={setProfile}
        />
      );
    }
    return <PlaceholderPage title={getTitle(route)} />;
  }

  return (
    <div className="app">
      <Sidebar route={route} pendingCount={pendingCount} />
      <div className="main">
        <Header title={getTitle(route)} status={status} profile={profile} onRetry={load} />
        <div className="content">
          <ErrorBoundary key={route}>{renderPage()}</ErrorBoundary>
        </div>
      </div>
    </div>
  );
}

export default App;
