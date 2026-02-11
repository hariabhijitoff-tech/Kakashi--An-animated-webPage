import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-transparent h-[80px] w-full absolute text-white font-telma text-2xl z-50 flex items-center justify-center'>
      <ul className='flex gap-25'>
        <li>
          <a href="#hero">
            Kakashi
          </a>
        </li>
        <li>
          <a href="#life">
            Life
          </a>
        </li>
        <li>
          <a href="#reveal">
            Reveal
          </a>
        </li>
        <li>
          <a href="#sharingan">
            Sharingan
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
