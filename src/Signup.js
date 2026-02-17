import { useState } from "react";
import { FaEye, FaEyeSlash, FaUser, FaEnvelope } from "react-icons/fa";
import Swal from "sweetalert2";
import api from "./api";

function Signup({ goToLogin }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const signup = async () => {
    if (!username || !email || !password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "All fields are required",
        confirmButtonColor: "#1976d2",
      });
      return;
    }

    try {
      await api.post("signup/", { username, email, password });

      await Swal.fire({
        icon: "success",
        title: "Signup Successful 🎉",
        text: "Your account has been created. Please login.",
        confirmButtonColor: "#1976d2",
      });

      goToLogin();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: err.response?.data?.message || "Something went wrong",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      
      
      {/* Left Side - Image */}
      <div
        style={{
          flex: 1,
          backgroundImage:
            "url('forgot.jpg')",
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
          backgroundColor: "#050431",
        }}
      >
        <div style={{ width: "100%", maxWidth: "400px" }}>
          <h2
            style={{
              textAlign: "center",
              marginBottom: "30px",
              color: "#1976d2",
            }}
          >
            Create Account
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

          {/* Password */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                color: "#888",
              }}
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          {/* Signup Button */}
          <button
            onClick={signup}
            style={{
              width: "100%",
              height: "45px",
              backgroundColor: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
              marginBottom: "20px",
            }}
          >
            Create Account
          </button>

          {/* Login Link */}
          <p style={{ textAlign: "center", fontSize: "14px" }}>
            Already have an account?{" "}
            <button
              onClick={goToLogin}
              style={{
                background: "none",
                border: "none",
                color: "#1976d2",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
