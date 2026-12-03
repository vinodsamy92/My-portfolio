import Image from 'next/image'
import portrait from '@/src/assets/vinoth.png'
import { ArchitectureDiagram } from '@/components/diagrams'
import { CAREER_START, experienceLabel } from '@/lib/years'

export function Hero() {
  const years = experienceLabel(new Date())
  return (
    <div
      id="top"
      className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
    >
      <div className="flex flex-col border border-line bg-sheet px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
          Sheet 00 · Cover · Rev A
        </p>
        <h1 className="mt-6 max-w-full font-display text-[clamp(2.7rem,4.6vw,4.35rem)] leading-[0.9] font-medium tracking-[-0.03em] text-ink">
          Vinoth
          <br />
          Periyasamy
        </h1>
        <p className="mt-6 font-mono text-sm tracking-[0.14em] text-ink uppercase">
          Senior · {years}
        </p>
        <p className="mt-2 max-w-[42ch] text-sm text-muted">
          Counted from {CAREER_START.year}. The month is not on file, so this uses January, the
          earliest reading of that year.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-start">
          <figure className="w-[7.5rem] border border-line bg-[#121826]">
            <Image
              src={portrait}
              alt="Vinoth Periyasamy, a man with short dark hair and a light beard, wearing a blue and red checked shirt, looking toward the camera"
              width={346}
              height={462}
              priority
              sizes="120px"
              className="h-36 w-full object-cover object-[center_18%]"
            />
            <figcaption className="border-t border-line bg-sheet px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
              Fig. 00
            </figcaption>
          </figure>
          <div className="max-w-[62ch] text-base leading-relaxed text-ink">
            <p>
              I build the interface and the service behind it,{' '}
              <span className="marker">React and Node.js</span>, for products that already have
              users.
            </p>
            <p className="mt-3 text-muted">
              Since 2018 that has included Adobe’s interactive demo tools, a Walgreens commerce
              platform, and retrieval work on AWS. I also take freelance clients.
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="#work">
            Open the register
          </a>
          <a className="btn" href="#contact">
            Discuss a project
          </a>
          <a className="btn" href="/resume.pdf">
            Résumé
          </a>
        </div>
      </div>
      <div className="draw-on-load border border-line bg-sheet">
        <ArchitectureDiagram id="system" />
      </div>
    </div>
  )
}
