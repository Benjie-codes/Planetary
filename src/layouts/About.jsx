import About_img from '../assets/about_img.png'
import '../App.css'

export default function About() {
    return (
        <div className="about_section">
            <div className="about_img">
                <img src={About_img} alt="about" />
            </div>
            <div className="about_content">
                <div className="about_content_text">
                    <h1>How Planetary Data Helps Us Understand Space</h1>
                    <p>Planetary science goes beyond images. Comparing <span style={{color: '#164BAF'}}>mass, diameter, gravity,</span> and <span style={{color: '#164BAF'}}>density</span>, we gain insight into how planets form, behave, and interact within the solar system</p>
                </div>
            </div>
        </div>
    )
}