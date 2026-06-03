import '../App.css'

export default function Footer(){
    return (
        <div className="footer_container">
            <div className="footer_container_top">
                <p>About</p>
                <p>first name of group members</p>
            </div>
            <hr />
            <div className="footer_container_bottom">
                <p className='footer_about'>©2026 Design by Amaka & Ifeoma A. <br/> Built by GroupName. All rights reserved</p>
                <p className='footer_name'>TSAcademy</p>
            </div>
        </div>
    )
}