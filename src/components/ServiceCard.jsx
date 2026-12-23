export default function ServiceCard({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
