import TitleHeader from "../components/TitleHeader";
import { expCards } from "../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="w-full md:mt-40 mt-20 xl:px-0 px-8"
    >
      <div className="w-full h-full">
        <TitleHeader title="Mina erfarenheter" />
        <div className="mt-24 flex flex-col items-center space-y-10">
          {expCards.map((exp, idx) => (
            <div key={idx} className="w-full max-w-6xl">
              <h3 className="text-4xl font-semibold tracking-wide break-words text-white">
                {exp.title}
              </h3>
              {exp.date && (
                <p className="text-gray-400 mt-1 text-sm">{exp.date}</p>
              )}


              {exp.title !== "Utbildning" && (
                <h4 className="uppercase text-gray-300 font-medium mb-2 text-lg mt-10">
                  Ansvarsområden
                </h4>
              )}
              <ul className="list-disc list-inside space-y-2 text-gray-200 leading-relaxed text-xl">
                {exp.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <div className="w-full h-px bg-gray-700 mt-4 mb-6"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
