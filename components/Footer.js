import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-black p-4 text-white'>
      <div className='text-center'>Copyright © {currentYear} Get me a Chai - All Rights Reserved</div>
    </footer>
  )
}

export default Footer