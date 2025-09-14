import { createBrowserRouter } from "react-router-dom";
import Home from "../components/PTIT_CNTT3_IT204_Session27_Bai01/Home";
import About from "../components/PTIT_CNTT3_IT204_Session27_Bai01/About";
import Contact from "../components/PTIT_CNTT3_IT204_Session27_Bai01/Contact";
import ProductList from "../components/PTIT_CNTT3_IT204_Session27_Bai02/ProductList";
import ProductDetail from "../components/PTIT_CNTT3_IT204_Session27_Bai02/ProductDetail";
import TaskList from "../components/PTIT_CNTT3_IT204_Session27_Bai03/TaskList";
import TaskDetail from "../components/PTIT_CNTT3_IT204_Session27_Bai03/TaskDetail";
import Bai4 from "../components/PTIT_CNTT3_IT204_Session27_Bai04/Bai4";
import BlogLayout from "../components/PTIT_CNTT3_IT204_Session27_Bai05/BlogLayout";
import Posts from "../components/PTIT_CNTT3_IT204_Session27_Bai05/Posts";
import PostDetail from "../components/PTIT_CNTT3_IT204_Session27_Bai05/PostDetail";

export const routers = createBrowserRouter([
    // Bai1
    // {
    //   path: "/",
    //   element: <Home></Home>
    // },
    // {
    //   path: "/about",
    //   element: <About></About>
    // },
    // {
    //     path:"/contact",
    //     element: <Contact></Contact>
    // }
    // Bai3
    // {
    //   path: "/products",
    //   element: <ProductList></ProductList>,
    // },
    // {
    //     path: "/products/:id",
    //     element: <ProductDetail></ProductDetail>
    // }
    // Bai3
    // {
    //     path: "/",
    //     element: <TaskList></TaskList>
    // },
    // {
    //     path:"/task/:id",
    //     element: <TaskDetail></TaskDetail>
    // }
    // Bai4
    // {
    //   path: "/products",
    //   element: <Bai4></Bai4>,
    // },
    {
        path: "/blog",
        element: <BlogLayout />,
        children: [
            { path: "posts", element: <Posts /> },
            { path: "posts/:id", element: <PostDetail /> }
        ]
    }
])