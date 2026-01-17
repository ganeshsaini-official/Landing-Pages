import { useState } from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
    const [menuStatus, setMenuStatus] = useState(false);
    return (

        <header>
            <div className="menu-work" >
                <button
                    className="menu-icon"
                    onClick={() => {
                        console.log(menuStatus);
                        setMenuStatus(!menuStatus)
                    }} >
                    {
                        menuStatus ? <span> &times;</span>
                            : <span>&#9776;</span>
                    }
                </button    >
                <div className={`menu-bar ${menuStatus ? 'activeMenuBar changeMenuIcon' : ''} `} >
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Menu</li>
                        <li>Service</li>
                        <li>Contact</li>
                    </ul>
                </div>
            </div>
            <div className="container">
                <nav>
                    <div className="navbar">
                        <div className="left-navbar">
                            <ul className="navbar-logo">
                                <li><Link>Foods</Link> </li>
                            </ul>
                        </div>

                        <div className="right-navbar">
                            <ul className="right-navbar-pages">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about" >About</Link> </li>
                                <li><Link to="/menu" >Menu</Link></li>
                                <li><Link to="service" >Service</Link></li>
                                <li><Link to="contact" >Contact</Link></li>
                            </ul>
                        </div>

                    </div>
                </nav>
            </div>
        </header>


    )
}
export default Navbar;