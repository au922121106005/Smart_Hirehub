import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import RegisterPage from "./RegisterPage";
import LoginPage from "./LoginPage";
import JobListPage from "./JobListPage";
import ApplyJobPage from "./ApplyJobPage";
import MatchResumePage from "./MatchResumePage";
import MyApplications from "./MyApplications";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <BrowserRouter>
       <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/jobs" element={<JobListPage />} />
          <Route path="/apply/:jobId" element={<ApplyJobPage />} />
          <Route path="/match" element={<MatchResumePage />} />
          <Route path="/applications" element={<MyApplications />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;