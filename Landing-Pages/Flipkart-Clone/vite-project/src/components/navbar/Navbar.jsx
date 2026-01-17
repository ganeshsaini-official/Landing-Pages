import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { VscKebabVertical } from "react-icons/vsc";
import { BsCart2 } from "react-icons/bs";


const Navbar = () => {
    return (
        <>
            <header>
                <div className="container">
                    <nav className="navbar">
                        <div className="left-navbar" >
                            <ul className="navlog">
                                <li  >
                                    <Link to="/" >
                                        <img src="src/assets/images/logo.svg" alt="" />
                                    </Link>
                                </li>
                            </ul>
                            <div className="nav-search">
                                <div><CiSearch /></div>
                                <input type="text" placeholder="Search for products" />
                            </div>
                        </div >
                        <div className="right-navbar" >
                            <ul>
                                <li>
                                    <Link to="login">
                                    <div><CgProfile /></div>
                                    <div> Login </div>
                                    </Link>
                                    
                                </li>
                                <li>
                                    <Link to="cart">
                                     <span> <BsCart2 /> </span>
                                    <span> Cart</span>
                                    </Link>
                                   
                                </li>
                                <li>
                                    <Link to="seller"> 
                                     <span> <img src="src/assets/burger-img.svg" alt="" /></span>
                                    <span> Become a Seller </span>
                                    </Link>
                                   
                                </li>
                                <li>  <VscKebabVertical />  </li>
                            </ul>
                        </div>
                    </nav>
                </div>
            </header>


        </>
    )
}

export default Navbar;