import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from 'gsap/all'

const Hero = () => {

    useGSAP(()=>{

        const heroSplit = new SplitText('.title', {type: 'chars, words'})
        const paragraphSplit = new SplitText('.subtitle', {type: 'lines'})

        gsap.from(heroSplit.chars, {yPercent:40, opacity:0, duration:0.8, ease: 'expo.out', stagger: 0.06})
        gsap.from(paragraphSplit.lines, {opacity:0, yPercent:100, duration:1.8, ease: 'expo.out', stagger: 0.06, delay: 0.6})
        gsap.from('.hero-kks', {yPercent:100, opacity:0, duration:0.8, ease: 'expo.out',  delay:0.8})

                gsap.timeline({
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
                pin: true
            }
        })
        .to('.left-shuriken', {left:"50%", top: "20%", opacity: 1, rotateX:60, rotateY:30, blur:0 , scale:0.5 }, 0)
        .to('.right-shuriken', {right:"10%", bottom: "20%", opacity: 1, rotateX:60, rotateY:30, blur:0 , scale:0.3 }, 0)
        // .to('.title', {xPercent:100}, 0)
        // .to('.subtitle', {xPercent:-100}, 0)
    })
    
    return (
        <div id='hero' className='h-screen w-full relative overflow-hidden bg-[#748572] flex items-center justify-center'>
            <div className="bg-[url('/src/assets/bg-hero.jpeg')] absolute bg-cover bg-center w-full h-full blur-[2px] mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-black opacity-90"></div>

            <h1 className='absolute text-[600px] font-bold text-[#ffffff] mix-blend-overlay'>片丹片丹己廾工</h1>
            <h1 className='title absolute font-telma font-black text-[280px] mix-blend-normal text-white z-10 drop-shadow-md drop-shadow-[#748572]'>KAKASHI</h1>
            <h3 className=' subtitle absolute text-4xl font-telma text-white left-40 bottom-40'>"The man who knows<br /> a thousand jutsu"</h3>
            <img src="/src/assets/hero-kks.png" alt="Kakashi Hero" className="hero-kks opacity:100 z-40 absolute right-40 bottom-0 w-[480px]" />
            {/* <img src="/src/assets/shuriken.png" alt="left shuriken" className="left-shuriken relative z-60 w-[340px] bottom-60 left-[-800px] blur-sm" />
            <img src="/src/assets/shuriken.png" alt="right shuriken" className="right-shuriken relative z-60 w-[300px] top-60 right-[-800px] blur-sm" /> */}
            <img src="/src/assets/shuriken.png" alt="left shuriken" className="left-shuriken z-60 absolute w-[24%] left-[-8%] skew-8 opacity-90 -top-38 blur-sm" />
            <img src="/src/assets/shuriken.png" alt="right shuriken" className="right-shuriken z-60 absolute w-[16%] right-[-8%] skew-18 opacity-90 bottom-4 blur-sm" />
        </div>
    )
}

export default Hero
