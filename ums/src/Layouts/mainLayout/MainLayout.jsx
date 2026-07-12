import { Outlet } from 'react-router-dom';
import Navbar from './../../Components/navbar/Navbar';

export default function MainLayout() {
  return (
    <>
      <Navbar />
        <Outlet />
    </>
  )
}
