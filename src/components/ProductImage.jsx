/*
  REACT CONCEPTS: props, useState for a UI flag ("bad" = image failed to load),
  event handler onError, early return for conditional rendering.
*/
import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function ProductImage({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false)

  // no picture or broken link -> show a grey placeholder instead
  if (!src || bad) {
    return <div className={`flex items-center justify-center bg-gray-100 dark:bg-gray-700 text-gray-400 ${className}`}><ImageOff /></div>
  }
  return <img src={src} alt={alt} onError={() => setBad(true)} className={`object-contain bg-white ${className}`} />
}
