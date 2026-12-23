import { useEffect } from 'react'

function useMeta(title, description) {
  useEffect(() => {
    document.title = title
    const m = document.querySelector('meta[name="description"]')
    if (m) m.setAttribute('content', description)
  }, [title, description])
}

export default function ServiceDetail({ page }) {
  useMeta(page.meta.title, page.meta.description)
  return <div dangerouslySetInnerHTML={{ __html: page.mainHtml }} />
}
