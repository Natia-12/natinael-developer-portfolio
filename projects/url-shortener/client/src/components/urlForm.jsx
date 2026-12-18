import { useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

function UrlForm({ onUrlCreated }) {
  const [originalUrl, setOriginalUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [createdUrl, setCreatedUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setCreatedUrl("");
    setCopied(false);

    if (!originalUrl.trim()) {
      setError("Please enter a URL.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/shorten`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          originalUrl: originalUrl.trim(),
        }),
      });

      const responseText = await response.text();

      let result;

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(
          result.message || `Request failed (${response.status}).`
        );
      }

      if (!result.data?.shortUrl) {
        throw new Error("The server did not return a shortened URL.");
      }

      setCreatedUrl(result.data.shortUrl);
      setOriginalUrl("");

      await onUrlCreated();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(createdUrl);
      setCopied(true);
    } catch {
      setError("Unable to copy the link. Please copy it manually.");
    }
  };

  return (
    <section className="form-section">
      <div className="section-heading">
        <div>
          <h2>Shorten a URL</h2>
          <p>Transform long links into short, shareable URLs.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="url-form">
        <div className="input-group">
          <label htmlFor="originalUrl">Destination URL</label>

          <input
            id="originalUrl"
            type="url"
            placeholder="https://example.com/your-long-url"
            value={originalUrl}
            onChange={(event) => setOriginalUrl(event.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Shorten URL"}
        </button>
      </form>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {createdUrl && (
        <div className="created-url">
          <div>
            <span>YOUR SHORT URL</span>
            <a href={createdUrl} target="_blank" rel="noreferrer">
              {createdUrl}
            </a>
          </div>

          <button type="button" onClick={copyUrl}>
            {copied ? "Copied!" : "Copy link"}
          </button>
        </div>
      )}
    </section>
  );
}

export default UrlForm;