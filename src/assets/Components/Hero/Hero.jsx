import React from 'react'
import Rocket from '../../rocket.svg';
import Cloud1 from '../../clouds-1.svg';
import Cloud2 from '../../clouds-2.svg';
import png from '../../planet.png';

const spaceImg = {
    backgroundImage:`url(${png})`,
    backgroundRepeat : "no-repeat",
    backgroundPosition : "10px 10px",
    backgroundSize: "100px",
};

const spaceImg2 = {
    backgroundImage:`url(${png})`,
    backgroundRepeat : "no-repeat",
    backgroundPosition : "500px 2px",
    backgroundSize: "90px",
    backgroundClip: "content-box",
};

const cloud = {
    backgroundImage:`url(${Cloud1}),url(${Cloud2})`,
    backgroundRepeat : "no-repeat",
    backgroundPosition : "bottom",
    backgroundSize: "contain",
};



const Hero = () => {
  return (
    <>
    <div style={cloud} className='bg-[var(--primary)] text-white px-23 md:text-center min-h-[630px] flex justify-center items-center overflow-hidden'>
        <div className='mx-auto p-1 grid sm:p-2 md:grid-cols-2 place-items-center'>
            {/* text section */}
                <div className='text-center md:text-left py-10 space-y-6 md:py-0'>
                <p>EXPLORE THE UNIVERSE</p>
                <h1 className='text-4xl md:text-6xl font-bold'>Start Exploring
                <br></br>All over the Space</h1>
                <p>Start to Explore in the Space,
                   Navigate and discover all the
                   wonders of the universe.</p>
                <button className=' rounded-full border-1 py-2 px-6 cursor-pointer border-pink-700 bg-gradient-to-b from-pink-600 to-pink-800
                 transition-colors duration-250 shadow-custom-inset hover:scale-[1.1]'>Get Started</button>
                </div>    
            
                 <div style={spaceImg} className="flex justify-center items-center">
                 {/* amimated rocket image */}
                  <div style={spaceImg2} className="z-9999 w-full h-[450px] flex justify-center items-center"> 
                    <img src={Rocket} className='max-w-[350px] animate-rocket'></img>
                  </div>
                 </div>
        </div>
    </div>
    </>
  )
}

export default Hero
