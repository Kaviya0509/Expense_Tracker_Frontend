import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./styles.css"
import { loginSchema } from "../Validations/Validation";
import { toast } from "react-toastify";
// import API from "../api";

function Login({ setUserLoggedIn, fetchTransactions }) {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });

    // clear field error while typing
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const loginUser = async (e) => {
    e.preventDefault();

    try {

      // frontend validation
      await loginSchema.validate(user, { abortEarly: false });
      setErrors({});
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        user
      );

      localStorage.setItem("token", res.data.token);

      setUserLoggedIn(true);
      fetchTransactions();

      toast.success("Login Successful!");
      navigate("/dashboard");

    } catch (err) {

      // Yup validation errors
      if (err.name === "ValidationError") {

        const newErrors = {};
        err.inner.forEach((error) => {
          newErrors[error.path] = error.message;
        });

        setErrors(newErrors);

      } 
      
      // Backend errors
      else {

        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Login failed";

        toast.error(message);
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={loginUser}>

        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>
    </div>
  );
}

export default Login;