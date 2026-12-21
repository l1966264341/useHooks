import { Link } from 'react-router'

const users = [
    { id: 1, name: '张三' },
    { id: 2, name: '李四' },
    { id: 3, name: '王五' },
]

const Users = () => (
    <div>
        <h2>Users</h2>
        <ul>
            {/* TODO: map 渲染 li，每个 li 里 <Link to={`/users/${u.id}`}>{u.name}</Link> */}
        </ul>
    </div>
)

export default Users