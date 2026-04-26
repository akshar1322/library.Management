import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from './Pages/Home/Home';
import Books from "./Pages/Browsebook/Books";
import AddBooks from "./Pages/Addbooks/AddBooks";
import BookDetail from "./Pages/Bookdetail/BookDetail";
import Error from "./Pages/Error/Error";
import BookPage from "./Components/BookPage";
import Login from "./Pages/Login/Login";
import { Navigate } from "react-router-dom";

// Auth wrapper
const PrivateRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const router = createBrowserRouter([
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/',
        element: <PrivateRoute><App /></PrivateRoute>,
        children: [
            {
                path: '/',
                element: <Home />,
            },
            {
                path: '/browsebook',
                element: <Books />,
            },
            {
                path: '/addbooks',
                element: <AddBooks />,
            },
            {
                path: '/book/:id',
                element: <BookDetail />,
            },
            {
                path: '/books/:catergory',
                element: <BookPage />,
            },
        ],
        errorElement: <Error />,
    },
]);

export default router;