import { projects } from '../../content/copy'

const p = projects.ft

export default function FranklinVsJpm() {
  return (
    <section className="brief" aria-labelledby="ft-h">
      <p className="kind">{p.kind}</p>
      <h3 id="ft-h">{p.title}</h3>
      <p className="summary">{p.summary}</p>
      <p className="takeaway"><b>Takeaway:</b> {p.takeaway}</p>
    </section>
  )
}
