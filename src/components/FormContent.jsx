import Arrow from '../assets/arrow.png'
import '../App.css'

export default function FormContent() {
    return(
        <div className="form_detail">
            <div className="name">
                <p className='form_label'>Name<span className='detail'>*</span></p>
                <input className='form_input' type="text" id="name" placeholder='Full name' />
            </div>
            <div className="email">
                <p className='form_label'>Email<span className='detail'>*</span></p>
                <input className='form_input' type="email" id="email" placeholder='example@example.com' />
            </div>
            <div className="phone">
                <p className='form_label'>Phone Number<span className='detail'>*</span></p>
                <input className='form_input' type="number" id="phone" placeholder='Please enter a valid phone number.' />
            </div>
            <div className="message">
                <p className='form_label'>Message<span className='detail'>*</span></p>
                <textarea className='form_input message_area' id="message" placeholder='Enter your message'></textarea>
                <p className='caption'>100 Characters</p>
            </div>
            <div className="submit">
                <button className='btn_submit'>Submit <div className='arrow'><img src={Arrow} alt="arrow" /></div></button>
            </div>
        </div>
    )
}