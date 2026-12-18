import { useEffect, useRef, useState } from 'react'

function App() {
  const [count, setCount] = useState(100)

  const timer = useRef<number | null>(null)

  const start = () => {
    if (timer.current) return
    timer.current = setInterval(() => setCount((n) => n + 1), 500)
  }
  const end = () => {
    if (timer.current) {
      clearInterval(timer.current)
      timer.current = null
    }
  }

  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [])

  return (
    <div>
      <h1>计时器</h1>
      <div>count:{count}</div>
      <button onClick={start}>开始</button>
      <button onClick={end}>结束</button>
    </div>
  )
}

export default App
