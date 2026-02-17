import React, { useEffect, useState } from "react";

function Captcha() {
  const [captcha, setCaptcha] = useState("");

  // Fetch captcha from Django backend
  const fetchCaptcha = async () => {
    const response = await fetch("http://localhost:8000/get-captcha/");
    const data = await response.json();
    setCaptcha(data.captcha);
  };

  const checkCaptcha = async (userInput) => {
    const response = await fetch("http://localhost:8000/verify-captcha/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ captcha: userInput }),
    });
    const data = await response.json();
    alert(data.message);
  };

  useEffect(() => {
    fetchCaptcha(); // fetch on component mount
  }, []);

  return (
    <div>
      <h3>Captcha: {captcha}</h3>
      <button onClick={fetchCaptcha}>Refresh Captcha</button>
      <br />
      <input type="text" id="userCaptcha" placeholder="Enter Captcha" />
      <button
        onClick={() => {
          const userInput = document.getElementById("userCaptcha").value;
          checkCaptcha(userInput);
        }}
      >
        Verify Captcha
      </button>
    </div>
  );
}

export default Captcha;
