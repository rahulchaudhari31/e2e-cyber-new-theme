import { useEffect } from 'react'
import servicesData from '../data/services.json'

function useMeta(title, description) {
  useEffect(() => {
    document.title = title
    const m = document.querySelector('meta[name="description"]')
    if (m) m.setAttribute('content', description)
  }, [title, description])
}

export default function Services() {
  useMeta(servicesData.meta.title, servicesData.meta.description)
  return <div dangerouslySetInnerHTML={{ __html: servicesData.mainHtml }} />
}
