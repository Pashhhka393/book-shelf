import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { SearchPage } from "../pages/search/ui/SearchPage";
import { ShelfPage } from "../pages/shelf/ui/ShelfPage";
import { BookPage } from "../pages/book/ui/BookPage";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <SearchPage /> },
      { path: "/shelf", element: <ShelfPage /> },
      { path: "/book/:id", element: <BookPage /> },
    ],
  },
]);
