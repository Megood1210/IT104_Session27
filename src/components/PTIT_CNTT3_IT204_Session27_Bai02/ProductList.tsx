import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const data = [
  { id: 1, name: "Laptop Dell XPS 13", price: 35000000 },
  { id: 2, name: "Iphone 14 Pro", price: 30000000 },
  { id: 3, name: "Samsung Galaxy S22", price: 25000000 },
  { id: 4, name: "Tai nghe Sony WH-1000XM4", price: 7000000 },
  { id: 5, name: "Apple Watch Series 8", price: 12000000 }
]

export default function ProductList() {
  const [products, setProducts] = useState(data)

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

      <h3>Danh sách sản phẩm</h3>
      <div style={{display: "flex", gap: "5px"}}>
        {products.map((item) => (
          <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
            <b>{item.name}</b>
            <p>Giá: {item.price.toLocaleString()} VND</p>
            <Link style={{textDecoration: "none"}} to={`/products/${item.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
