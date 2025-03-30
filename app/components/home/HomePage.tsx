'use client';
import "./home-page.css"

const HomePage = () => {
    return (
        <div className="home-page">
            <div className="intro-pua-wrapper">
                <div className="intro-box">
                    <h3 className="web-design">Web Designer</h3>
                    <div className="name">
                        <h1 className="lindsey">Lindsey</h1>
                        <h1 className="clement">Clement</h1>
                    </div>
                    <h3 className="location">Based on O'ahu, Hawai'i</h3>
                </div>
        
                <div className="pua-box">
                    <img src="/landing-img/puakenikeni1.png" alt="pua" className="pua-1" />        
                </div>
            </div>

            <div className="">
                <img src="/landing-img/puakenikeni2.png" alt="pua2" className="pua-2" />
            </div>
            
        </div>
    );
    };
export default HomePage;