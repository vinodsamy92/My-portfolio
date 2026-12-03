type NodeSpec = {
  id: string
  x: number
  y: number
  w: number
  h: number
  title: string
  sub: string
  tick?: boolean
}

type EdgeSpec = { d: string; delay?: string }

function Figure({
  nodes,
  edges,
  height = 400,
}: {
  nodes: NodeSpec[]
  edges: EdgeSpec[]
  height?: number
}) {
  return (
    <svg className="diagram" viewBox={`0 0 640 ${height}`} aria-hidden="true">
      {edges.map((edge) => (
        <path
          key={edge.d}
          className={edge.delay ? `stroke ${edge.delay}` : 'stroke'}
          pathLength={1}
          d={edge.d}
        />
      ))}
      {nodes.map((node) => (
        <g key={node.id}>
          <rect className="node" x={node.x} y={node.y} width={node.w} height={node.h} />
          {node.tick ? (
            <rect className="tick" x={node.x + node.w - 8} y={node.y} width={8} height={8} />
          ) : null}
          <text x={node.x + node.w / 2} y={node.y + 32} textAnchor="middle">
            {node.title}
          </text>
          <text className="sub" x={node.x + node.w / 2} y={node.y + 52} textAnchor="middle">
            {node.sub}
          </text>
        </g>
      ))}
    </svg>
  )
}

