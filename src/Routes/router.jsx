import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";







const router = createBrowserRouter(
    [
        {
            path:"/",
            element:<HomeLayouts></HomeLayouts>,
            children:[
                {
                    path:"",
                    element:<Home> </Home>
                },
                {
                    path:"/category/:id",
                   element:<CategoryNews></CategoryNews>,
                   loader: () => fetch("/news.json")
                    
                }

            ]

            

        }
    ]
)
export default router;