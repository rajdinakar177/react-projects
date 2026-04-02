import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowes] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const passwordRef = useRef(null)
  const generatePassword = useCallback(() => {

    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*()-+"

    for (let i = 0; i < length; i++) {
      let idx = Math.floor(Math.random() * str.length)
      pass += str.charAt(idx)
    }
    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  useEffect(() => {
    generatePassword()
  }, [length, numberAllowed, charAllowed])

  const copyPassword = () => {
    navigator.clipboard.writeText(password)
    passwordRef.current?.select()
  }
  return (
    <>
     <div className="w-full max-w-md mx-auto mt-10 p-6 rounded-2xl shadow-2xl bg-gradient-to-br from-gray-900 to-gray-800">

  {/* Title */}
  <h1 className="text-2xl font-bold text-white text-center mb-6">
    🔐 Password Generator
  </h1>

  {/* Password Input */}
  <div className="flex items-center bg-white rounded-lg overflow-hidden shadow">
    <input
      type="text"
      value={password}
      readOnly
      ref={passwordRef}
      className="w-full px-4 py-2 text-gray-800 outline-none"
    />
    <button
      onClick={copyPassword}
      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 transition"
    >
      Copy
    </button>
  </div>

  {/* Length Slider */}
  <div className="mt-6">
    <div className="flex justify-between text-white text-sm mb-2">
      <span>Password Length</span>
      <span className="font-bold text-blue-400">{length}</span>
    </div>

    <input
      type="range"
      value={length}
      min={8}
      max={20}
      onChange={(e) => setLength(Number(e.target.value))}
      className="w-full cursor-pointer accent-blue-500"
    />
  </div>

  {/* Options */}
  <div className="mt-6 space-y-3 text-white">

    <label className="flex items-center justify-between bg-gray-700 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-600 transition">
      <span>Include Numbers</span>
      <input
        type="checkbox"
        checked={numberAllowed}
        onChange={() => setNumberAllowes((prev) => !prev)}
        className="accent-blue-500"
      />
    </label>

    <label className="flex items-center justify-between bg-gray-700 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-600 transition">
      <span>Include Symbols</span>
      <input
        type="checkbox"
        checked={charAllowed}
        onChange={() => setCharAllowed((prev) => !prev)}
        className="accent-blue-500"
      />
    </label>

  </div>

</div>
    </>
  )
}

export default App
