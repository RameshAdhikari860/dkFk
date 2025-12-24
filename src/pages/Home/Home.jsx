import React from 'react'
import Button from '../../components/Button'
import Navbar from '../../components/Navbar'

const Home = () => {
  return (
    <div>
      <Navbar/>

    <Button  text='Get Started' />

    <h1 className="text-red-400"> Hello</h1>

    </div>
  )
}

export default Home