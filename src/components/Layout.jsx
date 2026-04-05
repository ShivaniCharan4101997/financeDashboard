import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

const Layout = () => {
  return (
    <>
      <Sidebar />
      <main className="app-main">
        <Outlet />
      </main>
    </>
  );
}

export default Layout
