import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../context/ToastContext";

const toastVariants = {
  hidden: { opacity: 0, x: 400, y: 0 },
  show: { opacity: 1, x: 0, y: 0 },
  exit: { opacity: 0, x: 400, transition: { duration: 0.2 } }
};

const typeColors = {
  success: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
  error: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
  info: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
};

function SingleToast({ toast, onClose }) {
  return (
    <motion.div
      layout
      variants={toastVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      style={{
        background: typeColors[toast.type],
        padding: "12px 20px",
        borderRadius: "8px",
        color: "white",
        fontSize: "14px",
        fontWeight: 500,
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
        cursor: "pointer",
        userSelect: "none"
      }}
      onClick={() => onClose(toast.id)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {toast.message}
    </motion.div>
  );
}

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 9999,
        pointerEvents: "none"
      }}
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{ marginBottom: "10px", pointerEvents: "auto" }}
          >
            <SingleToast
              toast={toast}
              onClose={removeToast}
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
