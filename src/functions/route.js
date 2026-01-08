import { Route, Routes } from "react-router-dom";
import { AdminPanel } from "../pages/AdminPanel/AdminPanel";
import { Subscribe } from "../pages/Subscribe/Subscribe";
import { Navbar } from "../pages/navbar";
import { BuyDomain } from "../pages/buyDomain/BuyDomain";



export function RoutePages() {
    return (

        <Routes>
            <Route
                path=""
                element={

                    <Navbar />

                }
            >
                <Route path="/" element={<AdminPanel />} />
                <Route path="/add-client" element={<Subscribe />} />
                <Route path="/add-domain" element={<BuyDomain />} />
            </Route>
        </Routes>

    );
}