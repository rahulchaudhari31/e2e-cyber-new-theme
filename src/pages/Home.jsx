import { useEffect } from 'react'
import homeSections from '../data/homeSections.json'
import Hero from '../components/Hero.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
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
      <section className="home-services" id="services">
        <div className="container">
          <div dangerouslySetInnerHTML={{ __html: homeSections.servicesHeader }} />
          <div className="bento-grid">
            {homeSections.serviceCards.map((c, i) => <ServiceCard key={i} html={c} />)}
          </div>
        </div>
      </section>
      <ProcessTimeline html={homeSections.process} />
      <CTA html={homeSections.cta} />
    </>
  )
}
