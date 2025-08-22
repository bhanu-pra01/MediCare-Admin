import React from 'react'

function Loading() {
  return (
    <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center justify-center">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-2 border-transparent border-t-blue-500 border-r-purple-500 rounded-full animate-spin" />
        <div className="absolute inset-1 border-2 border-transparent border-t-purple-500 border-r-pink-500 rounded-full animate-spin" 
             style={{ animationDirection: 'reverse', animationDuration: '0.75s' }} />
        <div className="absolute inset-2 border-2 border-transparent border-t-pink-500 border-r-blue-500 rounded-full animate-spin"
             style={{ animationDuration: '0.5s' }} />
      </div>
    </div>
          <p className="text-white text-sm font-medium">Orbit</p>
        </div>
  )
}

export default Loading
