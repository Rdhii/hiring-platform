import { BrowserRouter, Routes, Route } from "react-router-dom";
import JobList from "./pages/AdminDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<JobList />} />
      </Routes>
    </BrowserRouter>
  );
}
