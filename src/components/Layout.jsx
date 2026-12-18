import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'


const MainLayout = () => {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
            <Outlet />
        </main>
       </div>
      <Footer />
    </>
  );
};

export default MainLayout