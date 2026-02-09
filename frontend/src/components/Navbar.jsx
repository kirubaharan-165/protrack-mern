import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { success } = useToast();

  const handleLogout = () => {
    logout();
    success("Logged out");
    navigate("/login");
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 60px",
        background: "white",
        borderBottom: "1px solid #e5e5e5"
      }}
    >
      <h1 style={{ margin: 0, fontSize: "20px", fontWeight: 700 }}>ProTrack</h1>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {user && (
          <span style={{ fontSize: "14px", color: "#666" }}>
            Welcome, <strong>{user.name}</strong>
          </span>
        )}
        <motion.button
          onClick={handleLogout}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: "8px 16px",
            background: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: 600
          }}
        >
          Logout
        </motion.button>
      </div>
    </motion.nav>
  );
}
