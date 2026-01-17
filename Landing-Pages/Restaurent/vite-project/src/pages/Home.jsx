import { Link } from "react-router-dom";
import { FaInstagram } from "react-icons/fa6";
import { RiFacebookCircleLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";
import { FaTwitterSquare } from "react-icons/fa";

const Home = () => {
    return (
        <>
            <section>
                <div className="container">
                    <div className="section-1">
                        <div className="left-section" >
                            <h1>Full Website</h1>
                            <h2>Food The <br/>
                                Most Precious Things
                            </h2>
                            <button>
                                Today's Menu
                            </button>
                        </div>
                        <div className="right-section">
                            <img src="src/assets/photos/image.png" alt="Food Image" />
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container" >
                    <div className="section-2" >
                        <div className="col-1">
                            <img src="src/assets/photos/about.png" alt="" />
                        </div>
                        <div className="col-2">
                            <span> About us</span>
                            <h2>WE Speack the good <br /> food language </h2>
                            <p>Lorem ipsum dolor sit, amet consectetur
                                adipisicing elit. Ipsam expedita dignissimos
                                aperiam tempora minus animi fugit aut maiores.
                                Ipsam expedita dignissimos
                                aperiam !
                                Illo, sunt?</p>
                            <div>
                                Learn more
                            </div>
                        </div>

                    </div>

                </div>
            </section>
            <section>
                <div className="container" >
                    <div className="section-3">
                        <div className="section-3-title" >
                            <h3>Food menu</h3>
                            <h2>Fresh taste and great price</h2>
                        </div>
                        <div className="food-container" >
                            <div>
                                <img src="src/assets/photos/food1.png" alt="" />
                                <h4>Chicken Burger</h4>
                                <h3>Tasty Food</h3>
                                <span>$11.00</span>
                                <h5></h5>
                            </div>
                            <div>
                                <img src="src/assets/photos/food2.png" alt="" />
                                <h4>Special Beef Burger</h4>
                                <h3>Tasty Food</h3>
                                <span>$11.00</span>
                                <h5></h5>
                            </div>
                            <div>
                                <img src="src/assets/photos/food3.png" alt="" />
                                <h4>Chicken Fry Pack</h4>
                                <h3>Tasty Food</h3>
                                <span>$11.00</span>
                                <h5></h5>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="section-4">
                        <div className="section-4-title" >
                            <h3>Service</h3>
                            <h2>We provide best quality food</h2>
                        </div>
                        <div className="section-4-service" >
                            <div>
                                <img src="src/assets/photos/s1.png" alt="" />
                                <h3>Order</h3>
                                <p>Lorem ipsum dolor sit amet consectetur  adipisicing elit.
                                    Aut quam neque, dolor minus reiciendis,
                                </p>
                            </div>
                            <div>
                                <img src="src/assets/photos/s2.png" alt="" />
                                <h3>Shipping</h3>
                                <p>Lorem ipsum dolor sit amet consectetur  adipisicing elit.
                                    Aut quam neque, dolor minus reiciendis,
                                </p>
                            </div>
                            <div>
                                <img src="src/assets/photos/s3.png" alt="" />
                                <h3>Delivered</h3>
                                <p>Lorem ipsum dolor sit amet consectetur  adipisicing elit.
                                    Aut quam neque, dolor minus reiciendis,
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container" >
                    <div className="section-5" >
                        <div className="section-5-box">
                            <div className="section-5-box-contant" >
                                <h2>We make Quality food <br />
                                    Everyday
                                </h2>
                            </div>
                            <button>let's talk</button>
                        </div>
                    </div>
                </div>
            </section>

            <footer>
                <div className="container" >
                    <div className="footer-container">
                        <div>
                            <h3>Menu Links</h3>
                            <ul className="footer-menu-link" >
                                 <li><Link to="/">Home</Link></li>
                                <li><Link to="/about" >About</Link></li>
                                <li><Link to="/menu" >Menu</Link></li>
                                <li><Link to="service" >Service</Link></li>
                                <li><Link to="/contact" >Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3>Our Services</h3>
                            <ul className="footer-col" >
                                <li>Web Design</li>
                                <li>Web Development</li>
                                <li>Marcketing</li>
                                <li>Product Management</li>
                                <li>Graphic Design</li>
                            </ul>
                        </div>
                        <div>
                            <h3>Information</h3>
                            <ul className="footer-col" >
                                <li>About Us</li>
                                <li>Delivery Information</li>
                                <li>Privacy Policy</li>
                                <li>Terms & Condition</li>
                                <li>Contact</li>
                            </ul>
                        </div>
                        <div>
                            <h3>Menu Links</h3>

                            <ul className="footer-circle">
                                <li><Link><FaInstagram /></Link></li>
                                <li><Link><RiFacebookCircleLine /></Link></li>
                                <li><Link><BsWhatsapp /></Link></li>
                                <li><Link><FaTwitterSquare /></Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}
export default Home



