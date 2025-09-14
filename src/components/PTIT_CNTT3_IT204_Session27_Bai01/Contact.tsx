import React from 'react'
import { Link } from 'react-router-dom'

export default function Contact() {
  return (
    <div style={{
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
            <h2>Thông tin liên hệ</h2>
            <p><b>Email:</b> <b style={{ color: "#349cfd" }}>nguynvana@gmail.com</b></p>
            <p><b>Số điện thoại:</b> 0123 456 789</p>
            <p><b>LinkedIn:</b> <b style={{ color: "#349cfd" }}>linkedin.com/in/nguyenvana</b></p>
      </div>
    </div>
  )
}
