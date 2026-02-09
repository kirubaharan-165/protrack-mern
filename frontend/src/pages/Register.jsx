import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { pageVariants, pageTransition } from "../animations/pageVariants";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { success, error: showError } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      showError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      showError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      showError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password
      });

      login(res.data, res.data.token);
      success("Account created!");
      navigate("/dashboard");
    } catch (err) {
      showError(err.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="enter"
      exit="exit"
      transition={pageTransition}
      style={{ padding: "60px", maxWidth: "400px" }}
    >
      <h2 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "30px" }}>
        Create Account
      </h2>

      <form onSubmit={submit}>
        <motion.div style={{ marginBottom: "16px" }}>
          <motion.input
            whileFocus={{ scale: 1.02, borderColor: "#3b82f6" }}
            placeholder="Full Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              border: "1px solid #e5e5e5",
              borderRadius: "8px",
              fontSize: "14px",
              boxSizing: "border-box"
            }}
          />
        </motion.div>

        <motion.div style={{ marginBottom: "16px" }}>
          <motion.input
            whileFocus={{ scale: 1.02, borderColor: "#3b82f6" }}
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              border: "1px solid #e5e5e5",
              borderRadius: "8px",
              fontSize: "14px",
              boxSizing: "border-box"
            }}
          />
        </motion.div>

        <motion.div style={{ marginBottom: "16px" }}>
          <motion.input
            whileFocus={{ scale: 1.02, borderColor: "#3b82f6" }}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              border: "1px solid #e5e5e5",
              borderRadius: "8px",
              fontSize: "14px",
              boxSizing: "border-box"
            }}
          />
        </motion.div>

        <motion.div style={{ marginBottom: "20px" }}>
          <motion.input
            whileFocus={{ scale: 1.02, borderColor: "#3b82f6" }}
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              border: "1px solid #e5e5e5",
              borderRadius: "8px",
              fontSize: "14px",
              boxSizing: "border-box"
            }}
          />
        </motion.div>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            width: "100%",
            padding: "12px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.6 : 1,
            marginBottom: "16px"
          }}
        >
          {loading ? "Creating account..." : "Register"}
        </motion.button>

        <p style={{ textAlign: "center", fontSize: "14px" }}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#3b82f6",
              textDecoration: "none",
              fontWeight: 600
            }}
          >
            Login here
          </Link>
        </p>
      </form>
    </motion.div>
  );
}
