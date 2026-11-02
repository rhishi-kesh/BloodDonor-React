export function PageHeading({ kicker, title, text }) {
  return <div className="page-heading"><span className="section-kicker">{kicker}</span><h1>{title}</h1><p>{text}</p></div>
}
