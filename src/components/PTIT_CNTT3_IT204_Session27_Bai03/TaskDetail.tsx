import React from "react";
import { useParams, useNavigate } from "react-router-dom";

interface IDataTask {
  id: number;
  title: string;
  description: string;
}

const tasks: IDataTask[] = [
  { id: 1, title: "Học React Router", description: "Làm quen với Dynamic Routes và useNavigate" },
  { id: 2, title: "Ôn lại Tailwind", description: "Thực hành tạo UI cơ bản bằng Tailwind CSS" },
  { id: 3, title: "Hoàn thành BTVN", description: "Đẩy code lên GitHub và nộp link" },
];

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return <h2>Không tìm thấy công việc</h2>;
  }

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",   
        justifyContent: "center", 
      }}
    >
      <h2 style={{marginRight: "152px", height: "10px"}}>{task.title}</h2>
      <p style={{ color: "#a0aab5"}}>{task.description}</p>
      <button
        onClick={() => navigate("/")}
        style={{
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          padding: "5px 15px",
          height: "35px",
          marginRight: "230px"
        }}
      >
        Quay lại
      </button>
    </div>
  );
}
