import Home from './pages/home/Home';
import MainLayout from './Layouts/mainLayout/MainLayout';
import Users from './pages/users/Users';
import { createBrowserRouter } from "react-router-dom";
import UserDetails from './pages/users/UserDetails';

const router = createBrowserRouter([
{
    path : '/',
    element : <MainLayout />,
    children : [
        {
             index:true,
            element : <Home />,
        },
        {
                path : '/users',
                element : <Users />
        },
        {
                path : '/users/:id',
                element : <UserDetails />
        }
    ]

}
]);
export default router;