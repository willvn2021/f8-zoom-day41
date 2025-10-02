// import { BrowserRouter, Route, Routes } from "react-router";
import { HashRouter, Route, Routes } from "react-router";

import Home from "../../Pages/Home";
import ProductLists from "../../Pages/ProductLists";
import Loading from "../../Components/Loading";

function AppRoutes() {
    return (
        <HashRouter>
            <Loading />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/ProductLists" element={<ProductLists />} />
            </Routes>
        </HashRouter>
    );
}

export default AppRoutes;
