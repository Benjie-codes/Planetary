import TableDetail from "../components/TableDetail";
import '../App.css'

export default function Facts() {
    return (
        <section>
            <div className="facts_section">
                <div className="facts_content">
                    <h1>Planetary Facts at a Glance</h1>
                    <p>Below is a comparative table of major planets in our solar system. The data highlights key physical properties used by astronomers and researchers worldwide.</p>
                </div>
                <div className="facts_table">
                    <p>Data about the planets of our solar system (Planetary facts taken from NASA)</p>

                    <div className="table-wrapper">
                        <TableDetail />
                    </div>
                </div>
            </div>
        </section>
    )
}