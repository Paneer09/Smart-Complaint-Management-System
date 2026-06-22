import React, { useEffect, useState } from "react";
import LoadingScreen from "./HTML/LoadingScreen";
import Home from "./HTML/Home";
import Login from "./HTML/Login";
import Register from "./HTML/Register";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./HTML/Dashboard";
import CreateComplaint from "./HTML/CreateComplaint";
import MyComplaints from "./HTML/Mycomplaint";
import ComplaintDetails from "./HTML/ComplaintDetails";
import Profile from "./HTML/Profile";
import AdminDashboard from "./HTML/AdminDashboard";
import "./App.css"

<Route
  path="/admin"
  element={<AdminDashboard />}
/>

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
     <div className="app-background">
     
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/create-complaint" element={<CreateComplaint />}/>
       <Route path="/mycomplaints" element={<MyComplaints />} />
       <Route path="/complaint/:id" element={<ComplaintDetails />}/>
       <Route path="/profile" element={<Profile />} />
       <Route path="/admin" element={<AdminDashboard />}/>
    </Routes>

    </div>
  );
}

export default App;