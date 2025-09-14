import { Outlet } from "react-router-dom";

export default function BlogLayout() {
  return (
    <div style={{ display: "flex", fontFamily: "sans-serif", border: "1px solid #ddd", borderRadius: "8px" }}>
      <aside
        style={{
            width: "220px",
            height: "97vh",
            background: "linear-gradient(to bottom, #4033cf, #2563eb)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
        }}
        >
        <div>
          <h1 style={{ fontSize: "20px", fontWeight: "bold", padding: "16px" }}>
            My Blog
          </h1>
          <nav style={{ padding: "0 16px" }}>
            <a
              href="/blog/posts"
              style={{
                display: "block",
                padding: "8px 12px",
                borderRadius: "6px",
                background: "#6d60ec",
                color: "white",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Posts
            </a>
          </nav>
        </div>
        <footer style={{ padding: "16px", fontSize: "12px" }}>© 2025 My Blog</footer>
      </aside>
      <main
        style={{
          flex: 1,
          background: "#f8fafc",
          padding: "10px", 
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
