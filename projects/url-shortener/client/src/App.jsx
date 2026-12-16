import { useEffect, useState } from "react";

import Header from "./components/Header";
import StatsCard from "./components/StatsCard";
import UrlForm from "./components/urlForm";
import UrlTable from "./components/urlTable";
import ClickPerformanceChart from "./components/ClickPerformanceChart";
import "./App.css";

function App() {
  const [summary, setSummary] = useState({
    totalUrls: 0,
    totalClicks: 0,
    averageClicks: 0,
  });

  const [urls, setUrls] = useState([]);
  const [popularUrls, setPopularUrls] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Fetch dashboard information when the user refreshes
  // or creates a new shortened URL.
  const fetchDashboardData = async () => {
    if (refreshing) return;

    try {
      setRefreshing(true);
      setError("");

      const [summaryResponse, urlsResponse, popularResponse] =
        await Promise.all([
          fetch("/api/analytics/summary"),
          fetch("/api/urls"),
          fetch("/api/analytics/popular"),
        ]);

      if (
        !summaryResponse.ok ||
        !urlsResponse.ok ||
        !popularResponse.ok
      ) {
        throw new Error("Unable to load dashboard data.");
      }

      const summaryData = await summaryResponse.json();
      const urlsData = await urlsResponse.json();
      const popularData = await popularResponse.json();

      if (
        !summaryData.data ||
        !Array.isArray(urlsData.data) ||
        !Array.isArray(popularData.data)
      ) {
        throw new Error("The server returned unexpected dashboard data.");
      }

      setSummary(summaryData.data);
      setUrls(urlsData.data);
      setPopularUrls(popularData.data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setRefreshing(false);
    }
  };

  // Initial dashboard loading.
  useEffect(() => {
    let ignore = false;

    async function loadDashboard() {
      try {
        const [summaryResponse, urlsResponse, popularResponse] =
          await Promise.all([
            fetch("/api/analytics/summary"),
            fetch("/api/urls"),
            fetch("/api/analytics/popular"),
          ]);

        if (
          !summaryResponse.ok ||
          !urlsResponse.ok ||
          !popularResponse.ok
        ) {
          throw new Error("Unable to load dashboard data.");
        }

        const summaryData = await summaryResponse.json();
        const urlsData = await urlsResponse.json();
        const popularData = await popularResponse.json();

        if (
          !summaryData.data ||
          !Array.isArray(urlsData.data) ||
          !Array.isArray(popularData.data)
        ) {
          throw new Error("The server returned unexpected dashboard data.");
        }

        if (!ignore) {
          setSummary(summaryData.data);
          setUrls(urlsData.data);
          setPopularUrls(popularData.data);
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      ignore = true;
    };
  }, []);

  // Calculate the maximum click count for performance bars.
  const maximumClicks = Math.max(
    ...popularUrls.map((url) => url.clicks || 0),
    1
  );

  return (
    <>
      <Header />

      <main className="dashboard" id="dashboard">

        <section className="welcome-section">
          <div>
            <span className="welcome-label">
              URL MANAGEMENT PLATFORM
            </span>

            <h1>Welcome to Shortly</h1>

            <p>
              Create shorter links, monitor performance, and manage
              your URLs in one place.
            </p>
          </div>

          <button
            className="refresh-button"
            onClick={fetchDashboardData}
            disabled={refreshing}
          >
            {refreshing ? "Refreshing..." : "Refresh Data"}
          </button>
        </section>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <section className="stats-grid" id="analytics">

          <StatsCard
            title="Total URLs"
            value={summary.totalUrls}
            description="Links created"
            icon="🔗"
          />

          <StatsCard
            title="Total Clicks"
            value={summary.totalClicks}
            description="Total link visits"
            icon="👆"
          />

          <StatsCard
            title="Average Clicks"
            value={Number(summary.averageClicks).toFixed(2)}
            description="Clicks per URL"
            icon="📊"
          />

        </section>
        <ClickPerformanceChart urls={urls} />

        <UrlForm onUrlCreated={fetchDashboardData} />

        <UrlTable
          urls={urls}
          loading={loading}
        />

        <section className="popular-section">

          <div className="section-heading">
            <div>
              <h2>Popular Links</h2>
              <p>Your most-clicked shortened URLs.</p>
            </div>
          </div>

          {loading ? (
            <p className="table-message">
              Loading popular links...
            </p>
          ) : popularUrls.length === 0 ? (
            <p className="table-message">
              No popular links available yet.
            </p>
          ) : (
            <div className="popular-list">

              {popularUrls.map((url) => (
                <div className="popular-item" key={url._id}>

                  <div className="popular-details">
                    <strong>{url.shortCode}</strong>

                    <p>{url.originalUrl}</p>

                    <div className="performance-track">
                      <div
                        className="performance-fill"
                        style={{
                          width: `${
                            ((url.clicks || 0) / maximumClicks) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <span>
                    {url.clicks || 0} clicks
                  </span>

                </div>
              ))}

            </div>
          )}

        </section>

        <footer className="footer">
          <p>
            Shortly — Built with React, Express and MongoDB.
          </p>
        </footer>

      </main>
    </>
  );
}

export default App;