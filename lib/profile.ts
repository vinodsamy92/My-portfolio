/**
 * Facts are taken from this repository: the current portfolio components and
 * the earlier frontend-portfolio commit. Measured results that were not written
 * down are left unknown. Fake project URLs (abc.com, href="#") are not reused.
 */

export const experience = [
  {
    year: '2023',
    role: 'Senior Software Engineer',
    company: 'Agilisium Consulting Pvt',
    focus: 'React, AWS, Python, RAG',
    note: 'Start year only. End date is not in the source notes.',
  },
  {
    year: '2022',
    role: 'Software Engineer IV',
    company: 'Photon Interactive',
    focus: 'Java, React',
    note: 'An earlier commit writes the legal name as Photon Interactive Private Limited. End date is not recorded.',
  },
  {
    year: '2019',
    role: 'Fullstack Developer',
    company: 'Intellidesign',
    focus: 'JavaScript, Node.js',
    note: 'Adobe Interactive Demo Builder, described as 2019–2021.',
  },
  {
    year: '2018',
    role: 'Software Developer',
    company: 'Parallel Reality',
    focus: 'HTML, CSS, JavaScript',
    note: 'Earliest role in the repository. Nothing before 2018 is recorded.',
  },
] as const

export const skillGroups = [
  {
    label: 'Interface',
    items: ['JavaScript', 'React', 'Redux', 'Angular', 'HTML / CSS'],
  },
  {
    label: 'Services',
    items: ['Node.js', 'Python', 'Java'],
  },
  {
    label: 'Cloud and data',
    items: ['AWS (Certified)', 'Google SDK', 'RAG', 'Pinecone / vector search'],
  },
  {
    label: 'Practice',
    items: ['Git', 'Claude Code (Certified)'],
  },
] as const

export const projects = [
  {
    number: '01',
    title: 'Walgreens ecommerce platform',
    summary:
      'Large-scale commerce for Walgreens: pharmacy ordering, product browsing, prescription management, and checkout.',
    kind: 'Web app',
    period: 'Dates not on file',
    href: '/work/walgreens-ecommerce',
  },
  {
    number: '02',
    title: 'Adobe Interactive Demo Builder',
    summary:
      'Authoring tool, mobile trigger app, and Chrome extension used to build and play Adobe product demos, including on a customer’s live site. 2019–2021.',
    kind: 'Web and mobile',
    period: '2019–2021',
    href: '/work/adobe-interactive-demo-builder',
  },
  {
    number: '03',
    title: 'Retrieval systems at Agilisium',
    summary:
      'Senior engineer role listed with React, AWS, Python, and RAG. The source notes name the stack, not a single product.',
    kind: 'Platform',
    period: '2023–',
    href: '/work/agilisium-retrieval',
  },
  {
    number: '04',
    title: 'Content protection app',
    summary:
      'Frontend that finds unlicensed video distributed on YouTube, Instagram, Spotify, and other platforms.',
    kind: 'Web app',
    period: 'Dates not on file',
    href: null,
  },
  {
    number: '05',
    title: 'Detection workspace',
    summary:
      'Workspace for tracking authorized content online: monitoring, compliance reporting, and takedown workflow.',
    kind: 'Web app',
    period: 'Dates not on file',
    href: null,
  },
] as const

export const services = [
  {
    number: '01',
    title: 'Product engineering',
    text: 'React and Next.js interfaces, from the first usable screen through the empty, error, and loading states people actually hit.',
  },
  {
    number: '02',
    title: 'APIs and the system around them',
    text: 'Node.js services, data shapes, and the unglamorous work that keeps a product up under real use. Java when the existing system is already there.',
  },
  {
    number: '03',
    title: 'Retrieval, when it belongs',
    text: 'RAG and vector search on AWS, fitted into a product that already has users. Not a demo glued to the side.',
  },
] as const

export const workingSteps = [
  {
    number: '01',
    title: 'Write the scope',
    text: 'What is in, what is out, and how we will know it is done, before the build starts.',
  },
  {
    number: '02',
    title: 'Ship a weekly increment',
    text: 'Something you can run. Decisions are written down with the diff, not saved for a slide.',
  },
  {
    number: '03',
    title: 'Leave the system clearer',
    text: 'Handover is the code, the diagram, and the list of things still open. No separate account layer.',
  },
] as const
