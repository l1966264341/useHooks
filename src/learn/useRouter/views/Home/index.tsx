import { NavLink } from "react-router"

const Home = () => {
    return <>
        <h2>Home</h2>
        <NavLink to='/about'>跳到About</NavLink>
    </>
}

export default Home