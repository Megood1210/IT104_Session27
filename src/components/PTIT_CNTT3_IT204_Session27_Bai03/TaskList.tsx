import React, { useState } from 'react'
import { Link } from 'react-router-dom';

interface IDataTask {
  id: number
  title: string
  description: string
}

const tasks: IDataTask[] = [
  {
    id: 1,
    title: "Học React Router",
    description: "Làm quen với Dynamic Routes và useNavigate",
  },
  {
    id: 2,
    title: "Ôn lại Tailwind",
    description: "Thực hành tạo UI cơ bản bằng Tailwind CSS",
  },
  {
    id: 3,
    title: "Hoàn thành BTVN",
    description: "Đẩy code lên GitHub và nộp link",
  },
];

export default function TaskList() {
  const [products, setProducts] = useState(tasks);

  return (
    <div style={{ fontFamily: "sans-serif", display: "flex", justifyContent: "center", marginTop: "20px" }}>
      <div style={{ width: "400px", textAlign: "left" }}>
        <h2>Danh sách công việc</h2>
        <div>
          {products.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px 0",
                borderRadius: "5px",
                textAlign: "left"
              }}
            >
              <b>{item.title}</b>
              <p style={{ color: "#a0aab5" }}>{item.description}</p>
              <Link style={{ textDecoration: "none", color: "#007bff" }} to={`/task/${item.id}`}>
                Xem chi tiết
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
