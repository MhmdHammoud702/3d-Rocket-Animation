import React from 'react'

const ResponsiveMenu = ({Menu}) => {
  return (
    <div className={`${Menu ? "top-22 opacity-100" : "top-[-100%] opacity-0"} h-auto w-full bg-white/40 backdrop-blur-md fixed top-0 z-40`}>
    <nav>
        <div className='mt-8 flex flex-col text-2xl  items-center space-y-8'>
                <a href='' className=' hover:text-yellow-300'>Home</a>
                <a href='' className=' hover:text-yellow-300'>Feature</a>
                <a href='' className=' hover:text-yellow-300'>Pricing</a>
                <a href='' className='pb-10 hover:text-yellow-300'>Contact Us</a>
        </div>
    </nav>
    </div>
  )
}

export default ResponsiveMenu