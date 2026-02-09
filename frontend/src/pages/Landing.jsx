import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { pageVariants, pageTransition } from "../animations/pageVariants";


export default function Landing() {
  return (
    <div style={{ padding: 60 }}>

      <motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.1 }}
>
  ProTrack
</motion.h1>

<motion.p
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.3 }}
>
  Manage your projects with clarity
</motion.p>


<Link to="/login" style={{ textDecoration: "none" }}>
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      style={{
        padding: "12px 22px",
        fontSize: 16,
        borderRadius: 8,
        border: "none",
        cursor: "pointer"
      }}
    >
      Go to Login
    </motion.button>
  </Link>

    </div>
  );
}
