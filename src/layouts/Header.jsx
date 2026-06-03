import earth from '../assets/earth.png'
import '../App.css'

export default function Header({onExploreClick, onContactClick}) {
    return (
        <section>
            <div className="header">
                <div className="header_content">
                    <div className="header_content_text">
                        <h1>Explore Our Solar System Through Data</h1>
                        <p>Understand the planets not just by name, but by measurable facts. From size and mass to gravity and density, this page breaks down the solar system in a clear, data-driven way.</p>
                        <div className="btn_content">
                            <button onClick={onExploreClick} className='btn_start'>Explore the Data</button>
                            <button onClick={onContactClick} className='btn_learn'>Contact Us</button>
                        </div>
                    </div>
                </div>
                <img src={earth} alt="earth" className='earth' />
            </div>
        </section>
    )
}