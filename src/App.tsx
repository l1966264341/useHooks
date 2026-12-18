import { memo, useCallback, useMemo, useState } from 'react'

/* ---------- 子组件 1：只关心 count ---------- */
interface PropsChild {
  count: number
}
const Child = memo((props: PropsChild) => {
  console.log('Child 被渲染了')

  return (
    <div>
      Child's count is {props.count}
    </div >
  )
})

/* ---------- 商品类型 ---------- */
interface GoodsItem {
  id: number
  name: string
  sale: number
  count: number
}
interface PropsMsgCard {
  goods: GoodsItem[]
  changeCount: (id: number, num: number) => void
}

/* ---------- 子组件 2：商品列表 ---------- */
const MsgCard = memo(({ goods, changeCount }: PropsMsgCard) => {
  const [other, setOther] = useState(0)
  console.log('MsgCard 被渲染了')
  const total = useMemo(() => {
    console.log('total被计算了一次')
    // return goods.map(good => good.sale * good.count).reduce((prev, next) => prev + next, 0)
    return goods.reduce((prev, next) => prev + next.sale * next.count, 0)
  }, [goods])
  return (
    <div>
      <h1>MsgCard</h1>
      {goods.map(good => <div
        key={good.id}
        style={{
          display: 'flex',
          gap: 50,
          alignItems: 'center',
        }}
      >
        <span>姓名：{good.name}</span>
        <span>价格：{good.sale}</span>
        <span>数量：
          <button onClick={() => changeCount(good.id, -1)}>-</button>
          {good.count}
          <button onClick={() => changeCount(good.id, 1)}>+</button>
        </span>

      </div>)}
      <h2>总金额：{total}</h2>
      <div>
        The other's count is {other}
        <button onClick={() => setOther(prev => prev + 1)}>+1</button>
      </div >
    </div>
  )
})

/* ---------- 父组件 ---------- */
function App() {
  let c = 0
  c++
  const [inputVal, setInputVal] = useState('')
  const [other, setOther] = useState(0)
  const [count, setCount] = useState(0)

  const [goods, setGoods] = useState<GoodsItem[]>([
    { id: 101, name: '商品1', sale: 20, count: 1 },
    { id: 201, name: '商品2', sale: 5, count: 1 },
    { id: 202, name: '商品3', sale: 33, count: 1 }
  ])

  const changeGoodsCount = useCallback((id: number, num: number) => {
    setGoods(prev => prev.map(g => (id === g.id ? { ...g, count: Math.max(g.count + num, 0) } : g)))
  }, [])
  return (
    <div>
      <div>{c}</div>
      <button onClick={() => {
        c++
        console.log(c);

      }}>+</button>
      <h2>文本输入框</h2>
      <input value={inputVal} onChange={e => setInputVal(e.target.value)} type="text" placeholder='请输入文本' />
      <h2>Other</h2>
      <div>
        The other's count is {other}
        <button onClick={() => setOther(prev => prev + 1)}>+1</button>
      </div >
      <h2>Child-计数增减</h2>
      <Child count={count} />
      <button onClick={() => setCount(prev => prev + 1)}>+1</button>
      <h2>Child2-信息卡片</h2>
      <MsgCard
        goods={goods}
        changeCount={changeGoodsCount}
      />
    </div >
  )
}

export default App
