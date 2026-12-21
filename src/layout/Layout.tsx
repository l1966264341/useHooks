import { NavLink, Outlet } from 'react-router'

const linkStyle = ({ isActive }: { isActive: boolean }) => ({
  marginRight: 12,
  color: isActive ? 'red' : '#333',
  fontWeight: isActive ? 'bold' : 'normal',
})

const Layout = () => {
  return (
    <div>
      {/* TODO: 三个 NavLink：/ 、/about 、/users
          提示：/ 的 NavLink 要加 end，否则一直高亮 */}
      {/* TODO: 下面放 <Outlet /> 让子路由渲染 */}
    </div>
  )
}

export default Layout