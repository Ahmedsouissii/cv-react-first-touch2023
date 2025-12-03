import React from 'react';
import Header from './header/Header';
import './App.css'
import Skills from './composant/skilllls/Skills';
import Profil from './profil/Profil';
import Education from './composant/Formation';
import Dark from './composant/Darkk';

const App = () => {
  return (
      <div className="App">
        <div className='grid_container'>
         <div className='sidebar' >
           <div className='action'>
           <Dark/>
           <button>pdf</button>

            
            
            </div>          


          <Header/>         <Skills/>


         </div>
         <div className='main'>
          <Profil/>
     <Education/>

         </div>

        </div>

      
    </div>
      
    
  );
};

export default App;
