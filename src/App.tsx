import { useCallback, useState } from 'react'
import Card from './components/Card'

function App() {
  const [childMsg, setChildMsg] = useState('')
  // 子传父
  const getChildMsg = useCallback((msg: string) => {
    setChildMsg(msg)
    console.log(msg)
  }, [])
  return (
    <div>
      <Card title={'标题1'} getMsg={getChildMsg}></Card>
      <Card title={'标题2'}>
        <div>一些内容</div>
        <div>第二行内容
          <span>111</span>
          <span>222</span>
        </div>
      </Card>
      <Card>
        <div>第一个卡片的child msg是{childMsg || '暂无信息'}</div>
      </Card>
    </div >
  )
}

export default App
