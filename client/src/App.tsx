// import { Routes, Route, useLocation, Navigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import ProtectedRoute from "./components/ProtectedRoute";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Analyze from "./pages/Analyze";
// import Report from "./pages/Report";
// import History from "./pages/History";
// import RankTracker from "./pages/RankTracker";
// import RankDetail from "./pages/RankDetail";
// import { Toaster } from "react-hot-toast";
// import { useApp } from "./context/AppContext";

// export default function App() {

//     const {user, loading} = useApp()

//     const location = useLocation();

//     const hideNavbar = ["/login", "/register"].includes(location.pathname);

//     return (
//         <>
//             <Toaster />
//             {!hideNavbar && <Navbar />}
//             <Routes>
//                 <Route path="/" element={<Home />} />

//                 <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login state="login" /> } />

//                 <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Login state="register" />} />
                
//                 <Route element={<ProtectedRoute />}>
//                     <Route path="/dashboard" element={<Dashboard />} />
//                     <Route path="/analyze" element={<Analyze />} />
//                     <Route path="/report/:id" element={<Report />} />
//                     <Route path="/history" element={<History />} />
//                     <Route path="/rank-tracker" element={<RankTracker />} />
//                     <Route path="/rank/:id" element={<RankDetail />} />
//                 </Route>
//             </Routes>
//         </>
//     );
// }


// new feature
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Analyze from "./pages/Analyze";
import Report from "./pages/Report";
import History from "./pages/History";
import RankTracker from "./pages/RankTracker";
import RankDetail from "./pages/RankDetail";

import { Toaster } from "react-hot-toast";
import { useApp } from "./context/AppContext";
import Upgrade from "./Upgrade";

export default function App() {
    const { isSignedIn } = useApp();

    const location = useLocation();

    // Clerk uses sub-routes like /login/factor-one, so match by prefix
    const hideNavbar = ["/login", "/register"].some((p) => location.pathname.startsWith(p));

    return (
        <>
            <Toaster />
            {!hideNavbar && <Navbar />}
            <Routes>
                <Route path="/" element={<Home />} />

                {/* The /* is required so Clerk's multi-step screens work */}
                <Route path="/login/*" element={isSignedIn ? <Navigate to="/dashboard" replace /> : <Login state="login" />} />
                <Route path="/register/*" element={isSignedIn ? <Navigate to="/dashboard" replace /> : <Login state="register" />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/analyze" element={<Analyze />} />
                    <Route path="/report/:id" element={<Report />} />
                    <Route path="/history" element={<History />} />
                    <Route path="/rank-tracker" element={<RankTracker />} />
                    <Route path="/rank/:id" element={<RankDetail />} />
                    <Route path="/upgrade" element={<Upgrade />} />
                </Route>
            </Routes>
        </>
    );
}