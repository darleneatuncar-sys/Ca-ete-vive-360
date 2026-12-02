import { useEffect, useRef } from 'react'
import AccordionGallery from './AccordionGallery'
import RatingStars from './RatingStars'

const destinos = [
  {
    image: '/images/destinos/Lunahuana.jpg',
    label: 'Lunahuaná',
    description: 'Aventura, río y bodegas para una escapada que se siente viva.',
  },
  {
    image: '/images/destinos/cerro%20azul.jpg',
    label: 'Cerro Azul',
    description: 'Olas, gastronomía marina y atardeceres frente al muelle.',
  },
  {
    image: '/images/destinos/Asia.jpg',
    label: 'Asia',
    description: 'Playa, sabores y una pausa perfecta junto al mar.',
  },
  {
    image: '/images/destinos/Chilca.jpg',
    label: 'Chilca',
    description: 'Paisajes y bienestar para desconectarte de la rutina.',
  },
]

export default function LandingIntro({ onSelectTab }) {
  const seccionRef = useRef(null)

  useEffect(() => {
    const items = seccionRef.current?.querySelectorAll('.reveal-item')
    if (!items?.length) return

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="border-b border-[#c5ded6] bg-[#e8f3ef] text-[#174b4d]">
      <section
        ref={seccionRef}
        aria-labelledby="canete-section-title"
        className="relative overflow-hidden bg-canete-ground px-6 py-20 font-marketing text-canete-ink sm:px-10 sm:py-24 lg:px-16 lg:py-32"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] text-canete-teal opacity-[0.035]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <path
            d="M420 40C350 90 340 175 265 215C190 255 125 230 70 300C25 357 45 430 95 470"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M460 75C385 125 375 215 295 255C215 295 155 270 100 340C55 397 75 460 125 495"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M495 115C420 165 410 255 325 295C245 335 190 315 135 385"
            stroke="currentColor"
            strokeWidth="0.9"
          />
        </svg>

        <div className="relative mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <header className="lg:sticky lg:top-16 lg:col-span-5">
              <div className="mb-6 h-[2px] w-10 bg-canete-accent"></div>
              <h2
                id="canete-section-title"
                className="text-balance font-editorial text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-canete-teal sm:text-4xl lg:text-[2.9rem]"
              >
                Tu próxima aventura empieza en Cañete
              </h2>
              <p className="mt-5 max-w-sm text-pretty text-base leading-relaxed text-canete-muted sm:text-[1.0625rem]">
                Todo lo que necesitas para elegir una escapada que se sienta hecha para ti.
              </p>
            </header>

            <div className="border-t border-canete-teal/15 lg:col-span-7">
              <article className="editorial-block reveal-item -mx-4 rounded-sm px-4 py-9 transition-colors duration-500 hover:bg-canete-mist/55 sm:-mx-6 sm:px-6 sm:py-11">
                <div className="grid grid-cols-1 items-baseline gap-4 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-5">
                    <div className="editorial-rule mb-3.5 h-[1.5px] w-6 bg-canete-accent"></div>
                    <h3 className="text-balance font-editorial text-2xl font-normal leading-[1.2] tracking-[-0.015em] text-canete-teal sm:text-[1.65rem]">
                      Destinos que sí inspiran
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-pretty text-base leading-relaxed text-canete-muted">
                      Del río a la costa, encuentra lugares que valen el viaje.
                    </p>
                    <p className="mt-4 text-xs font-medium uppercase tracking-[0.06em] text-canete-accent sm:text-[0.8125rem]">
                      Aventura · Naturaleza
                    </p>
                  </div>
                </div>
              </article>

              <article className="editorial-block reveal-item -mx-4 rounded-sm border-t border-canete-teal/15 px-4 py-9 transition-colors duration-500 hover:bg-canete-mist/55 sm:-mx-6 sm:px-6 sm:py-11">
                <div className="grid grid-cols-1 items-baseline gap-4 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-5">
                    <div className="editorial-rule mb-3.5 h-[1.5px] w-6 bg-canete-accent"></div>
                    <h3 className="text-balance font-editorial text-2xl font-normal leading-[1.2] tracking-[-0.015em] text-canete-teal sm:text-[1.65rem]">
                      Tu ruta, a tu ritmo
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-pretty text-base leading-relaxed text-canete-muted">
                      Combina tus paradas favoritas y aprovecha mejor cada día.
                    </p>
                    <p className="mt-4 text-xs font-medium uppercase tracking-[0.06em] text-canete-accent sm:text-[0.8125rem]">
                      Tiempos reales · Tu itinerario
                    </p>
                  </div>
                </div>
              </article>

              <article className="editorial-block reveal-item -mx-4 rounded-sm border-t border-canete-teal/15 px-4 py-9 transition-colors duration-500 hover:bg-canete-mist/55 sm:-mx-6 sm:px-6 sm:py-11">
                <div className="grid grid-cols-1 items-baseline gap-4 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-5">
                    <div className="editorial-rule mb-3.5 h-[1.5px] w-6 bg-canete-accent"></div>
                    <h3 className="text-balance font-editorial text-2xl font-normal leading-[1.2] tracking-[-0.015em] text-canete-teal sm:text-[1.65rem]">
                      Estadías y tours cerca de ti
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-pretty text-base leading-relaxed text-canete-muted">
                      Planea dónde comer, descansar y vivir una experiencia completa.
                    </p>
                    <p className="mt-4 text-xs font-medium uppercase tracking-[0.06em] text-canete-accent sm:text-[0.8125rem]">
                      Hospedaje · Tours locales
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-14">
        <section className="mt-16 border-t border-[#c5ded6] pt-14">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#174b4d] sm:text-4xl">
              Tu siguiente destino
            </h2>
            <p className="mt-3 leading-7 text-[#365e5b]">
              Explora las postales de Cañete y deja que cada imagen te acerque a tu próxima escapada.
            </p>
          </div>
          <div className="mt-7">
            <AccordionGallery
              items={destinos}
              defaultIndex={2}
              trigger="hover"
              accentColor="#ffffff"
              overlayColor="#060010"
              textColor="#ffffff"
              grayscale
              showLabels
              duration={0.6}
              ease="power3.out"
              parallax={0.5}
              tilt={8}
              stagger={0.06}
              height={460}
              gap={10}
              radius={16}
              orientation="horizontal"
            />
          </div>
        </section>

        <section className="mt-16 border-t border-[#c5ded6] pt-14">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#174b4d] sm:text-4xl">
            Reseñas de viajeros
          </h2>
          <p className="mt-3 text-center text-sm text-[#527774]">
            Lo que dicen quienes ya recorrieron Cañete con esta guía.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <blockquote className="border-l-2 border-[#63b7ad] pl-5 text-sm leading-6 text-[#365e5b]">
              <RatingStars />
              “Encontré una ruta clara para aprovechar Lunahuaná en un solo día. Todo estuvo mucho más organizado.”
              <footer className="mt-3 font-bold text-[#174b4d]">Mariana R.</footer>
            </blockquote>
            <blockquote className="border-l-2 border-[#63b7ad] pl-5 text-sm leading-6 text-[#365e5b]">
              <RatingStars />
              “Me gustó poder comparar destinos y planear dónde comer antes de viajar con mi familia.”
              <footer className="mt-3 font-bold text-[#174b4d]">Diego M.</footer>
            </blockquote>
            <blockquote className="border-l-2 border-[#63b7ad] pl-5 text-sm leading-6 text-[#365e5b]">
              <RatingStars />
              “La parte de estadías y tours ayuda mucho cuando quieres salir de la rutina sin improvisar.”
              <footer className="mt-3 font-bold text-[#174b4d]">Lucía V.</footer>
            </blockquote>
          </div>
        </section>
      </div>
    </section>
  )
}

