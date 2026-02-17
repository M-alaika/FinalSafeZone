import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import SignupUser from "./User/SignupUser.jsx";
import UserDashboard from "./User/UserDashboard.jsx";
import SafeTravel from "./User/SafeTravel.jsx";
import ReportCrime from "./User/ReportCrime.jsx";
import AddFamily from "./User/AddFamily.jsx";
import AddNewFamily from "./User/AddNewFamily.jsx";
import Zones from "./User/Zones.jsx";
import Login from "./User/Login.jsx";
import SOS from "./User/Sos.jsx";
import Signup from "./User/Signup.jsx";

import AdminDashboard from "./Admin/AdminDashboard.jsx";
import PoliceStationRequest from "../src/Admin/PoliceStationRequest.jsx";
import VerifyPoliceStation from "../src/Admin/VerifyPoliceStation.jsx";
import AddCrimeCategory from "../src/Admin/AddCrimeCategory.jsx";


import SignupPolice from "./PoliceStation/SignupPolice.jsx";
import PoliceDashboard from "./PoliceStation/PoliceDashboard.jsx";
import ViewAllReports from "./PoliceStation/ViewAllReports.jsx";
import VerifyReports from "./PoliceStation/VerifyReports.jsx";
import StationLocation from "./PoliceStation/StationLocation.jsx";


import "./index.css";
import "leaflet/dist/leaflet.css";



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        
        <Route path="/Signup" element={<Signup />} /> 
        <Route path="/SignupUser" element={<SignupUser />} />
        <Route path="/UserDashboard" element={<UserDashboard />} />
        <Route path="/ReportCrime" element={<ReportCrime />} />
        <Route path="/SafeTravel" element={<SafeTravel />} />
        <Route path="/AddFamily" element={<AddFamily />} />
        <Route path="/AddNewFamily" element={<AddNewFamily />} />
        <Route path="/Zones" element={<Zones />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/SOS" element={<SOS />} />

        {/* Admin  */}
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/PoliceStationRequest" element={<PoliceStationRequest />} />
        <Route path="/VerifyPoliceStation" element={<VerifyPoliceStation />} />
        <Route path="/AddCrimeCategory" element={<AddCrimeCategory />} />


        {/* Police Station  */}
      <Route path="/SignupPolice" element={<SignupPolice />} />
         <Route path="/PoliceDashboard" element={<PoliceDashboard />} />
        <Route path="/ViewAllReports" element={<ViewAllReports />} /> 
      <Route path="/report/:id" element={<VerifyReports />} />
      <Route path="/StationLocation" element={<StationLocation />} />

         
      

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
