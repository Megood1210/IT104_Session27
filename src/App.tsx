import React from 'react'
import { routers } from './routers/router'
import { RouterProvider } from 'react-router-dom'

export default function App() {
  return (
    <div>
      <RouterProvider router={routers}/>
    </div>
  )
}
