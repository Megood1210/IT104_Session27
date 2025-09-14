import React from "react";
import { useParams } from "react-router-dom";

const data = [
  { id: 1, name: "Laptop Dell XPS 13", price: 35000000, description: "Laptop cao cấp với thiết kế mỏng nhẹ" },
  { id: 2, name: "Iphone 14 Pro", price: 30000000 },
  { id: 3, name: "Samsung Galaxy S22", price: 25000000 },
  { id: 4, name: "Tai nghe Sony WH-1000XM4", price: 7000000 },
  { id: 5, name: "Apple Watch Series 8", price: 12000000 }
];

export default function ProductDetail() {
  const params = useParams();
  const productId = Number(params.id);

  const product = data.find((item) => item.id === productId);

  if (!product) {
    return <h2>Sản phẩm không tồn tại</h2>;
  }

  return (
   <div style={{
        fontFamily: "sans-serif"
    }}>
      <div style={{
        background: "#007bff",
        color: "white",
        textAlign: "center",
        padding: "5px",
      }} >
            <h1>Trang chi tiết sản phẩm</h1>
            <p>Danh sách sản phẩm</p>
        </div>
        <div>
            <h2>Chi tiết sản phẩm</h2>
            <b> {product.name}</b>
            <p>Giá: {product.price.toLocaleString()} VND</p>
            <p>Mô tả: {product.description} </p>
            <p style={{color: "#349cfd"}}>Quay lại danh sách sản phẩm</p>
        </div>
    </div>
  );
}
