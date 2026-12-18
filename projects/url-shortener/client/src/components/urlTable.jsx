import { useState } from "react";

const SHORT_URL_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function UrlTable({ urls, loading }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const filteredUrls = urls.filter((url) => {
    const search = searchTerm.toLowerCase();

    return (
      url.originalUrl.toLowerCase().includes(search) ||
      url.shortCode.toLowerCase().includes(search)
    );
  });

  const copyUrl = async (url) => {
    const shortUrl = `${SHORT_URL_BASE}/${url.shortCode}`;

    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedId(url._id);

      setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch {
      alert("Unable to copy URL. Please copy it manually.");
    }
  };

  return (
    <section className="table-section" id="urls">
      <div className="section-heading">
        <div>
          <h2>Your Links</h2>
          <p>Manage and monitor your shortened URLs.</p>
        </div>

        <span className="url-count">{urls.length} links</span>
      </div>

      <div className="table-search">
        <input
          type="search"
          placeholder="Search by original URL or short code..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      {loading ? (
        <p className="table-message">Loading your links...</p>
      ) : filteredUrls.length === 0 ? (
        <p className="table-message">
          {searchTerm
            ? "No matching URLs found."
            : "No shortened URLs yet. Create your first link above."}
        </p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Original URL</th>
                <th>Short URL</th>
                <th>Clicks</th>
                <th>Date Created</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUrls.map((url) => {
                const shortUrl = `${SHORT_URL_BASE}/${url.shortCode}`;

                return (
                  <tr key={url._id}>
                    <td className="original-url">
                      <a
                        href={url.originalUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {url.originalUrl}
                      </a>
                    </td>

                    <td>
                      <a
                        href={shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="short-url"
                      >
                        {url.shortCode}
                      </a>
                    </td>

                    <td>
                      <span className="click-badge">
                        {url.clicks ?? 0}
                      </span>
                    </td>

                    <td>
                      {new Date(url.createdAt).toLocaleDateString()}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="copy-button"
                        onClick={() => copyUrl(url)}
                      >
                        {copiedId === url._id ? "Copied!" : "Copy"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default UrlTable;