import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

interface IProducts{
    id: number
    name: string
    price: number
    description: string
}

export default function Bai4() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState("");

  // Khi load trang, đồng bộ giá trị trong input với query trên URL
  useEffect(() => {
    const currentSearch = searchParams.get("search") || "";
    setKeyword(currentSearch);
  }, [searchParams]);

  const handleSearch = () => {
    if (keyword.trim()) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({}); 
    }
  };

 const products: IProducts[]= [
        {
            id: 1,
            name: "iPhone 15 Pro",
            price: 29990000,
            description: "Điện thoại cao cấp với chip A17 Pro và camera tiên tiến."
        },
        {
            id: 2,
            name: "Samsung Galaxy S23 Ultra",
            price: 26990000,
            description: "Smartphone flaship của Samsung với camera 200MP."
        },
        {
            id: 3,
            name: "MacBook Air M2",
            price: 28990000,
            description: "Laptop mỏng nhẹ với chip Apple M2 hiệu năng mạnh mẽ."
        },
        {
            id: 4,
            name: "Dell XPS 13",
            price: 25990000,
            description: "Laptop siêu mỏng với màn hình InfinityEdge sắc nét."
        },
        {
            id: 5,
            name: "iPad Pro 12.9",
            price:319990000,
            description: "Máy tính bảng cao cấp với màn hình Liqiud Retina XDR."
        },
    ]

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h2>Danh sách sản phẩm</h2>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Nhập từ khóa..."
          style={{ padding: "5px", marginRight: "10px" }}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}
