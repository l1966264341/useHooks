import { useNavigate, useParams } from 'react-router'

const users = [
    { id: 1, name: '张三' },
    { id: 2, name: '李四' },
    { id: 3, name: '王五' },
]

const UserDetail = () => {
    // TODO: const { id } = useParams()
    // TODO: const navigate = useNavigate()
    // TODO: 从 users 里按 id 找用户，找不到显示"用户不存在"
    // 注意：useParams 拿到的 id 是 string，比较时用 String(u.id) === id

    return (
        <div>
            <h2>用户详情</h2>
            {/* TODO: 显示 id 和 name */}
            {/* TODO: 两个 button：navigate('/users') 返回列表；navigate(-1) 后退 */}
        </div>
    )
}

export default UserDetail