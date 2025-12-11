import React, { useState } from "react";
import { API_URL } from "../../data/apiPath";
import { ThreeCircles } from "react-loader-spinner";

const Login = ({ showWelcomeHandler }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const loginHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/vendor/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || data.message || "Login Failed");
        setLoading(false);
        return;
      }

      // ---------- LOGIN SUCCESS ----------
      alert(data.message || "Login Success");

      // Save token
      localStorage.setItem("loginToken", data.token);

      // Fetch vendor details
      const vendorId = data.vendorId;

      const vendorResponse = await fetch(
        `${API_URL}/vendor/single-vendor/${vendorId}`
      );

      const vendorData = await vendorResponse.json();

      if (vendorResponse.ok) {
        const firm = vendorData.vendor?.firm?.[0] || null;

        if (firm) {
          localStorage.setItem("firmId", firm._id);
          localStorage.setItem("firmName", firm.firmName);
        }
      }

      // Clear fields
      setEmail("");
      setPassword("");

      // -------- UPDATE LANDING PAGE STATE --------
      showWelcomeHandler();
    } catch (error) {
      console.log("Login error:", error);
      alert("Something went wrong in login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="loginSection">
      {loading && (
        <div className="loaderSection">
          <ThreeCircles
            visible={loading}
            height={100}
            width={100}
            color="#4fa94d"
          />
          <p>Login in process... Please wait</p>
        </div>
      )}

      {!loading && (
        <form className="authForm" onSubmit={loginHandler} autoComplete="off">
          <h3>Vendor Login</h3>

          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="enter your email"
          />

          <label>Password</label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="enter your password"
          />

          <span className="showPassword" onClick={handleShowPassword}>
            {showPassword ? "Hide" : "Show"}
          </span>

          <div className="btnSubmit">
            <button type="submit">Submit</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Login;
