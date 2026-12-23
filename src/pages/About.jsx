import { useEffect } from 'react'
import aboutData from '../data/about.json'

function useMeta(title, description) {
  useEffect(() => {
    document.title = title
    const m = document.querySelector('meta[name="description"]')
    if (m) m.setAttribute('content', description)
  }, [title, description])
}

export default function About() {
  useMeta(aboutData.meta.title, aboutData.meta.description)
  return <div dangerouslySetInnerHTML={{ __html: aboutData.mainHtml }} />
}
