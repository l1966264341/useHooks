import { useState } from 'react'
function App() {
  
  const [obj, setObj] = useState(() =>({
    name: 'lan',
    age: 18,
    date: 2026
  }))

  const [count, addCount] = useState(0)

  const handleClick = () => {
    setObj(o => ({
      ...o,
      age: 20
    }))
  }
  return (
    <>
      姓名：{obj.name}
      年龄：{obj.age}
      日期：{obj.date}
      <button onClick={handleClick}>变</button>
      count:{count}
      <button onClick={() =>  addCount(num => num + 1) }>加</button>
    </>
  )
}

export default App
