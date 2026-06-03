import { useState, useEffect } from 'react';
import VisualizeCard from '../components/VisualizeCard'
import '../App.css'

export default function Visualize({ sectionRef }) {
    const [planets, setPlanets] = useState([]);

    useEffect(() => {
        fetch('https://anurella.github.io/json/planets.json')
            .then(response => response.json())
            .then(data => setPlanets(data))
            .catch(error => console.error('Error fetching planets:', error));
    }, []);

    return (
        <section ref={sectionRef}>
            <div id='visualize' className="visualize_section">
                <div className="visualize_content">
                    <h1>Visualizing the Differences Between Planets</h1>
                    <p>Each planet in our solar system has unique physical characteristics. Visual comparisons help highlight how vastly different terrestrial planets are from gas giants and ice giants.</p>
                </div>
                <div className="visualize_components">
                    {planets.map((planet, index) => (
                        <VisualizeCard 
                            key={index} 
                            name={planet.planet} 
                            distance={`${planet.distanceFromSun} million km`} 
                            image={planet.image} 
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}