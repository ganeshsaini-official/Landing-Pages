import { Link } from "react-router-dom"
const Home = () => {
    return (
        <>
            <section className="section-1">
                <div className="container" >
                    <div className="category-section" >
                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <img src="src/assets/images/1.webp" alt="" />
                                </div>
                                <span>Mobiles & Tablets</span>
                            </div>
                        </Link>

                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <div className="category-img" >
                                        <img src="src/assets/images/2.webp" alt="" />
                                    </div>

                                </div>
                                <span>TVs & Electronic</span>
                            </div>
                        </Link>
                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <img src="src/assets/images/3.webp" alt="" />
                                </div>
                                <span>Appliances</span>
                            </div>
                        </Link>
                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <img src="src/assets/images/4.webp" alt="" />
                                </div>
                                <span>Fashion</span>
                            </div>
                        </Link>
                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <img src="src/assets/images/5.webp" alt="" />
                                </div>
                                <span>Beuty</span>
                            </div>
                        </Link>
                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <img src="src/assets/images/fef14e08ec83a6d7.webp" alt="" />
                                </div>
                                <span>Minutes</span>
                            </div>
                        </Link>
                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <img src="src/assets/images/1.webp" alt="" />
                                </div>
                                <span>Minutes</span>
                            </div>
                        </Link>
                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <img src="src/assets/images/8.webp" alt="" />
                                </div>
                                <span>Minutes</span>
                            </div>
                        </Link>
                        <Link>
                            <div className="category-container" >
                                <div className="category-img" >
                                    <img src="src/assets/images/9.webp" alt="" />
                                </div>
                                <span>Minutes</span>
                            </div>
                        </Link>
                    </div>
                </div>

            </section>

        </>
    )
}
export default Home