import React from 'react'
import './index.css'
interface Props {
    title?: string
    getMsg?: (msg: string) => void
    children?: React.ReactNode
}
const Card = ({ title = '默认标题', children = <div>默认div</div>, getMsg }: Props) => {
    return <div className="card">
        <header>
            <div>{title}</div>
            <div>副标题</div>
        </header>
        <main>
            {children}
        </main>
        <footer>
            <button onClick={() => getMsg?.('childMsg')}>确认</button>
            <button>取消</button>
        </footer>
    </div>
}

export default Card