const figures = {
  system: {
    fig: '01',
    title: 'A system I will maintain',
    caption:
      'Browser or mobile client, a React interface, a Node.js API, data, AWS, and retrieval only when the product needs it. The corner marks sit on the interface and the API, which is where most of the work sits.',
    nodes: [
      { id: 'client', x: 24, y: 28, w: 160, h: 78, title: 'Client', sub: 'Browser / mobile' },
      { id: 'ui', x: 230, y: 28, w: 170, h: 78, title: 'Interface', sub: 'React', tick: true },
      { id: 'api', x: 446, y: 28, w: 170, h: 78, title: 'API', sub: 'Node.js', tick: true },
      { id: 'cloud', x: 230, y: 168, w: 170, h: 78, title: 'Cloud', sub: 'AWS' },
      { id: 'data', x: 446, y: 168, w: 170, h: 78, title: 'Data', sub: 'Stores and jobs' },
      {
        id: 'rag',
        x: 24,
        y: 292,
        w: 250,
        h: 78,
        title: 'Retrieval',
        sub: 'Only when it belongs',
      },
    ] satisfies NodeSpec[],
    edges: [
      { d: 'M184 67 H230' },
      { d: 'M400 67 H446', delay: 'stroke-d1' },
      { d: 'M315 106 V168', delay: 'stroke-d2' },
      { d: 'M531 106 V168', delay: 'stroke-d2' },
      { d: 'M230 207 H190 V331 H274', delay: 'stroke-d3' },
    ] satisfies EdgeSpec[],
  },
  walgreens: {
    fig: '02',
    title: 'Walgreens product surface',
    caption:
      'Product surface named in the existing notes: storefront, catalog browsing, pharmacy and prescriptions, checkout, and an order record. Internal service boundaries are not documented. [detail TBD]',
    nodes: [
      { id: 'store', x: 220, y: 20, w: 200, h: 72, title: 'Storefront', sub: 'Customer entry' },
      { id: 'catalog', x: 24, y: 156, w: 176, h: 72, title: 'Catalog', sub: 'Browse products' },
      { id: 'pharmacy', x: 232, y: 156, w: 176, h: 72, title: 'Pharmacy', sub: 'Prescriptions' },
      { id: 'checkout', x: 440, y: 156, w: 176, h: 72, title: 'Checkout', sub: 'Place the order' },
      {
        id: 'order',
        x: 196,
        y: 292,
        w: 248,
        h: 72,
        title: 'Order record',
        sub: 'What was asked for',
      },
    ] satisfies NodeSpec[],
    edges: [
      { d: 'M320 92 V128' },
      { d: 'M112 128 H528', delay: 'stroke-d1' },
      { d: 'M112 128 V156', delay: 'stroke-d2' },
      { d: 'M320 128 V156', delay: 'stroke-d2' },
      { d: 'M528 128 V156', delay: 'stroke-d2' },
      { d: 'M320 228 V292', delay: 'stroke-d3' },
    ] satisfies EdgeSpec[],
  },
  idb: {
    fig: '03',
    title: 'Adobe IDB surfaces',
    caption:
      'Read from the project notes. The builder authors a demo. A mobile trigger app and a Chrome extension play it, and the extension runs on a potential customer’s live site. A sync channel is described, not specified. [detail TBD]',
    nodes: [
      { id: 'builder', x: 28, y: 28, w: 190, h: 78, title: 'Demo builder', sub: 'Author the demo' },
      { id: 'model', x: 268, y: 28, w: 170, h: 78, title: 'Demo model', sub: 'Shared definition' },
      { id: 'trigger', x: 28, y: 176, w: 190, h: 78, title: 'Trigger app', sub: 'Mobile playback' },
      {
        id: 'ext',
        x: 252,
        y: 176,
        w: 196,
        h: 78,
        title: 'Chrome extension',
        sub: 'Called the core',
      },
      { id: 'site', x: 470, y: 176, w: 146, h: 78, title: 'Live site', sub: 'Customer page' },
    ] satisfies NodeSpec[],
    edges: [
      { d: 'M218 67 H268' },
      { d: 'M353 106 V140 H123 V176', delay: 'stroke-d1' },
      { d: 'M353 140 H350 V176', delay: 'stroke-d2' },
      { d: 'M448 215 H470', delay: 'stroke-d3' },
    ] satisfies EdgeSpec[],
  },
  rag: {
    fig: '04',
    title: 'Retrieval stack, illustrated',
    caption:
      'Illustration of the stack named on the role: React, AWS, Python, RAG, and vector search listed among skills. This is not a diagram of a specific Agilisium system. [detail TBD]',
    nodes: [
      { id: 'sources', x: 20, y: 36, w: 140, h: 74, title: 'Sources', sub: 'Documents' },
      { id: 'ingest', x: 186, y: 36, w: 130, h: 74, title: 'Ingest', sub: 'Python' },
      { id: 'embed', x: 342, y: 36, w: 140, h: 74, title: 'Embeddings', sub: 'Vectors' },
      { id: 'index', x: 506, y: 36, w: 114, h: 74, title: 'Index', sub: 'Vector store' },
      { id: 'retrieve', x: 186, y: 200, w: 180, h: 74, title: 'Retrieve', sub: 'On AWS' },
      { id: 'ui', x: 412, y: 200, w: 190, h: 74, title: 'Product UI', sub: 'React', tick: true },
    ] satisfies NodeSpec[],
    edges: [
      { d: 'M160 73 H186' },
      { d: 'M316 73 H342', delay: 'stroke-d1' },
      { d: 'M482 73 H506', delay: 'stroke-d2' },
      { d: 'M563 110 V168 H276 V200', delay: 'stroke-d3' },
      { d: 'M366 237 H412', delay: 'stroke-d4' },
    ] satisfies EdgeSpec[],
  },
  protect: {
    fig: '05',
    title: 'Content protection surface',
    caption:
      'Product surface from the notes: a frontend that finds unlicensed video on large platforms. Internal services are not described. [detail TBD]',
    nodes: [
      {
        id: 'platforms',
        x: 24,
        y: 48,
        w: 180,
        h: 74,
        title: 'Platforms',
        sub: 'YouTube and others',
      },
      { id: 'find', x: 250, y: 48, w: 160, h: 74, title: 'Find', sub: 'Unlicensed video' },
      { id: 'ui', x: 450, y: 48, w: 160, h: 74, title: 'Frontend', sub: 'Review' },
    ] satisfies NodeSpec[],
    edges: [{ d: 'M204 85 H250' }, { d: 'M410 85 H450', delay: 'stroke-d1' }] satisfies EdgeSpec[],
  },
  detect: {
    fig: '06',
    title: 'Detection workspace surface',
    caption:
      'Product surface from the notes: monitoring, compliance reporting, and takedown workflow. Service boundaries are not recorded. [detail TBD]',
    nodes: [
      { id: 'watch', x: 24, y: 40, w: 170, h: 74, title: 'Monitor', sub: 'Authorized content' },
      { id: 'report', x: 236, y: 40, w: 170, h: 74, title: 'Report', sub: 'Compliance' },
      { id: 'down', x: 446, y: 40, w: 170, h: 74, title: 'Takedown', sub: 'Workflow' },
    ] satisfies NodeSpec[],
    edges: [{ d: 'M194 77 H236' }, { d: 'M406 77 H446', delay: 'stroke-d1' }] satisfies EdgeSpec[],
  },
} as const

export type DiagramId = keyof typeof figures

export function ArchitectureDiagram({ id }: { id: DiagramId }) {
  const figure = figures[id]
  return (
    <figure className="border border-line bg-paper">
      <Figure nodes={[...figure.nodes]} edges={[...figure.edges]} />
      <figcaption className="grid gap-2 border-t border-line px-4 py-3 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-baseline">
        <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
          Fig. {figure.fig}
        </span>
        <span>
          <span className="font-display text-lg tracking-tight text-ink">{figure.title}. </span>
          <span className="text-sm leading-relaxed text-muted">{figure.caption}</span>
        </span>
      </figcaption>
    </figure>
  )
}
