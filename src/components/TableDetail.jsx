import '../App.css'

export default function TableDetail() {
    return(
        <div className="table-container">
            <div className="grid-table">
                <div className="header-cell empty-header"></div>
                <div className="header-cell">Name</div>
                <div className="header-cell">Mass (10<sup>24</sup>kg)</div>
                <div className="header-cell">Diameter (km)</div>
                <div className="header-cell">Density (kg/m<sup>3</sup>)</div>
                <div className="header-cell">Gravity (m/s<sup>2</sup>)</div>

                <div className="category-cell terrestrial-group">Terrestrial Planets</div>
                
                <div className="data-cell name-cell">Mercury</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>

                <div className="data-cell name-cell">Venus</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>

                <div className="data-cell name-cell">Earth</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>

                <div className="data-cell name-cell">Mars</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>


                {/* --- JOVIAN PLANETS (The tricky part) --- */}
                {/* Main Jovian cell spans 4 rows vertically */}
                <div className="category-cell jovian-group">Jovian Planets</div>
                
                {/* Gas Giants sub-category spans 2 rows vertically */}
                <div className="sub-category-cell gas-giants-group">Gas Giants</div>
                
                {/* Row 5: Jupiter */}
                <div className="data-cell name-cell">Jupiter</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>

                {/* Row 6: Saturn */}
                <div className="data-cell name-cell">Saturn</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>

                {/* Ice Giants sub-category spans 2 rows vertically */}
                <div className="sub-category-cell ice-giants-group">Ice Giants</div>

                {/* Row 7: Uranus */}
                <div className="data-cell name-cell">Uranus</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>

                {/* Row 8: Neptune */}
                <div className="data-cell name-cell">Neptune</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>


                {/* --- DWARF PLANETS --- */}
                {/* This cell spans 1 row but needs to stretch across both category columns */}
                <div className="category-cell dwarf-group">Dwarf Planets</div>
                
                {/* Row 9: Pluto */}
                <div className="data-cell name-cell">Pluto</div>
                <div className="data-cell">0.330</div>
                <div className="data-cell">4,878</div>
                <div className="data-cell">5427</div>
                <div className="data-cell">3.7</div>
            </div>
        </div>
    )
}