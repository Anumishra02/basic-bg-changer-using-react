import { useState } from 'react'
function App() {
  const [Color, setColor] = useState('olive');

  return (
      <div className="w-full h-screen duration-200" style={{ backgroundColor: Color }}>
        <div className="flex flex-col items-center justify-center h-full gap-5 ">
          <h1 className="text-3xl font-bold text-white mt-130">Change Background Color</h1>
          <div className="flex flex-wrap gap-3">
            <button
              className="px-4 py-2 font-semibold text-white bg-blue-500 rounded hover:bg-blue-600"
              onClick={() => setColor('blue')}
            >
              Blue
            </button>
            <button
              className="px-4 py-2 font-semibold text-white bg-red-700 rounded hover:bg-red-800"
              onClick={() => setColor('red')}
            >
              Red
            </button>
            <button
              className="px-4 py-2 font-semibold text-white bg-green-500 rounded hover:bg-green-600"
              onClick={() => setColor('green')}
            >
              Green
            </button>
            <button
              className="px-4 py-2 font-semibold text-white bg-gray-600 rounded hover:bg-gray-700"
              onClick={() => setColor('grayde')}
            >
              Gray
            </button>
            <button
              className="px-4 py-2 font-semibold text-white bg-purple-800 rounded hover:bg-purple-900"
              onClick={() => setColor('purple')}
            >
              Purple
            </button>
            <button
              className="px-4 py-2 font-semibold text-white bg-orange-600 rounded hover:bg-orange-700"
              onClick={() => setColor('orange')}
            >
              Orange
            </button>
            <button
              className="px-4 py-2 font-semibold text-white bg-pink-400 rounded hover:bg-pink-500"
              onClick={() => setColor('pink')}
            >
              Red
            </button>
          </div>
        </div>
      </div>

  )
}

export default App
