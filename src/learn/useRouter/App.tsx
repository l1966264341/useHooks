import router from './router/index'
import { RouterProvider } from "react-router"
const App = () => {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
