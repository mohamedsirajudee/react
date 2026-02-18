import { useState } from "react";
import { FaEye, FaEyeSlash, FaUser, FaEnvelope } from "react-icons/fa";
import api from "./api";
import Swal from "sweetalert2"; // Import SweetAlert2

function ResetPassword({ setPage }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const handleReset = async () => {
    // Reset any previous alerts
    Swal.close();

    if (!username || !email || !oldPassword || !newPassword) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "All fields are required",
      });
      return;
    }
    
    try {
      // Make the API call to reset password
      await api.post("reset-password/", {
        username,
        email,
        old_password: oldPassword,
        new_password: newPassword,
      });

      // Show success message
      Swal.fire({
        icon: "success",
        title: "Password Changed Successfully!",
        text: "Your password has been updated.",
      });

      // After a brief delay, redirect to the login page
      setTimeout(() => setPage("login"), 1500);
    } catch (err) {
      // Show error message in case of failure
      Swal.fire({
        icon: "error",
        title: "Failed to reset password",
        text: err.response?.data?.message || "An error occurred while resetting the password.",
      });
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Left Side - Image */}
      <div
        style={{
          flex: 1,
          backgroundImage: "url('forgot.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Right Side - Form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
          backgroundColor: "#4745a7",
        }}
      >
        <div style={{ width: "100%", maxWidth: "400px" }}>
          <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#02080e" }}>
            Reset Password
          </h2>

          {/* Username */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <FaUser
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#888",
              }}
            />
            <input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                width: "100%",
                height: "40px",
                paddingLeft: "35px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                fontSize: "14px",
              }}
            />
          </div>

          {/* Email */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <FaEnvelope
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#888",
              }}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                height: "40px",
                paddingLeft: "35px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                fontSize: "14px",
              }}
            />
          </div>

          {/* Old Password */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <input
              type={showOldPassword ? "text" : "password"}
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              style={{
                width: "100%",
                height: "40px",
                paddingRight: "40px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                fontSize: "14px",
              }}
            />
            <span
              onClick={() => setShowOldPassword(!showOldPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                color: "#888",
              }}
            >
              {showOldPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          {/* New Password */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={{
                width: "100%",
                height: "40px",
                paddingRight: "40px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                fontSize: "14px",
              }}
            />
            <span
              onClick={() => setShowNewPassword(!showNewPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                color: "#888",
              }}
            >
              {showNewPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            style={{
              width: "100%",
              height: "45px",
              backgroundColor: "#02080e",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
              marginBottom: "20px",
            }}
          >
            Reset Password
          </button>

          {/* Back to Login */}
          <button
            onClick={() => setPage("login")}
            style={{
              width: "100%",
              background: "none",
              border: "none",
              color: "#02080e",
              cursor: "pointer",
              textDecoration: "underline",
              fontSize: "16px",
              marginBottom: "10px",
            }}
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
