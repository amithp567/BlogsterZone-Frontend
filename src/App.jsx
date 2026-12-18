import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import MainLayout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import CreateBlog from './pages/CreateBlog';
import BlogDetail from './pages/BlogDetail'
import MyBlogs from './pages/MyBlogs';
import EditBlog from './pages/EditBlog';

const App = () => {
  return (
    <>
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path='/blogs/create' element={<CreateBlog/>} />  
          <Route path="/blogs/:blogId" element={<BlogDetail />} />
          <Route path="/blogs/my" element={<MyBlogs />} />  
          <Route path="/blogs/:blogId/edit" element={<EditBlog />} />
        </Route>
      </Route>

    </Routes>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        closeOnClick
        pauseOnHover
        theme="light"
      />
    </>
  )
}

export default App




