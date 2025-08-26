import { createBrowserRouter } from "react-router";
import App from "../App";
import AddBook from "../pages/AddBook";
import AllBooks from "../pages/AllBooks";
import BookDetails from "../pages/BookDetails";
import BorrowSummary from "../pages/BorrowSummary";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";


const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/books",
                element: <AllBooks />,
            },
            {
                path: "/create-book",
                element: <AddBook />,
            },
            {
                path: "/borrow-summary",
                element: <BorrowSummary />,
            },
              {
        path: "/books/:id",     
        element: <BookDetails />,
      },
        ],
    },
]);



export default router;