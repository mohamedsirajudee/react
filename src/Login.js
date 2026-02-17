import { useState, useEffect } from "react";
import { FaEye, FaEyeSlash, FaUser } from "react-icons/fa";

import api from "./api";

function generateCaptcha(length = 6) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let captcha = "";
  for (let i = 0; i < length; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
}

function Login({ setToken, goToSignup, goToForgot, setPage }) {
  const [username, setUsername] = useState(localStorage.getItem("rememberUsername") || "");
  const [password, setPassword] = useState(localStorage.getItem("rememberPassword") || "");
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");
  const [rememberMe, setRememberMe] = useState(!!localStorage.getItem("rememberUsername"));
  const [error, setError] = useState("");

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setUserCaptcha("");
  };

  const login = async () => {
    setError("");
    if (!username || !password) {
      setError("Username and password are required");
      return;
    }
    if (userCaptcha !== captcha) {
      setError("Captcha is incorrect");
      refreshCaptcha();
      return;
    }
    try {
      const res = await api.post("login/", { username, password });
      if (res.data.access) {
        setToken(res.data.access);
        setPage("dashboard");

        if (rememberMe) {
          localStorage.setItem("rememberUsername", username);
          localStorage.setItem("rememberPassword", password);
        } else {
          localStorage.removeItem("rememberUsername");
          localStorage.removeItem("rememberPassword");
        }
      } else {
        setError("Invalid username or password");
        refreshCaptcha();
      }
    } catch (err) {
      setError(err.response?.data?.error || "Invalid username or password");
      refreshCaptcha();
    }
  };



  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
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
          backgroundColor: "#050431",
        }}
      >
        <div style={{ width: "100%", maxWidth: "400px" }}>
          
    


          <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#1976d2" }}>
            Login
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

          {/* Remember Me + Forgot */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "14px" }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ margin: 0, cursor: "pointer" }}
              />
              RememberMe
            </label>
            <button
              onClick={goToForgot}
              style={{
                background: "none",
                border: "none",
                color: "#1976d2",
                cursor: "pointer",
                textDecoration: "underline",
                fontSize: "14px",
                padding: 0,
              }}
            >
              Forgot Password?
            </button>
          </div>

          {/* CAPTCHA */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <div
              style={{
                backgroundColor: "#f0f0f0",
                padding: "10px 20px",
                fontWeight: "bold",
                fontSize: "18px",
                letterSpacing: "3px",
                borderRadius: "5px",
                userSelect: "none",
                flex: 1,
                textAlign: "center",
              }}
            >
              {captcha}
            </div>
            <button
              onClick={refreshCaptcha}
              style={{
                backgroundColor: "#d32f2f",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                padding: "10px",
                fontSize: "14px",
              }}
            >
              🔄
            </button>
          </div>
          <input
            placeholder="Enter captcha"
            value={userCaptcha}
            onChange={(e) => setUserCaptcha(e.target.value)}
            style={{
              width: "100%",
              height: "40px",
              padding: "0 10px",
              marginBottom: "20px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />

          {/* Login Buttons */}
          <button
            onClick={login}
            style={{
              width: "100%",
              height: "45px",
              backgroundColor: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
              marginBottom: "15px",
            }}
          >
            Login
          </button>

          

          {/* Signup Link */}
          <p style={{ textAlign: "center", fontSize: "14px", marginTop: "20px" }}>
            Don't have an account?{" "}
            <button
              onClick={goToSignup}
              style={{ background: "none", border: "none", color: "#1976d2", cursor: "pointer" }}
            >
             Createaccount
            </button>
          </p>

          {error && (
            <p style={{ color: "red", textAlign: "center", fontSize: "14px", marginTop: "10px" }}>
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
