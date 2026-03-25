// import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
// import Page from "./components/Page";
import Login from "./pages/committee/login";
import Home from "./pages/Home";

function App() {
    return (
        // <Page title="Absensi UI">
        //     <div>
        //         <h1>Welcome to Absensi UI</h1>
        //         <p>This is the main application component.</p>
        //     </div>
        // </Page>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/view" element={<ViewData />} />
                <Route path="/scan" element={<Scanner />} />
                {/* <Route path="/logout" element={<Scanner />} /> */}
            </Routes>
        </BrowserRouter>
    );
}

export default App;
