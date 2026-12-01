import { FlipWords } from "./FlipWords"
import { motion } from "motion/react"

const HeroText = ({ paused = false }) => {

    const words = ["Secure", "Modern", "Scalable"];
    const variants = {
        hidden: { opacity:0, x: -50 },
        visible: { opacity:1, x: 0 },
    } 
    return (
        <div className="z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">
            {/* Desktop View */}
            <div className="flex-col hidden md:flex c-space">
                <motion.h1 
                className="text-4xl font-medium"
                variants={variants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 1 }}
                >Hi, I'm Ashish
                </motion.h1>
                <div className="flex flex-col items-start">
                    <motion.p 
                    className="text-5xl font-medium text-neutral-300"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1.2 }}>
                        A Full Stack Developer <br /> Dedicated to Crafting
                    </motion.p>
                    <motion.div
                     variants={variants}
                     initial="hidden"
                     animate="visible"
                     transition={{ delay: 1.5 }}>
                        <FlipWords 
                        words={["Secure", "Modern", "Scalable"]} 
                        paused={paused}
                        className="font-black text-white text-8xl" />
                    </motion.div>
                    <motion.p 
                    className="text-4xl font-medium text-neutral-300"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1.8 }}>
                        Web Solutions
                    </motion.p>
                    <motion.a
                    href="/Ashish_K_Saji_Resume.pdf"
                    download="Ashish_K_Saji_Resume.pdf"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 2 }}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm font-light text-white rounded-full bg-primary border border-white/20 hover:bg-royal transition-colors cursor-pointer">
                        Download Resume
                        <img src="assets/arrow-up.svg" className="w-4 h-4 rotate-135" alt="" />
                    </motion.a>
                </div>
            </div>
            {/* Mobile View */}
            <div className="flex flex-col space-y-6 md:hidden">
                <motion.p 
                className="text-4xl font-medium"
                variants={variants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 1 }}>
                    Hi, I'm Ashish
                </motion.p>
                <div>
                    <motion.p 
                    className="text-5xl font-black text-neutral-300"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1.2 }}>
                        Building
                    </motion.p>

                    <motion.div
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1.5 }}>
                        <FlipWords 
                        words={words} 
                        paused={paused}
                        className="font-bold text-white text-7xl" />
                    </motion.div>
                    <motion.p 
                    className="text-4xl font-black text-neutral-300"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1.8 }}>
                        Web Application
                    </motion.p>
                    <motion.a
                    href="/Ashish_K_Saji_Resume.pdf"
                    download="Ashish_K_Saji_Resume.pdf"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 2 }}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm font-light text-white rounded-full bg-primary border border-white/20 hover:bg-royal transition-colors cursor-pointer">
                        Download Resume
                        <img src="assets/arrow-up.svg" className="w-4 h-4 rotate-135" alt="" />
                    </motion.a>
                </div>
            </div>
        </div>
    )
}

export default HeroText