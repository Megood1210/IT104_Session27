import React from 'react'
import { Link } from 'react-router-dom'

export default function About() {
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
         <div style={{ textAlign: "center", marginTop: "20px" }}>
           <h2>Giới thiệu bản thân</h2>
           <p>Xin chào tôi là <b style={{color: "#349cfd"}}>Nguyễn Văn A</b>, một lập trình viên Frontend đầy đam mê. Tôi yêu thích xậy dựng các ứng dụng web và tối ưu trải nghiệm của người dùng.</p>
           <p><b>Sở thích:</b>Đọc sách, viết code và đi du lịch</p>
           <p><b>Mục tiêu:</b>Trở thành một lập trình viên xuất sắc và tạo ra những sản phẩm công nghệ có giá trị!</p>
         </div>
    </div>
  )
}
