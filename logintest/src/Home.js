import React from 'react'
// import Register from './Register' 
import { Link } from 'react-router-dom'
// import img from './images/img.jpg.jpg'


const Home = () => {
    // const subh=e=>{
    //     e.preventDefault()
    //     <Navigate to='/onlineappointment'/>
    // }
  return (
    <div className='mawa' >
    
        <div></div>
        <center class="spanbod border border-success">
        
           
        <div >
        
            <p className='anilimage'>
            <h1>
        ANILs HOSPITAL SERVICES
        </h1>
            <h3 align='left'>ANILs 24|7 - Your Most Trusted Healthcare Brand</h3>
Anils Hospital Services is the largest multi-channel digital healthcare platform in India, created with a vision of eliminating flexibility blockages from the healthcare industry. We believe in making healthcare affordable to everyone by combining analytic excellence, affordable cost, and extensive research with advanced technology. Apollo 24|7 is a single online platform where you have access to a wide range of services such as online pharmacy, online doctor consultations, and diagnostic lab tests at home. We also provide expert solutions for chronic conditions and COVID-care with a secured digital vault, where you can safely upload all your medical reports. 

<h3 align='left'>The Smart Choice for Your Health is Here</h3>
<p align='left'>Make the best decision for your health by choosing ANILs 24|7. Here’s why you can count on us:</p>
            </p>
            <div align='left'>
            <ul>
                <li align='left'>
                36 years of legacy in the healthcare industry.
                </li>
                <li>24x7 availability of doctors</li>
                <li>More than 3.5 million diagnostic tests each year</li>
                <li>700+ collection centres and 100+ laboratories</li>
                <li>High quality and affordable diagnostic solutions </li>
                <li>Fast and accurate test report results</li>
                <li>Several medical specialties under one roof</li>
                <li>Online prescriptions - available anytime, anywhere
</li>
                <li>Order medicines and book tests online with ease
</li>
                <li>Digitised health queries</li>
            </ul>
            </div>
            <div align='left'>

            
            <h3 >Ask a Doctor Online 24/7</h3>
            <p >Online doctor consultations take place through online doctor chat, call, or video call. This helps you to talk to doctors online from the comfort of your home by simply choosing a doctor from different specialties. Avail personalised solutions for any health problem with prompt online doctor consultation with Apollo 24|7.</p>
            </div>
            <div align='left'>
                <ul>
                    <li>
                    Safe and secure platform 
                    </li>
                    <li>Affordable rates</li>
                    <li>Affordable rates</li>
                    {/* <li></li> */}
                </ul>

            </div>
            <div align='left'>
                <h3>Online Doctor Consultation - Now at Your Fingertips</h3>
                <p>The demand for doctors is expected to increase as new medicines allow people to live longer. However, there are several ways to reach out to a doctor without the need to visit a hospital or clinic, all thanks to technology. With the online facility available, doctor consultations have become easier, and you can get the right health care. Online doctor consultations with 4000+ top medical doctors are available at Apollo 24|7. Video call or chat with expert doctors from 100+ medical specialties, including | Dermatology | Gynaecology | Paediatrics | Psychiatry | General Physicians | Gastroenterology | Dietetics | Ent Specialists | and more, in just 15 minutes.</p>
            </div>
            <div align='left'>
                <p>Benefits of choosing online doctor consultations:</p>
                <ul>
                    <li>
                    Save time, money, and effort
                    </li>
                    <li>
                    No need to travel. 
                    </li>
                    <li>
                    Most convenient option to choose from, and helps in early diagnosis. 
                    </li>
                    <li>
                    Online doctor consultations are confidential and safe.
                    </li>
                    <li>No risks of infections.</li>
                </ul>
            </div>
            <div align='left'>
                <h3>Find Pathology Labs with Ease at Apollo 24|7</h3>
                <p>
                Manage your health with prompt health check-ups from Apollo 24|7. We offer an extensive range of laboratory services that deliver factual diagnostic lab test results. You will find the most trusted pathology labs here at Apollo 24|7.
                </p>
            </div>
            <div>
                <h2>ONLINE APPOINTMENT SERVICE :</h2>
                <p>For online Appointment Services Click below Apply Appointment Online button.</p>
                
            </div>
            <div>
                {/* <form> */}
                {/* <form onSubmit={<Link to='/onlineappointment'/>}> */}
                   <Link to='/onlineappointment' ><input className='lll' type="button" value="Apply Appointment Online" /> </Link>
                {/* </form> */}

            </div>
            <div>
                <h3>PATIENT SERVICES</h3>
                <p>In Patient Services</p>
                <p>Out Patient Services</p>
                <p>Emergency Care Services</p>
                <p>Health Care Packages</p>
                <p>Organ Transplant Services</p>
                <p>Blood Bank & Donation</p>
            </div>
            <div>
                <p>
                ANILs Hospitals is optimized for learning and training. Examples might be simplified to improve reading and learning. Tutorials, references, and examples are constantly reviewed to avoid errors, but we cannot warrant full correctness of all content. While using W3Schools, you agree to have read and accepted our terms of use, cookie and privacy policy.
                </p>
                <p>Copyright 1989-2022 by Refsnes Data. All Rights Reserved.</p>
                <p>Anil's is Powerded by ANILs Hospitals & Co.
</p>
            </div>
        </div>
        </center>
    </div>
  )
}

export default Home