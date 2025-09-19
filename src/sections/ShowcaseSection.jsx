import { useRef } from "react"
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);


const ShowcaseSection = () => {
    const sectionRef = useRef(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);
    
        
    useGSAP(() => {
        const projects = [project1Ref.current, project2Ref.current, project3Ref.current];
        
        projects.forEach((project, index) => {
            gsap.fromTo(
                project,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * index, 
                    scrollTrigger: {
                        trigger: project,
                        start: 'top bottom-=100',
                    },
                }
            );
        });
    }, []);

  return (
    <section id="work" ref={sectionRef} className="app-showcase">
        <div className="w-full">
            <div className="showcase-layout">
                <div className="first-project-wrapper pb-5" ref={project1Ref}>
                    <a href="https://hundraser.vercel.app/"><div className="image-wrapper">
                        <img src="\images\project1.PNG" alt="hundraser" />
                    </div></a>
                    <div className="text-content">
                        <h2>En applikation som hämtar data bilder från api om olika hundraser. Skapad i React.</h2>
                        <p className="text-white-50 md:text-xl">
                            En app byggd med React och Tailwind CSS som hämtar data från ett öppet API om olika hundraser.
                        </p>
                    </div>
                </div>

                <div className="project-list-wrapper overflow-hidden">
                    <div className="project" ref={project2Ref}>
                        <a href="https://webbkurs.ei.hv.se/~kiek0003/PHP%20TEST/skrivut.php">
                        <div className="image-wrapper bg-[#ffefdb] h-[25vh] md:h-[40vh] p-10">
                            <img src="/images/project2.PNG" alt="Bokningssystem"/>
                        </div>
                        </a>
                        <h2>Bokningssystem i PHP med Bootstrap för stilsättning.</h2>

                    </div>
                    <div className="project" ref={project3Ref}>
                        <a href="https://webbkurs.ei.hv.se/~kiek0003/kurssajten/">
                        <div className="image-wrapper bg-[#ffe7eb] h-[25vh] md:h-[40vh] p-10">
                            <img src="/images/project3.PNG" alt="Företagsmekano, webbplats i Wordpress"/>
                        </div>
                        </a>
                        <h2>Företagsmekano - Wordpress webbplats med blog-funktionalitet</h2>

                    </div>
                </div>

            </div>
        </div>
    </section>
  )
}

export default ShowcaseSection