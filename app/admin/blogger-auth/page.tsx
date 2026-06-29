export default function BloggerAuthPage() {
  return (
    <div
      style={{
        fontFamily: "sans-serif",
        padding: "40px",
        background: "#0f0f0f",
        minHeight: "100vh",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ maxWidth: "600px", width: "100%" }}>
        <h1 style={{ color: "#4ade80", marginBottom: "8px" }}>
          🔐 Blogger Authorization
        </h1>
        <p style={{ color: "#9ca3af", marginBottom: "32px" }}>
          One-time setup to connect your Google Blogger account to Quicktoolify
          auto-posting.
        </p>

        {/* Step instructions */}
        <div
          style={{
            background: "#1a1a1a",
            border: "1px solid #333",
            borderRadius: "12px",
            padding: "24px",
            marginBottom: "24px",
          }}
        >
          <h2 style={{ color: "#f0f0f0", fontSize: "16px", marginTop: 0 }}>
            How it works
          </h2>
          <ol style={{ color: "#d1d5db", lineHeight: "2", paddingLeft: "20px" }}>
            <li>
              Click the button below – you'll be redirected to Google
            </li>
            <li>
              Sign in with{" "}
              <code
                style={{
                  background: "#333",
                  padding: "2px 8px",
                  borderRadius: "4px",
                  color: "#60a5fa",
                }}
              >
                tryy5238@gmail.com
              </code>
            </li>
            <li>Click "Allow" to grant Blogger access</li>
            <li>Copy the BLOGGER_REFRESH_TOKEN shown on the next page</li>
            <li>
              Go to{" "}
              <strong>Vercel → Settings → Environment Variables</strong>
            </li>
            <li>
              Add{" "}
              <code
                style={{
                  background: "#333",
                  padding: "2px 8px",
                  borderRadius: "4px",
                  color: "#4ade80",
                }}
              >
                BLOGGER_REFRESH_TOKEN
              </code>{" "}
              with the copied value
            </li>
            <li>Save → Redeploy</li>
          </ol>
        </div>

        {/* Auth button */}
        <a
          href="/api/blogger-auth"
          style={{
            display: "inline-block",
            background: "#4ade80",
            color: "#000",
            fontWeight: "700",
            fontSize: "16px",
            padding: "14px 32px",
            borderRadius: "8px",
            textDecoration: "none",
            marginBottom: "24px",
          }}
        >
          Authorize Blogger Access →
        </a>

        {/* Warning */}
        <div
          style={{
            background: "#1c1a10",
            border: "1px solid #713f12",
            borderRadius: "8px",
            padding: "16px",
            color: "#fde68a",
            fontSize: "13px",
          }}
        >
          ⚠️ This is a one-time setup. Once the token is saved in Vercel, every
          new blog post will automatically cross-post to Blogger and Dev.to.
        </div>
      </div>
    </div>
  );
}
