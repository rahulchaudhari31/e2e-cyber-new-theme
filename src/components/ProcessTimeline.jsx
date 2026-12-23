export default function ProcessTimeline({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
