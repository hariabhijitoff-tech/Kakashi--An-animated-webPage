import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const Life = () => {

   useGSAP(()=>{
                gsap.timeline({
            scrollTrigger: {
                trigger: '#life',
                start: 'top top',
                end: '+2000px',
                scrub: true,
                
            }
          })
          .to('.trail', {height:"2000px"}, 0)
          .to('.trail-kks', {top:"2100px"}, 0)
    })

  return (
    <section id='life' className='h-[2000px] pt-20 relative'>
      <h1 className='text-white font-telma font-medium text-center text-7xl pb-10'>
        Life of Kakashi
      </h1>

      <div className='flex justify-center gap-[170px]'>
      <div className="trail h-0 w-[2px] bg-[#505050]"></div>
      <div className="trail h-0 w-[2px] bg-[#505050]"></div>
      </div>
      <img className='trail-kks absolute w-[200px] top-[6%] left-[855px] mask-b-from-25%' src="src\assets\pngwing.com (4).png" alt="" />

    <div className="life-card">
      <div className="scene1 w-70 h-70 bg-green-800 rounded-full ml-30 absolute top-80 flex items-center">
    <img src="src\assets\hero-kks2.png" alt="kakashi" className="w-[800px] absolute"/>
      </div>
    </div>
    <div className="life-card">
      <div className="scene2 w-70 h-70 bg-green-800 rounded-full right-0 mr-30 absolute top-160 flex items-center">
    <img src="src\assets\pngkey.com-kakashi-hatake-png-2756837.png" alt="kakashi" className="w-[800px] absolute"/>
      </div>
    </div>
    <div className="life-card">
      <div className="scene3 w-70 h-70 bg-green-800 rounded-full ml-30 absolute top-240 flex items-center">
    <img src="src\assets\hero-kks3.png" alt="kakashi" className="w-[800px] absolute"/>
      </div>
    </div>
    <div className="life-card">
      <div className="scene4 w-70 h-70 bg-green-800 rounded-full right-0 mr-30 absolute top-320 flex items-center">
    <img src="src\assets\pngwing.com.png" alt="kakashi" className="w-[200px] absolute"/>
      </div>
    </div>
    </section>
  )
}

export default Life
