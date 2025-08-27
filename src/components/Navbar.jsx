import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-indigo-900 text-white py-2'>
      <div className="logo">
        <span className='font-bold text-xl mx-9'>iTask</span>
      </div>
      <ul className="flex gap-8 mx-9">
        <li>
          <a href="/" className='hover:font-bold transition-all'>Home</a>
        </li>
         <li>
          <a href="/YourTasks" className='hover:font-bold transition-all'>YourTasks</a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
