import React from "react";
import { useParams } from "react-router-dom";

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

export default function PostDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <p style={{ fontSize: "18px", color: "red" }}>Không có thấy bài viết</p>;
  }

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h2
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "16px"
        }}
      >
        {post.title}
      </h2>
      <p
        style={{
          fontSize: "16px",
          lineHeight: "1.6",
          color: "#444"
        }}
      >
        {post.excerpt}
      </p>
    </div>
  );
}
