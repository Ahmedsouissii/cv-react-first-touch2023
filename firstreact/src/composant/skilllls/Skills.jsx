import React from 'react'
import Skill from './Skill'
import Style from './style.css'
import Interet from '../../ineteret/Interet'
function Skills() {
    return ( <>
        <div className='skils'>
       <h2 className='h2'>competence</h2>
       <Skill title='html'rating='5'/>
       <Skill title='CSS'  rating='4'    />
       <Skill title='JAVASCRIPT'  rating='4'    />
       <Skill title='REACT'  rating='3'    />
       <Skill title='PHP'  rating='3'    />



    
        </div>


        <div className='skils'>
       <h2 className='h2'>langue</h2>
       <Skill title='Anglais'  rating='4'    />
       <Skill title='ARABE'  rating='5'    />

       <Skill title='FRANCAIS'  rating='4'    />
        </div>
        <Interet/>
    
        </>
      )
}

export default Skills