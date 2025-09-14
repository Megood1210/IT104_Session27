import { Link } from "react-router-dom";

const posts = [
  {
    id: 1,
    title: "Bắt đầu với React",
    content: "Giới thiệu về React và cách khởi tạo dự án...",
    excerpt:"React là thư viện JavaScript phổ biến giúp xây dựng giao diện người dùng. Với React bạn có thể tạo các component tái sử dụng, dễ bảo trì và mở rộng. Bài viết này sẽ giúp bạn khởi đầu với React và hiểu cách hoạt động cơ bản của nó.",
  },
  {
    id: 2,
    title: "Sử dụng TailwindCSS",
    content: "Tailwind giúp bạn viết CSS nhanh và tiện lợi...",
    excerpt:"",
  },
  {
    id: 3,
    title: "Giới thiệu về React Router",
    content: "Điều hướng trong React với React Router DOM...",
    excerpt: "",
  },
  {
    id: 4,
    title: "Quản lý state với Redux",
    content: "Redux giúp quản lý state tập trung...",
    excerpt: "",
  },
  {
    id: 5,
    title: "Hooks trong React",
    content: "useState, useEffect và các hook phổ biến...",
    excerpt: "",
  },
];

export default function Posts() {
  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "16px" }}>
        Danh sách bài viết
      </h2>
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "6px",
            padding: "12px",
            marginBottom: "12px",
            background: "#f9f9f9"
          }}
        >
          <Link
            to={`/blog/posts/${post.id}`}
            style={{ fontSize: "18px", fontWeight: "bold", color: "#2563eb", textDecoration: "none" }}
          >
            {post.title}
          </Link>
          <p style={{ color: "#555" }}>{post.content}</p>
        </div>
      ))}
    </div>
  );
}
