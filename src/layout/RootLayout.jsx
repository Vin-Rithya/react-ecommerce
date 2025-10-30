import React from 'react'
import { Outlet } from 'react-router-dom'
import TopBar from '../component/TopBar'
import Header from '../component/Header'
import Footer from '../component/Footer'

function RootLayout() {
  return (
    <>
        <TopBar></TopBar>
        <Header></Header>
        <main className='min-h-screen'>
            <Outlet></Outlet>
        </main>
        
        <Footer></Footer>
    </>
  )
}

export default RootLayout