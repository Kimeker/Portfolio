import Button from "../components/Button"
import HeroExperience from "../components/HeroModels/HeroExperience"
import { useGSAP} from '@gsap/react';
import gsap from 'gsap';

const words = [
    { text: "ideer" },
    { text: "kod" },
]

const Hero = () => {
    useGSAP(() => {
        gsap.fromTo('.hero-text h1', 
            {
                y: 50,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                stagger: 0.2,
                duration: 1,
                ease: "power2.inOut",
            }
        
        )
    })
    

  return (
    <section
  id="hero"
  className="relative overflow-hidden"
  style={{ minHeight: "var(--vh, 100vh)" }}
>
  <div className="absolute top-0 left-0 z-10 w-screen h-full">
    <img
      src="/images/bg.png"
      alt="background"
      className="w-full h-full object-cover"
    />
  </div>

  <div className="hero-layout">
    <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
      <div className="flex flex-col gap-7">
        <div className="hero-text">
          <h1>
            Skapar
            <span className="slide">
              <span className="wrapper">
                {words.map((word) => (
                  <span
                    key={word.text}
                    className="flex items-center md:gap-3 gap-1 pb-2"
                  >
                    <span>{word.text}</span>
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <h1>till verkliga projekt</h1>
          <h1>som ger resultat</h1>
        </div>
        <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
          Hej, Mitt namn är Kim, en utvecklare från sverige med en stor passion
          för problemlösning och programmering.
        </p>
        <Button
          className="md:w-80 md:h-16 w-60 h-12"
          id="button"
          text="Mina projekt"
        />
      </div>
    </header>

    <figure>
      <div className="hero-3d-layout">
        <HeroExperience />
      </div>
    </figure>
  </div>
</section>
  )
}

export default Hero