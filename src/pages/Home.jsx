import { useEffect } from 'react'
import homeSections from '../data/homeSections.json'
import Hero from '../components/Hero.jsx'
import ProcessTimeline from '../components/ProcessTimeline.jsx'
import CTA from '../components/CTA.jsx'

const meta = {
  title: 'e2e Cyber Solutions | Web Development, Marketing & Creative Agency in Birmingham',
  description: 'e2e Cyber Solutions is a digital-first web development, marketing and creative agency based in Birmingham, UK.'
}

function useMeta() {
  useEffect(() => {
    document.title = meta.title
    const m = document.querySelector('meta[name=\"description\"]')
    if (m) m.setAttribute('content', meta.description)
  }, [])
}

export default function Home() {
  useMeta()
  return (
    <>
      <Hero html={homeSections.hero} />
      <div dangerouslySetInnerHTML={{ __html: homeSections.intro }} />
      <div dangerouslySetInnerHTML={{ __html: homeSections.servicesFull }} />
      <div dangerouslySetInnerHTML={{ __html: homeSections.stats }} />
      <div dangerouslySetInnerHTML={{ __html: homeSections.why }} />
      <div dangerouslySetInnerHTML={{ __html: homeSections.work }} />
      <div dangerouslySetInnerHTML={{ __html: homeSections.faq }} />
      <ProcessTimeline html={homeSections.process} />
      <CTA html={homeSections.cta} />
    </>
  )
}
