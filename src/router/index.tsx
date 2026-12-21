import { createBrowserRouter } from 'react-router'
import Layout from '../layout/Layout'
import Home from '../views/Home'
import About from '../views/About'
import Users from '../views/Users'
import UserDetail from '../views/UserDetail'
import NotFound from '../views/NotFound'

const router = createBrowserRouter([
    {
        path: '/',
        Component: Layout,
        children: [
            // TODO: 默认子路由 index: true → Home
            // TODO: /about → About
            // TODO: /users → Users
            // TODO: /users/:id → UserDetail
            // TODO: '*' → NotFound
        ],
    },
])

export default router