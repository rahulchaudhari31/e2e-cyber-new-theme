import { Link } from 'react-router-dom'

export default function Hero({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
