import {createBrowserRouter} from "react-router"
import {Root,Bugs,Favorites,Register, ErrorPage} from "./pages";
import { getBugsFromApi } from "./pages/Bugs";

const router  = createBrowserRouter([
    {
        path:"/",
        element:<Root />,
        errorElement: <ErrorPage />,
        children:[
            {
                index:true,
                element: <Bugs />,
                loader: getBugsFromApi
            },
            {
                path:"favoritos",
                element: <Favorites />
            },
            {
                path:"registro",
                element: <Register />
            }

        ]
    }
])

export default router;