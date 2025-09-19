import { Component, Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries/Countries'

const CountriesPromise=fetch('https://openapi.programming-hero.com/api/all')
.then(res=> res.json())

function App() {
   return (
    <>
    <Suspense fallback={<p>Nadir vai loding...</p>}>
          <Countries countriesPromise={CountriesPromise}></Countries>
    </Suspense>
    </>
  )
}

export default App
