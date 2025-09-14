import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div
     style={{
        fontFamily: "sans-serif",
    }}>
      <div 
       style={{
            background: "#007bff",
            display: "flex",
            justifyContent: "space-around",
            height: "30px",
            paddingTop: "10px",
        }}>
        <Link style={{color: "white", textDecoration: "none", fontWeight: "bold"}} to={'/'} >Home</Link>
        <Link style={{color: "white", textDecoration: "none", fontWeight: "bold"}} to= {'/about'}>About</Link>
        <Link style={{color: "white", textDecoration: "none", fontWeight: "bold"}} to={'/contact'}>Contact</Link>
      </div>
      <div  style={{ textAlign: "center", marginTop: "20px" }}>
        <h2>Chào mừng đến với ứng dụng giới thiệu bản thân!</h2>
        <p>Đây là ứng dụng cơ bản giúp bạn tìm hiểu thêm về tôi. Hãy khám phá các trang khác để biết thêm chi tiết!</p>
      </div>
    </div>
  )
}
