import SvgElement from '../_assets/svg_element';
import '../_stylesheets/home.scss';
import LogoEssence from '../_assets/logo_essence.png';
import Carousel from '../components/Carousel';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="main-container">

            <div className='mission-container'>
                <p className='mission'>Help women reconnect with their bodies, release old wounds, and embody their full sovereignty.</p>
            </div>

            <div className="meet-container">
                <div className="meet-image">
                    <p>Meet Hoda ElAraby</p>
                </div>
                <div className="meet-text">
                    <div className="svg-elm">
                        <SvgElement height={80} width={80} />
                    </div>
                    <h2>The founder of ŪSET</h2>
                    <p>Today, I stand as a woman devoted to truth, freedom, beauty and embodied wisdom. I am not only a healer; I’m also a voice that reminds women everywhere that your womb is not silent. It is your gateway to memory, creativity, and power. It is your compass.</p>
                    <div className="button-div">
                        <Link className='btn' to="/know-more">Know More</Link>
                    </div>
                </div>
            </div>

            {/* <div className="story-container">
                <div className="top">
                    <div>
                        <h1>ŪSET <br /> was born through me</h1>
                        <h2>The story of ŪSET</h2>
                    </div>
                </div>
                <div className="bottom">
                    <div>
                        <p>ŪSET was not something I sat down one day to create. It was born out of my devotion to feminine healing and sovereignty. It was born through me. <br /> <br />
                            The name comes from Isis (ŪSET), the great Egyptian goddess, the mother, the womb and the one who gathers what was broken and breathes life into it again. Just like Isis, ŪSET carries the power of restoration, rebirth and transformation.</p>
                    </div>
                </div>
                <div className="button-div">
                    <button>Explore More</button>
                </div>
            </div>

            <div className='products-container' id='product'>
                <div className="topbar">
                    <img src={LogoEssence} alt="" />
                    <p>Awaken Your Feminine Energy & Step into Your Feminine Magnetism</p>
                </div>
                <div className="main-slider-cont">
                    <Carousel />
                </div>
                <div className="button-div">
                    <button>Shop Now</button>
                </div>
            </div> */}

        </div>
    )
}