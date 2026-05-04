import { Button, Heading } from "@medusajs/ui"

const Hero = () => {
  return (
    <div className="relative h-[75vh] w-full overflow-hidden border-b border-ui-border-base bg-gradient-to-br from-cyan-100 via-white to-orange-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.16),_transparent_35%)]" />
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-6 text-center small:p-32">
        <span className="rounded-full border border-black/10 bg-white/70 px-4 py-1 text-sm font-medium uppercase tracking-[0.3em] text-black shadow-sm backdrop-blur">
          Custom Railway Deploy Check
        </span>
        <span className="max-w-4xl">
          <Heading
            level="h1"
            className="text-4xl font-semibold leading-tight text-slate-900 small:text-5xl"
          >
            This Medusa storefront has been customized successfully.
          </Heading>
          <Heading
            level="h2"
            className="mx-auto mt-4 max-w-2xl text-xl font-normal leading-8 text-slate-700 small:text-2xl"
          >
            If you can see this new gradient hero, updated message, and call-to-action button, your Railway CD pipeline is working.
          </Heading>
        </span>
        <a
          href="https://funkyton.com/medusajs-2-0-is-finally-here/"
          target="_blank"
          rel="noreferrer"
        >
          <Button className="bg-slate-900 text-white hover:bg-slate-700">
            Open the customization tutorial
          </Button>
        </a>
      </div>
    </div>
  )
}

export default Hero
