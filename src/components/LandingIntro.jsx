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
  return (
    <section className="border-b border-[#c5ded6] bg-[#e8f3ef] text-[#174b4d]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#174b4d] sm:text-4xl">
            Tu próxima aventura empieza en Cañete
          </h2>
          <p className="mt-4 text-base leading-7 text-[#365e5b]">
            Todo lo que necesitas para elegir una escapada que se sienta hecha para ti.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="border border-[#b8ddd5] bg-[#f7fcfa] p-6 text-left">
            <div className="flex h-12 w-12 items-center justify-center bg-[#2b9f91] text-white">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="m15 9-2 4-4 2 2-4 4-2Z" />
              </svg>
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#17646a]">Destinos que sí inspiran</h3>
            <p className="mt-2 text-sm leading-6 text-[#365e5b]">
              Del río a la costa, encuentra lugares que valen el viaje.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-[#17646a]">
              <span className="border border-[#b8ddd5] px-2 py-1">Aventura</span>
              <span className="border border-[#b8ddd5] px-2 py-1">Naturaleza</span>
            </div>
          </div>
          <div className="border border-[#b8ddd5] bg-[#f7fcfa] p-6 text-left">
            <div className="flex h-12 w-12 items-center justify-center bg-[#2b9f91] text-white">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 19c3-7 4-7 7-7s4 0 7-7" />
                <circle cx="5" cy="19" r="1.5" />
                <circle cx="19" cy="5" r="1.5" />
              </svg>
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#17646a]">Tu ruta, a tu ritmo</h3>
            <p className="mt-2 text-sm leading-6 text-[#365e5b]">
              Combina tus paradas favoritas y aprovecha mejor cada día.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-[#17646a]">
              <span className="border border-[#b8ddd5] px-2 py-1">Tiempos reales</span>
              <span className="border border-[#b8ddd5] px-2 py-1">Tu itinerario</span>
            </div>
          </div>
          <div className="border border-[#b8ddd5] bg-[#f7fcfa] p-6 text-left">
            <div className="flex h-12 w-12 items-center justify-center bg-[#2b9f91] text-white">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 20v-7l8-5 8 5v7" />
                <path d="M9 20v-4h6v4M4 13h16" />
              </svg>
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#17646a]">Estadías y tours cerca de ti</h3>
            <p className="mt-2 text-sm leading-6 text-[#365e5b]">
              Planea dónde comer, descansar y vivir una experiencia completa.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-[#17646a]">
              <span className="border border-[#b8ddd5] px-2 py-1">Hospedaje</span>
              <span className="border border-[#b8ddd5] px-2 py-1">Tours locales</span>
            </div>
          </div>
        </div>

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
            Comentarios de muestra para la presentación del sitio.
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

