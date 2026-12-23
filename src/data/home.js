export const homeData = {
  meta: {
    title: 'e2e Cyber Solutions | Digital Experiences That Connect',
    description: 'e2e Cyber Solutions is a digital-first web development, marketing and creative agency. We build websites and digital experiences that connect, convert and grow.'
  },
  hero: {
    label: 'e2e Cyber Solutions',
    title: ['Creative', 'Chaos.'],
    accentWord: 'Chaos',
    subheading: 'Disruptive ideas and strategic execution',
    primaryCta: { label: 'View our work', to: '/services' },
    secondaryCta: { label: 'Start a project', to: '/contact' },
    metaLabel: 'Strategy \u00b7 Design \u00b7 Growth'
  },
  intro: {
    label: 'Who we are',
    headingHtml: 'A digital-first team that turns<br><span class="text-orange">bold ideas</span> into <span class="text-green">real growth.</span>',
    lead: 'e2e Cyber Solutions blends design, development and digital marketing into one connected team, so every part of your online presence works together.',
    columns: [
      'From the first concept to launch day and beyond, we build websites and digital experiences that look sharp, perform brilliantly and feel unmistakably like you.',
      'No jargon, no hand-offs that lose the plot. Just a clear process, honest collaboration and work that earns its place.'
    ],
    link: { to: '/about', label: 'More about us' }
  },
  services: {
    label: 'What we do',
    headingHtml: 'Services built to<br><span class="text-green">move you forward.</span>',
    lead: 'Strategy, craft and technology, all under one roof. Pick what you need or let us build the full picture.',
    allLink: { to: '/services', label: 'All services' },
    cards: [
      { num:'01', cls:'bento-web', to:'/web-development', link:'Explore web development', title:'Web Development', text:'Fast, reliable websites and web applications built to perform, scale and earn trust from the first click.', icon:'web' },
      { num:'02', cls:'bento-design', to:'/web-design', link:'Explore web design', title:'Web Design', text:'Bold, considered interfaces that look beautiful and feel effortless to use, on every screen.', icon:'design' },
      { num:'03', cls:'bento-marketing', to:'/digital-strategy', link:'Explore marketing', title:'Digital Marketing', text:'Smart strategy, SEO and campaigns that put you in front of the right people and turn attention into action.', icon:'marketing' },
      { num:'04', cls:'bento-management', to:'/website-management', link:'Explore management', title:'Website Management', text:'Updates, security and care that keep your site healthy, so you can focus on running your business.', icon:'management' },
      { num:'05', cls:'bento-content', to:'/content-writing', link:'Explore content', title:'Content Writing', text:'Words with purpose. Clear, human copy that tells your story and gives your audience a reason to care.', icon:'content' },
      { num:'06', cls:'bento-branding', to:'/branding', link:'Explore branding', title:'Branding', text:'Identities with a point of view \u2014 strategy, visual language and guidelines that make you unmistakable everywhere you show up.', icon:'branding', brandingArt:true }
    ]
  },
  process: {
    label: 'How we work',
    headingHtml: 'From first spark to<br><span class="text-green">lasting impact.</span>',
    lead: 'Five connected stages, one clear thread. Every step builds on the last, so nothing gets lost between idea and launch.',
    steps: [
      { num:'01', stage:'Stage one', title:'Strategy', text:'We dig into your goals, audience and market to map a clear direction before a single pixel is placed.' },
      { num:'02', stage:'Stage two', title:'Design', text:'We shape concepts, layouts and visual systems that express your brand and guide users effortlessly.' },
      { num:'03', stage:'Stage three', title:'Develop', text:'We build it clean, responsive and fast \u2014 tested across devices and ready for whatever comes next.' },
      { num:'04', stage:'Stage four', title:'Marketing', text:'We drive the right traffic with search, campaigns and analytics, then refine based on real performance.' },
      { num:'05', stage:'Stage five', title:'Creative', text:'We keep your story fresh with compelling content, graphics and visuals that stay true to your identity.' }
    ]
  },
  cta: {
    label: 'Ready when you are',
    heading: "Let's get you started",
    text: "Tell us where you want to go. We'll bring the ideas, the craft and the plan to get you there.",
    primary: { label:'Get started', to:'/contact', arrow:true },
    secondary: { label:'0121 271 0369', href:'tel:01212710369' }
  }
};
