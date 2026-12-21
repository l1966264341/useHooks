import { useContext, createContext, useState } from 'react'

const Child = () => {
  const { theme, setTheme } = useContext(ThemeContext)

  const styles = {
    width: '200px',
    height: '200px',
    backgroundColor: theme === 'light' ? '#fff' : '#000',
    color: theme === 'light' ? '#000' : '#fff',
    border: '1px solid #ccc'
  }

  return (
    <div>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>孙子组件切换主题</button>
      <div style={styles}>Child</div>
    </div>
  )
}

const Parent = () => {
  const { theme } = useContext(ThemeContext)

  const styles = {
    width: '200px',
    height: '200px',
    backgroundColor: theme === 'light' ? '#fff' : '#000',
    color: theme === 'light' ? '#000' : '#fff',
    border: '1px solid #ccc'
  }

  return (
    <div>
      <div style={styles}>
        Parent
      </div>
      <Child />
    </div>
  )
}

interface ContextInterface {
  theme: string
  setTheme: (theme: string) => void
}

const ThemeContext = createContext({} as ContextInterface)

function App() {
  const [theme, setTheme] = useState('light')
  return (
    <div>
      <ThemeContext value={{ theme, setTheme }}>
        <Parent />
      </ThemeContext>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>切换主题</button>
    </div >
  )
}

export default App
