import logo from "../assets/logo.png";
import '../App.css'


export default function Navbar() {
    return (
        <nav className='navbar'>
            <a href="#">
                <img src={logo} alt="logo" />
            </a>
        </nav>
    )
}