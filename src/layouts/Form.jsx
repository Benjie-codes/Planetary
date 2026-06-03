import FormDetail from '../components/FormContent'
import '../App.css'

export default function Form({ sectionRef }) {
    return(
        <section ref={sectionRef} className="form-container">
            <div className="form_section">
                <div className="form_section_text">
                    <h1>Have Questions About Planetary Science?</h1>
                    <p>Interested in learning more about space, astronomy, or how planetary data is collected and analyzed? Reach out and we’ll get back to you.</p>
                </div>
                <div className="form_field">
                    <FormDetail />
                </div>
            </div>
        </section>
    )
}