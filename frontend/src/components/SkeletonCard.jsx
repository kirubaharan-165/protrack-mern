import { motion } from "framer-motion";

const shimmerVariants = {
  animate: {
    backgroundPosition: ["200% 0", "-200% 0"],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

export default function SkeletonCard() {
  return (
    <motion.div
      variants={shimmerVariants}
      animate="animate"
      style={{
        padding: "12px",
        borderRadius: "8px",
        background: "linear-gradient(90deg, #f0f0f0 25%, #e5e5e5 50%, #f0f0f0 75%)",
        backgroundSize: "200% 100%",
        height: "60px",
        marginBottom: "12px"
      }}
    />
  );
}

export function SkeletonColumn() {
  return (
    <div
      style={{
        minWidth: "260px",
        padding: "16px",
        borderRadius: "12px",
        border: "1px solid #e5e5e5",
        background: "#fafafa"
      }}
    >
      <motion.div
        variants={shimmerVariants}
        animate="animate"
        style={{
          height: "24px",
          borderRadius: "4px",
          marginBottom: "16px",
          background: "linear-gradient(90deg, #f0f0f0 25%, #e5e5e5 50%, #f0f0f0 75%)",
          backgroundSize: "200% 100%"
        }}
      />
      {[...Array(3)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
