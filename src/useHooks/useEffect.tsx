import { useEffect, useState } from 'react'
interface ChildProps {
  childVal: string
}

const Child = (props: ChildProps) => {
  useEffect(() => {
    console.log('初始化或者依赖项变化')
    return () => console.log('清理函数执行（卸载时或者依赖变化前）')
  }, [props.childVal])
  return <div>Child's value is {props.childVal}</div>
}

function App() {
  const [num, addNum] = useState(0)
  const [val, setVal] = useState('')
  const [isShow, setIsShow] = useState(true)

  return (
    <div>
      num:{num}
      <button onClick={() => addNum(n => n + 1)}>加1</button>
      input:<input onChange={e => setVal(e.target.value)} type="text" />
      <br />
      <button onClick={() => setIsShow(show => !show)}>{isShow ? '关' : '开'}</button>
      {isShow && <Child childVal={val} />}

    </div>
  )
}

export default App
