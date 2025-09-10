import { useState, useEffect } from 'react'

const Clock = ({ className = "" }) => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className={`text-center ${className}`}>
      <div className="text-2xl font-bold font-lexend tracking-wider">
        {formatTime(time)}
      </div>
      <div className="text-sm text-muted-foreground font-lexend">
        {formatDate(time)}
      </div>
    </div>
  )
}

export default Clock

