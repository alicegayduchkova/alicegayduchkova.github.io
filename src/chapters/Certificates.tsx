import { certs } from '../content/copy'

export default function Certificates() {
  return (
    <section className="chapter certs" id="certs" aria-labelledby="certs-h">
      <header className="certs-head"><h2 id="certs-h">{certs.title}</h2></header>
      <ul className="cert-list">
        {certs.list.map((c) => (
          <li className="cert-row" key={c.title}>
            <h3>{c.title}</h3>
            <p>{c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
