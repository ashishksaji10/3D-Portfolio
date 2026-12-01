import { OrbitingCircles } from "./OrbitingCircles";
import { useInView } from "../hooks/useInView";

export function Frameworks() {
    const [containerRef, inView] = useInView({ rootMargin: "200px" });
    const skills = [
        "javascript",
        "react",
        "html5",
        "css3",
        "tailwindcss",
        "vitejs",
        "git",
        "github",
        "visualstudiocode",
        "stripe",
        "auth0",
        "threejs",
      ];
    return (
        <div ref={containerRef} className="relative flex h-[15rem] w-full flex-col items-center justify-center">
        <OrbitingCircles iconSize={40} paused={!inView}>
            {skills.map((skill, index) => (
                <Icon key={index} src={`assets/logos/${skill}.svg`} />
            ))}
        </OrbitingCircles>
        <OrbitingCircles 
            iconSize={25} 
            radius={100} 
            reverse
            speed={2}
            paused={!inView}
        >
            {[...skills].reverse().map((skill, index) => (
                <Icon key={index} src={`assets/logos/${skill}.svg`} />
            ))}
        </OrbitingCircles>
        </div>
    );
}

const Icon = ({src}) => (
    <img 
        src={src}  
        className="duration-200 rounded-sm hover:scale-110"
    />
)
