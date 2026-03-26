import BodyShop from "../components/BodyShop"
import { projects } from "../data/projects"
import "../styles/globals.css"

export default function Home() {
  return <BodyShop projects={projects} />
}
