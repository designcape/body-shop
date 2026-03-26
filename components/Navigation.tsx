import { motion } from "framer-motion"
import { Search, Menu, Grid3X3, ChevronUp, ChevronDown } from "lucide-react"

interface Project {
  id: string
  title: string
}

interface Props {
  currentProject: Project
  onOpenGrid: () => void
  onOpenFilter: () => void
}

export default function Navigation({
  currentProject,
  onOpenGrid,
  onOpenFilter,
}: Props) {
  const scrollUp = () => {
    window.scrollBy({ top: -window.innerHeight, behavior: "smooth" })
  }

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" })
  }

  return (
    <>
      {/* Top Left - Project Name & Search */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          position: "fixed",
          top: 24,
          left: 24,
          zIndex: 50,
          display: "flex",
          gap: 12,
          alignItems: "center",
        }}
      >
        <motion.span
          key={currentProject?.title}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            padding: "8px 16px",
            backgroundColor: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(8px)",
            borderRadius: 9999,
            fontSize: 14,
            fontWeight: 500,
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          {currentProject?.title || "Loading..."}
        </motion.span>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: 8,
            backgroundColor: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(8px)",
            borderRadius: 9999,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Search size={16} />
        </motion.button>
      </motion.div>

      {/* Bottom Center - Body/Shop Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          position: "fixed",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          display: "flex",
          gap: 4,
          padding: 4,
          backgroundColor: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(8px)",
          borderRadius: 9999,
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <TabButton active>Body</TabButton>
        <TabButton>Shop</TabButton>
      </motion.div>

      {/* Bottom Left - Scroll Arrows */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          position: "fixed",
          bottom: 24,
          left: 24,
          zIndex: 50,
        }}
      >
        <motion.button
          onClick={onOpenFilter}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: 8,
            backgroundColor: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(8px)",
            borderRadius: 9999,
            border: "none",
            cursor: "pointer",
          }}
        >
          <ChevronUp size={16} onClick={(e) => { e.stopPropagation(); scrollUp() }} />
          <ChevronDown size={16} onClick={(e) => { e.stopPropagation(); scrollDown() }} />
        </motion.button>
      </motion.div>

      {/* Bottom Right - Icons */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Help icon */}
        <motion.button
          whileHover={{ opacity: 0.7 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 18,
            color: "#374151",
            padding: 0,
          }}
        >
          ?
        </motion.button>

        {/* Menu icon */}
        <motion.button
          whileHover={{ opacity: 0.7 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            color: "#374151",
          }}
        >
          <Menu size={20} />
        </motion.button>

        {/* Grid icon */}
        <motion.button
          onClick={onOpenGrid}
          whileHover={{ opacity: 0.7 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            color: "#374151",
          }}
        >
          <Grid3X3 size={20} />
        </motion.button>
      </motion.div>
    </>
  )
}

function TabButton({
  children,
  active,
}: {
  children: string
  active?: boolean
}) {
  return (
    <motion.button
      whileHover={!active ? { backgroundColor: "rgba(0,0,0,0.05)" } : {}}
      whileTap={{ scale: 0.95 }}
      style={{
        padding: "8px 16px",
        borderRadius: 9999,
        fontSize: 14,
        fontWeight: 500,
        border: "none",
        cursor: "pointer",
        backgroundColor: active ? "#000" : "transparent",
        color: active ? "#fff" : "#000",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {children}
    </motion.button>
  )
}
