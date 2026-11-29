import Erie from './projects/Erie'
import FranklinVsJpm from './projects/FranklinVsJpm'
import TimeHorizon from './projects/TimeHorizon'
import { projects } from '../content/copy'

export function ProjectsHead() {
  return <header className="projects-head"><h2>{projects.title}</h2><p>{projects.intro}</p></header>
}
/** The project scenes in order. The page mounts them one at a time so no single task blocks the main thread for long. */
export const projectParts = [ProjectsHead, Erie, FranklinVsJpm, TimeHorizon]
