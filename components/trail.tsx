"use client"

import { useLayoutEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Coordinates share the original illustration's 1536 × 1024 coordinate system.
export const stops = [
  "home",
  "about",
  "experience",
  "skills",
  "education",
  "projects",
  "achievements",
  "certificates",
  "contact",
]
export const chapters = [
  "Base camp",
  "Pine forest",
  "High pass",
  "River village",
  "Sunset point",
]
export const chapterIndex = [0, 1, 2, 2, 2, 3, 3, 3, 4]
const villageRoad = [
  "Q1010 612 1068 580",
  "Q1120 540 1100 496",
  "Q1128 552 1153 568",
  "Q1240 563 1270 520",
  "Q1214 600 1311 579",
  "Q1370 554 1392 542",
]
const legs = [
  "M764 886",
  "C808 854 676 855 696 839 S630 798 580 734 S493 669 406 635 S345 581 450 560",
  "C634 529 425 509 366 483 S392 426 536 443 Q606 429 683 412",
  "Q722 405 812 420",
  "C892 432 903 386 963 403 S995 515 1040 544",
  "Q1014 554 988 596",
  villageRoad.join(" ") + " Q1330 474 1300 485",
  "C1314 529 1304 488 1252 464",
  "C1200 420 1176 370 1114 330 S1030 277 1140 289 S1193 248 1252 242 L1322 211",
]
const villages = [
  [1020, 492],
  [1078, 399],
  [1148, 460],
  [1220, 370],
  [1280, 445],
  [1368, 414],
]
const clamp = gsap.utils.clamp

function JourneyRoute() {
  return (
    <svg width="1536" height="1024" aria-hidden="true">
      <defs>
        <mask id="travel-ink">
          <path
            id="ink"
            d={legs.join(" ")}
            fill="none"
            stroke="white"
            strokeWidth="12"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        </mask>
      </defs>
      <g fill="none" strokeLinecap="round" strokeDasharray="1 10">
        <path id="road" d={legs.join(" ")} stroke="#3d240f" strokeWidth="5" />
        <path d={legs.join(" ")} stroke="#fff1ba" strokeWidth="3" />
        <path
          mask="url(#travel-ink)"
          d={legs.join(" ")}
          stroke="#cc461c"
          strokeWidth="5"
        />
      </g>
      {villageRoad.map((_, i) => (
        <path
          key={"v" + i}
          className="roadStop"
          d={legs
            .slice(0, 6)
            .concat(villageRoad.slice(0, i + 1))
            .join(" ")}
          fill="none"
        />
      ))}
      {legs.map((_, i) => (
        <path
          key={i}
          className="measure"
          d={legs.slice(0, i + 1).join(" ")}
          fill="none"
        />
      ))}
    </svg>
  )
}

export default function Trail({
  active,
  onStop,
}: {
  active: string
  onStop: (id: string) => void
}) {
  const stage = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const root = stage.current!
    const main = document.querySelector("main")!
    const sections = stops.map((id) => document.getElementById(id)!)
    const route = root.querySelector<SVGPathElement>("#road")!
    const ink = root.querySelector<SVGPathElement>("#ink")!
    const lengths = Array.from(
      root.querySelectorAll<SVGPathElement>(".measure"),
      (p) => p.getTotalLength(),
    )
    // Cache evenly spaced route samples. The walker stays on the ink line,
    // while a wider weighted window softens camera turns at switchbacks.
    const samples = Array.from({length:Math.ceil(lengths[8])+1},(_,i)=>route.getPointAtLength(i))
    const camera = samples.map((_,i)=>{
      let x=0,y=0,weight=0
      for(let offset=-120;offset<=120;offset+=4){
        const p=samples[clamp(0,samples.length-1,i+offset)]
        const k=121-Math.abs(offset)
        x+=p.x*k
        y+=p.y*k
        weight+=k
      }
      return {x:x/weight,y:y/weight}
    })
    function pointAt(points:{x:number,y:number}[],d:number){
      const index=Math.min(Math.floor(d),points.length-2)
      const a=points[index],b=points[index+1]
      return {x:a.x+(b.x-a.x)*(d-index),y:a.y+(b.y-a.y)*(d-index)}
    }
    const world = root.querySelector<HTMLElement>(".world")!
    const walker = root.querySelector<HTMLElement>(".traveller")!
    const pins = Array.from(root.querySelectorAll<HTMLElement>(".place"))
    const villageLengths = Array.from(
      root.querySelectorAll<SVGPathElement>(".roadStop"),
      (p) => p.getTotalLength(),
    )
    const markers = Array.from(
      root.querySelectorAll<HTMLElement>(".villagePin"),
    )
    const locations = [0, 1, 2, 5, 8].map((i) =>
      route.getPointAtLength(lengths[i]),
    )
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const rest = gsap.delayedCall(.12,()=>walker.classList.remove("walking")).pause()
    let rebuild = 0
    let ctx: gsap.Context
    function build() {
      ctx?.revert()
      ctx = gsap.context(() => {
        const w = root.clientWidth,
          h = root.clientHeight,
          small = w <= 850
        const inset = parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        )
        const max = Math.max(1, main.offsetHeight - innerHeight)
        const times = sections.map((s) =>
          clamp(0, max, s.getBoundingClientRect().top + scrollY - inset),
        )
        const state = { distance: 0, zoom: 1, chapter: 0, stop: 0 }
        let last = -1,
          previous = 0,
          face = 1
        const render = () => {
          const n = state.stop
          if (last !== n) {
            last = n
            onStop(stops[n])
          }
          const d = reduced.matches
            ? [lengths[n], ...(n === 5 ? villageLengths : [])].reduce(
                (best, v) =>
                  Math.abs(v - state.distance) < Math.abs(best - state.distance)
                    ? v
                    : best,
              )
            : state.distance
          const pt = pointAt(samples,d)
          const focus=pointAt(camera,d)
          const opening = clamp(0, 1, 1 - state.chapter)
          const village = clamp(0, 1, 1 - Math.abs(5 - state.chapter))
          const base = Math.max(w / 1536, h / 1024)
          const mobileZoom = Math.max(base, w / 850) * (1 + state.zoom * 0.14)
          const scale = small
            ? Math.max(
                base,
                mobileZoom +
                  (Math.min(mobileZoom, h / 414) - mobileZoom) * village,
              )
            : Math.max(
                base,
                (w / 1536) * (reduced.matches ? 1.55 : state.zoom),
                (w * (0.61 - 0.1 * opening)) / focus.x,
              )
          const target = focus.x + (1190 - focus.x) * village * 0.78
          const tx = clamp(
            w - 1536 * scale,
            0,
            w * (small ? 0.5 : 0.72 - 0.19 * opening + 0.045 * village) -
              target * scale,
          )
          const ty = clamp(
            h - 1024 * scale,
            0,
            h * (small ? 0.66 : 0.57 + 0.28 * opening) -
              focus.y * scale +
              (focus.y - 558) * village * 0.7 * scale,
          )
          world.style.transform =
            "translate3d(" + tx + "px," + ty + "px,0) scale(" + scale + ")"
          const position = (el: HTMLElement, x: number, y: number) => {
            el.style.transform =
              "translate3d(" +
              (tx + x * scale) +
              "px," +
              (ty + y * scale) +
              "px,0)"
          }
          position(walker, pt.x, pt.y)
          pins.forEach((el, i) => {
            const p = locations[i]
            const sx = tx + p.x * scale,
              sy = ty + p.y * scale
            const visible =
              sx > (small ? 18 : w * 0.52) &&
              sx < w - 14 &&
              sy > (small ? 10 : 95) &&
              sy < h - 32 &&
              n !== 5
            el.style.visibility = visible ? "visible" : "hidden"
            el.style.opacity = visible ? "1" : "0"
            el.classList.toggle("flip", sx > w - 155)
            position(el, p.x, p.y)
          })
          markers.forEach((el, i) => {
            const [x, y] = villages[i]
            const px = clamp(small ? 20 : w * 0.54, w - 23, tx + x * scale)
            const py = clamp(small ? 36 : 128, h - 56, ty + y * scale)
            el.style.transform = "translate3d(" + px + "px," + py + "px,0)"
            el.classList.toggle("arrived", Math.abs(d - villageLengths[i]) < 1)
          })
          if (!reduced.matches && Math.abs(d-previous)>.08) {
            const dir = Math.sign(d-previous)
            const ahead = pointAt(samples,clamp(0,lengths[8],d+dir*15))
            if(Math.abs(ahead.x-pt.x)>3) face=Math.sign(ahead.x-pt.x)
            previous=d
            walker.classList.add("walking")
            rest.restart(true)
            walker.style.setProperty("--face",String(face))
          }
          ink.style.strokeDashoffset = String(1 - d / lengths[8])
          root.style.setProperty(
            "--dusk",
            String(clamp(0, 1, state.chapter - 7)),
          )
          root.style.setProperty("--drift", -d * 0.09 + "px")
        }
        const tl = gsap.timeline({ paused: true, onUpdate: render })
        const zoom = [1.06, 2.32, 1.64, 1.55, 1.52, 1.42, 1.57, 1.54, 1.48]
        state.zoom = zoom[0]
        sections.forEach((s, i) => {
          if (!i) return
          let start = times[i - 1]
          if (i === 6) {
            const cards = main.querySelectorAll<HTMLElement>("[id^=discovery-]")
            cards.forEach((card) => {
              const arrival = card.getBoundingClientRect().top + scrollY - inset
              const travel = Math.max(0,arrival-start)
              const id = Number(card.id.split("-")[1])
              tl.to(
                state,
                {
                  distance: villageLengths[id],
                  duration: travel,
                  ease: "none",
                },
                arrival - travel,
              )
              start = arrival
            })
          }
          const duration = Math.max(0,times[i] - start)
          const fade = Math.min(innerHeight*.75,duration)
          tl.to(
            state,
            {
              distance: lengths[i],
              zoom: zoom[i],
              chapter: i,
              duration,
              ease: "none",
            },
            times[i] - duration,
          )
          tl.set(state,{stop:i},times[i]-fade*.48)
          if (!reduced.matches) {
            tl.fromTo(
              s,
              { opacity: 0 },
              { opacity: 1, duration: fade * 0.54, ease: "power1.out" },
              times[i] - fade * 0.6,
            )
            tl.fromTo(
              sections[i - 1],
              { opacity: 1 },
              { opacity: 0, duration: fade * 0.42, immediateRender: false },
              times[i] - fade * 0.42,
            )
          }
        })
        tl.to(state, { duration: max - times[8], ease: "none" }, times[8])
        tl.time(clamp(0,max,scrollY),true)
        previous=state.distance
        render()
        ScrollTrigger.create({
          trigger: main,
          start: "top top",
          end: () => "+=" + max,
          pin: root,
          pinSpacing: false,
          animation: tl,
          scrub: reduced.matches ? true : 0.48,
          anticipatePin: 1,
          onUpdate: (self) =>
            document.documentElement.style.setProperty(
              "--progress",
              String(self.progress),
            ),
        })
      })
    }
    const schedule = () => {
      cancelAnimationFrame(rebuild)
      rebuild = requestAnimationFrame(build)
    }
    build()
    const observer = new ResizeObserver(schedule)
    observer.observe(main)
    const changes = new MutationObserver(schedule)
    changes.observe(sections[5], { childList: true, subtree: true })
    reduced.addEventListener("change", schedule)
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(rebuild)
      reduced.removeEventListener("change", schedule)
      window.removeEventListener("resize", schedule)
      observer.disconnect()
      changes.disconnect()
      rest.kill()
      ctx.revert()
    }
  }, [onStop])

  return (
    <div ref={stage} className="stage" data-stop={active}>
      <div className="world">
        <img
          src="/assets/atlas.webp"
          width="1536"
          height="1024"
          alt=""
          fetchPriority="high"
        />
        <JourneyRoute />
      </div>
      <div className="light" />
      <div className="mist" />
      {[0, 1, 2, 5, 8].map((i, j) => (
        <div className="place" key={i}>
          <a href={"#" + stops[i]} aria-label={chapters[j]}>
            <span>{chapters[j]}</span>
          </a>
        </div>
      ))}
      {villages.map((_, i) => (
        <div className="villagePin" key={i}>
          <button
            aria-label={"Explore project " + (i + 1)}
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("visit-project", { detail: i }),
              )
            }
          >
            {i + 1}
          </button>
        </div>
      ))}
      <div className="traveller" aria-hidden="true" />
    </div>
  )
}
