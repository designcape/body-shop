import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function Footer() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter signup
    console.log("Subscribe:", email)
    setEmail("")
  }

  return (
    <footer
      style={{
        backgroundColor: "#000",
        color: "#fff",
        padding: "80px 32px",
        position: "relative",
        zIndex: 20,
      }}
    >
      <div
        style={{
          maxWidth: 448,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Logo - Diamond with circles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            marginBottom: 32,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Diamond shape */}
            <path
              d="M24 4L44 24L24 44L4 24L24 4Z"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
            {/* Center circle */}
            <circle
              cx="24"
              cy="24"
              r="6"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
            {/* Left dot */}
            <circle cx="14" cy="24" r="3" fill="white" />
            {/* Right dot */}
            <circle cx="34" cy="24" r="3" fill="white" />
          </svg>
        </motion.div>

        {/* Email Input */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 32,
            maxWidth: 320,
            margin: "0 auto 32px",
          }}
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 9999,
              border: "none",
              fontSize: 14,
              outline: "none",
              fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          />
          <motion.button
            type="submit"
            whileHover={{ backgroundColor: "#e5e5e5" }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "12px 16px",
              backgroundColor: "#fff",
              borderRadius: 9999,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowRight size={16} color="#000" />
          </motion.button>
        </motion.form>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 8,
            fontSize: 14,
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          <a
            href="#"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Instagram
          </a>
          <span>,</span>
          <a
            href="#"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            X/Twitter
          </a>
          <span>,</span>
          <a
            href="#"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            YouTube
          </a>
        </motion.div>
      </div>
    </footer>
  )
}
