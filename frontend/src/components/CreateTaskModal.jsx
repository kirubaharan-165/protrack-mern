import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedModal from "./AnimatedModal";
import { useToast } from "../context/ToastContext";
import api from "../api/axios";

const inputVariants = {
  focus: { scale: 1.02, borderColor: "#3b82f6" },
  blur: { scale: 1, borderColor: "#e5e5e5" }
};

const shakeVariants = {
  shake: {
    x: [-10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  }
};

export default function CreateTaskModal({ open, onClose, onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { success, error: showError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!title.trim()) {
      setErrors({ title: "Title is required" });
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/tasks", {
        title: title.trim(),
        description: description.trim(),
        status
      });

      success("Task created!");
      setTitle("");
      setDescription("");
      setStatus("todo");
      onTaskCreated(response.data);
      onClose();
    } catch (err) {
      showError(err.response?.data?.msg || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatedModal open={open} onClose={onClose}>
      <motion.form
        onSubmit={handleSubmit}
        style={{ width: "100%", maxWidth: "400px" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h3 style={{ marginBottom: "20px", fontSize: "18px", fontWeight: 600 }}>
          Create New Task
        </h3>

        <motion.div style={{ marginBottom: "16px" }} variants={shakeVariants} animate={errors.title ? "shake" : ""}>
          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 500,
              marginBottom: "6px"
            }}
          >
            Task Title
          </label>
          <motion.input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => {}}
            variants={inputVariants}
            whileFocus="focus"
            whileBlur="blur"
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #e5e5e5",
              borderRadius: "6px",
              fontSize: "14px",
              transition: "all 0.2s",
              boxSizing: "border-box"
            }}
            placeholder="e.g., Design landing page"
          />
          {errors.title && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}
            >
              {errors.title}
            </motion.p>
          )}
        </motion.div>

        <motion.div style={{ marginBottom: "16px" }}>
          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 500,
              marginBottom: "6px"
            }}
          >
            Description (optional)
          </label>
          <motion.textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            variants={inputVariants}
            whileFocus="focus"
            whileBlur="blur"
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #e5e5e5",
              borderRadius: "6px",
              fontSize: "14px",
              minHeight: "80px",
              resize: "none",
              boxSizing: "border-box"
            }}
            placeholder="Add more details..."
          />
        </motion.div>

        <motion.div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 500,
              marginBottom: "6px"
            }}
          >
            Status
          </label>
          <motion.select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            variants={inputVariants}
            whileFocus="focus"
            whileBlur="blur"
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #e5e5e5",
              borderRadius: "6px",
              fontSize: "14px",
              boxSizing: "border-box"
            }}
          >
            <option value="todo">To Do</option>
            <option value="doing">Doing</option>
            <option value="done">Done</option>
          </motion.select>
        </motion.div>

        <motion.div style={{ display: "flex", gap: "12px" }}>
          <motion.button
            type="button"
            onClick={onClose}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              flex: 1,
              padding: "10px 16px",
              border: "1px solid #e5e5e5",
              borderRadius: "6px",
              background: "white",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 500
            }}
          >
            Cancel
          </motion.button>
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              flex: 1,
              padding: "10px 16px",
              border: "none",
              borderRadius: "6px",
              background: "#3b82f6",
              color: "white",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "14px",
              fontWeight: 500,
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? "Creating..." : "Create Task"}
          </motion.button>
        </motion.div>
      </motion.form>
    </AnimatedModal>
  );
}
