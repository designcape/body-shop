import { motion } from "framer-motion"
import { X } from "lucide-react"

interface Project {
  id: string
  title: string
  image: string
}

interface Props {
  projects: Project[]
  onClose: () => void
  onSelectProject: (index: number) => void
}

export default function GridView({ projects, onClose, onSelectProject }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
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
          All Projects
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

      {/* Grid - No gaps, images fill squares */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 0,
          }}
        >
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              onClick={() => onSelectProject(index)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ opacity: 0.8 }}
              whileTap={{ scale: 0.98 }}
              style={{
                position: "relative",
                aspectRatio: "1",
                overflow: "hidden",
                border: "none",
                padding: 0,
                cursor: "pointer",
                backgroundColor: "#f5f5f5",
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Bottom Right X Button */}
      <motion.button
        onClick={onClose}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ backgroundColor: "#d1d5db" }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 101,
          width: 48,
          height: 48,
          borderRadius: 9999,
          backgroundColor: "#e5e7eb",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <X size={20} />
      </motion.button>
    </motion.div>
  )
}
