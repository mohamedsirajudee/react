// AppWrapper.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "./App";
import ResetPassword from "./ResetPassword";

function AppWrapper() {
  return (
    <Router>
      <Routes>
        {/* Reset Password Route */}
        <Route path="/reset-password/:uid/:token/" element={<ResetPassword />} />

        {/* Main App */}
        <Route path="/*" element={<App />} />
      </Routes>
    </Router>
  );
}

export default AppWrapper;
