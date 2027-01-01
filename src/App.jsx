import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main className="relative bg-gray-100 min-h-screen p-4">
        <nav className="p-4 bg-white shadow mb-4 rounded">nav</nav>

        <section className="p-4 bg-blue-400 h-32 mb-4 rounded">Hero</section>
        <section className="p-4 bg-red-400 h-32 mb-4 rounded">Hero</section>
        <section className="p-4 bg-gray-400 h-32 mb-4 rounded">Hero</section>
        <section className="p-4 bg-black h-32 mb-4 text-white rounded">Hero</section>
        <section className="p-4 bg-yellow-700 h-32 rounded">Hero</section>
      </main>
    </>
  )
}

export default App