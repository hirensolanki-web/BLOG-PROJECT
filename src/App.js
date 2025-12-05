import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/auth", loginData);
      localStorage.setItem("token", res.data.data);
      alert("Login Successful");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/users", registerData);
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: "10px" }}>
          {isLogin ? "Login" : "Register"}
        </h2>

        {/* Toggle Buttons */}
        <div style={styles.toggleBox}>
          <button
            style={isLogin ? styles.activeBtn : styles.inactiveBtn}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            style={!isLogin ? styles.activeBtn : styles.inactiveBtn}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        {/* LOGIN FORM */}
        {isLogin && (
          <form style={styles.form} onSubmit={handleLoginSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              style={styles.input}
              onChange={handleLoginChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              style={styles.input}
              onChange={handleLoginChange}
              required
            />

            <button style={styles.submitBtn} type="submit">
              Login
            </button>
          </form>
        )}

        {/* REGISTER FORM */}
        {!isLogin && (
          <form style={styles.form} onSubmit={handleRegisterSubmit}>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              style={styles.input}
              onChange={handleRegisterChange}
              required
            />

            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              style={styles.input}
              onChange={handleRegisterChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              style={styles.input}
              onChange={handleRegisterChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              style={styles.input}
              onChange={handleRegisterChange}
              required
            />

            <button style={styles.submitBtn} type="submit">
              Register
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#eef2f3",
  },
  card: {
    width: "350px",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
    background: "#fff",
    textAlign: "center",
  },
  toggleBox: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  activeBtn: {
    padding: "8px 20px",
    borderRadius: "5px",
    border: "none",
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
  },
  inactiveBtn: {
    padding: "8px 20px",
    borderRadius: "5px",
    background: "transparent",
    color: "#007bff",
    border: "1px solid #007bff",
    cursor: "pointer",
    fontWeight: "600",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "15px",
  },
  submitBtn: {
    padding: "12px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "600",
  },
};

export default App;
