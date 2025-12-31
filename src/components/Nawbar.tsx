import React from 'react'
import Link from 'next/link'
const Nawbar = () => {
  return (
    <div>
      <Link href='/'>Home</Link>
      <Link href='/about'>About me</Link>
      <Link href='/contact'>contact</Link>
      
    </div>
  )
}

export default Nawbar
