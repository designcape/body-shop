import { motion } from "framer-motion"
import { X } from "lucide-react"

interface Props {
  onClose: () => void
}

const filters = ["All", "Product", "Identity", "Space", "Interactive"]

export default function FilterModal({ onClose }: Props) {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{
        type: "spring",
        damping: 25,
        stiffness: 300,
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          borderBottom: "1px solid #e5e5e5",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 500,
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          Filter
        </span>
        <motion.button
          onClick={onClose}
          whileHover={{ backgroundColor: "#f3f4f6" }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: 8,
            borderRadius: 9999,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <X size={20} />
        </motion.button>
      </div>

      {/* Filter Options */}
      <div
        style={{
          flex: 1,
          padding: "24px 0",
          overflowY: "auto",
        }}
      >
        {filters.map((filter, index) => (
          <motion.button
            key={filter}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ backgroundColor: "#f3f4f6" }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: "100%",
              textAlign: "left",
              padding: "16px 24px",
              fontSize: 18,
              border: "none",
              background: "none",
              cursor: "pointer",
              fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            {filter}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
