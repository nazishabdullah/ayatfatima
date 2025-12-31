import React from 'react'
import Link from 'next/link'
const Nawbar = () => {
  return (
    <div className= "flex  p-6  space-x-9 justify-center item-end bg-blue-200 ">
        <div>
      <Link href='/'>Home</Link>
      <Link href='/about'>About me</Link>
      <Link href='/contact'>contact</Link>
      </div>
    </div>
  )
}

export default Nawbar
