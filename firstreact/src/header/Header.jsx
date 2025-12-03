import React from 'react'
import img1 from './image2.jpg'
import './header.css'

import { AiFillHome } from 'react-icons/ai';
import { FaPhone } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { FaMapMarkerAlt } from 'react-icons/fa'; 
import { MdDateRange } from 'react-icons/md'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserGraduate } from '@fortawesome/free-solid-svg-icons';
function Header() {
  return (
    <div className="user">
    <img src={img1} alt="Ma superbe image" className="header-image" />
    <h1 className='user_name'> Ahmed souissi   </h1>
    <p className='user_profession'>  etudiant  <FontAwesomeIcon icon={faUserGraduate} /></p>
    <div className="user_infos"></div>
    <p className="user_info"> <AiFillHome /> monastir sayada  </p>
    <p className="user_info"> 
    <a href='tel:216+'><FaPhone/>52696982  </a> 
    </p>
    <p className="user_info"> <MdEmail />ahmed.souissi2514@gmail.com     
</p>
    
    <p className="user_info"><MdDateRange/> date de naissance :25 mai 2002  </p>
    <p className="user_info"> <FaMapMarkerAlt/>lieu de naissance:sayada  </p>



  </div>
  )
}

export default Header