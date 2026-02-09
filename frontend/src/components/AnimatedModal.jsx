import { motion, AnimatePresence } from "framer-motion";

export default function AnimatedModal({ open, onClose, children }) {
  return (
    <AnimatePresence>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >

          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              padding: 30,
              borderRadius: 12,
              minWidth: 320
            }}
          >
            {children}

            <button onClick={onClose} style={{ marginTop: 20 }}>
              Close
            </button>

          </motion.div>

        </motion.div>
      )}

    </AnimatePresence>
  );
}
