import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Navigation from "./Navigation"
import GridView from "./GridView"
import FilterModal from "./FilterModal"
import Footer from "./Footer"

interface Project {
  id: string
  title: string
  year: string
  image: string
  description: string
}

interface Props {
  projects: Project[]
}

export default function BodyShop({ projects }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showGrid, setShowGrid] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  // Track scroll position and update current project
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const newIndex = Math.round(window.scrollY / windowHeight)
      setCurrentIndex(Math.min(newIndex, projects.length - 1))
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [projects.length])

  const openGrid = () => {
    setScrollY(window.scrollY)
    setShowGrid(true)
  }

  const closeGrid = () => {
    setShowGrid(false)
    setTimeout(() => {
      window.scrollTo({ top: scrollY, behavior: "instant" })
    }, 0)
  }

  const scrollToProject = (index: number) => {
    window.scrollTo({
      top: index * window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Project Sections - Fullscreen scroll */}
      {projects.map((project, index) => (
        <section
          key={project.id}
          id={`project-${index}`}
          style={{
            width: "100%",
            height: "100vh",
            position: "relative",
            backgroundColor: "#f5f5f5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </section>
      ))}

      {/* Footer */}
      <Footer />

      {/* Fixed Navigation */}
      <Navigation
        currentProject={projects[currentIndex]}
        onOpenGrid={openGrid}
        onOpenFilter={() => setShowFilter(true)}
      />

      {/* Modals */}
      <AnimatePresence>
        {showGrid && (
          <GridView
            projects={projects}
            onClose={closeGrid}
            onSelectProject={(index) => {
              closeGrid()
              setTimeout(() => scrollToProject(index), 100)
            }}
          />
        )}
        {showFilter && (
          <FilterModal onClose={() => setShowFilter(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}
