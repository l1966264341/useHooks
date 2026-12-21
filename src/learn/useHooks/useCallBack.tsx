import { memo, useCallback, useState } from 'react'

const Child = memo(({ count, onClick }: { count: number, onClick: () => void }) => {
  console.log('Child 被渲染了')

  return (
    <div>
      <div>count:{count}</div>
      <button onClick={onClick}>child按钮-count++</button>
    </div >
  )
})

function App() {
  const [other, setOther] = useState(0)
  const [count, setCount] = useState(0)
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1)
  }, [])

  return (
    <div>
      <div>other:{other}</div>
      <button onClick={() => setOther(n => n + 1)}>other++</button>
      {/* <Child count={count} onClick={() => setCount(prev => prev + 1)} /> */}
      <Child count={count} onClick={handleClick} />

    </div >
  )
}

export default App
