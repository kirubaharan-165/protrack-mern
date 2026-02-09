import { motion } from "framer-motion";
import { pageVariants, pageTransition } from "../animations/pageVariants";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import CreateTaskModal from "../components/CreateTaskModal";
import { SkeletonColumn } from "../components/SkeletonCard";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const columnVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Dashboard() {
  const { user } = useAuth();
  const { success, error: showError } = useToast();
  const [columns, setColumns] = useState({});
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // Initialize columns structure
  const columnDefs = [
    { id: "todo", title: "To Do" },
    { id: "doing", title: "Doing" },
    { id: "done", title: "Done" }
  ];

  // Fetch tasks on mount
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get("/tasks");

        const tasksByStatus = { todo: [], doing: [], done: [] };
        response.data.forEach((task) => {
          if (tasksByStatus[task.status]) {
            tasksByStatus[task.status].push(task);
          }
        });

        setColumns(tasksByStatus);
      } catch (err) {
        showError("Failed to load tasks");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleTaskCreated = (newTask) => {
    setColumns((prev) => ({
      ...prev,
      [newTask.status]: [...(prev[newTask.status] || []), newTask]
    }));
  };

  const handleDeleteTask = async (taskId, status) => {
    try {
      await api.delete(`/tasks/${taskId}`);

      setColumns((prev) => ({
        ...prev,
        [status]: prev[status].filter((t) => t._id !== taskId)
      }));

      success("Task deleted");
    } catch (err) {
      showError("Failed to delete task");
    }
  };

  const handleDragEnd = async (taskId, sourceStatus, targetStatus, newPosition) => {
    try {
      await api.put(`/tasks/${taskId}`, { 
        status: targetStatus, 
        position: newPosition 
      });
    } catch (err) {
      showError("Failed to update task");
    }
  };

  return (
    <>
      <Navbar />
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="enter"
        exit="exit"
        transition={pageTransition}
        style={{ padding: "40px 60px" }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "40px"
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: "32px", fontWeight: 700 }}>
              Dashboard
            </h1>
            <p style={{ margin: "8px 0 0 0", color: "#666", fontSize: "14px" }}>
              Manage your tasks efficiently
            </p>
          </div>
          <motion.button
            onClick={() => setModalOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "10px 20px",
              background: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 600
            }}
          >
            + New Task
          </motion.button>
        </motion.div>

        {loading ? (
          <motion.div
            style={{
              display: "flex",
              gap: "20px",
              overflowX: "auto",
              paddingBottom: "20px"
            }}
            variants={container}
            initial="hidden"
            animate="show"
          >
            {columnDefs.map((col) => (
              <SkeletonColumn key={col.id} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            layout
            style={{
              display: "flex",
              gap: "20px",
              overflowX: "auto",
              paddingBottom: "20px"
            }}
            variants={container}
            initial="hidden"
            animate="show"
          >
            {columnDefs.map((colDef) => (
              <motion.div
                key={colDef.id}
                layout
                variants={columnVariants}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{
                  minWidth: "280px",
                  padding: "16px",
                  borderRadius: "12px",
                  border: "1px solid #e5e5e5",
                  background: "#fafafa"
                }}
              >
                <h3
                  style={{
                    margin: "0 0 16px 0",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#1f2937"
                  }}
                >
                  {colDef.title}
                </h3>

                <motion.div
                  layout
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px"
                  }}
                >
                  {(columns[colDef.id] || []).map((task, idx) => (
                    <motion.div
                      key={task._id}
                      layout
                      variants={cardVariants}
                      drag="y"
                      dragConstraints={{ top: 0, bottom: 0 }}
                      onDragEnd={(e, info) => {
                        const move = Math.round(info.offset.y / 70);
                        if (move === 0) return;

                        const taskList = columns[colDef.id];
                        const newIndex = idx + move;
                        if (newIndex < 0 || newIndex >= taskList.length) return;

                        const updated = [...taskList];
                        const [removed] = updated.splice(idx, 1);
                        updated.splice(newIndex, 0, removed);

                        setColumns((prev) => ({
                          ...prev,
                          [colDef.id]: updated
                        }));

                        handleDragEnd(task._id, colDef.id, colDef.id, newIndex);
                      }}
                      whileDrag={{ scale: 1.05, opacity: 0.8 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      style={{
                        padding: "12px 14px",
                        borderRadius: "8px",
                        background: "white",
                        border: "1px solid #e5e5e5",
                        cursor: "grab",
                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)"
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          gap: "8px"
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "14px",
                              fontWeight: 500,
                              color: "#1f2937"
                            }}
                          >
                            {task.title}
                          </p>
                          {task.description && (
                            <p
                              style={{
                                margin: "6px 0 0 0",
                                fontSize: "12px",
                                color: "#6b7280"
                              }}
                            >
                              {task.description}
                            </p>
                          )}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleDeleteTask(task._id, colDef.id)}
                          style={{
                            background: "none",
                            border: "none",
                            color: "#9ca3af",
                            cursor: "pointer",
                            fontSize: "16px",
                            padding: 0
                          }}
                        >
                          ×
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        )}

        <CreateTaskModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onTaskCreated={handleTaskCreated}
        />
      </motion.div>
    </>
  );
}



