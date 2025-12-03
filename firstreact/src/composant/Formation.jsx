import React from 'react';
import Project from './Project';
import Certifcat from './Certifcat';
const Education = () => {
  const educationData = [
    {
      year: "2022-2023",
      title: "1ère année Licence en Sciences Informatique",
      location: "Faculté des Sciences de Sfax"
    },
    {
      year: "2021-2022",
      title: "2ème année Licence en Sciences Informatique",
      location: "Institut supérieur d’Informatique de mahdia (ISIMA)"
    },
    {
      year: "2019-2020",
      title: "Baccalauréat Informatique",
      location: "Lycée secondaire de Sayada"
    }
  ];

  return (
    <div className="education">
      <h2>Parcours scolaire</h2>
      <ul>
        {educationData.map(item => (
          <li key={item.year}>
            <p>{item.year}</p>
            <p>{item.title}</p>
            <p>{item.location}</p>
          </li>
        ))}
      </ul>
      <div className='projet'>
      <Project/> </div>
      <div className='certificat'>
      <Certifcat/></div>
    </div>
  );
};

export default Education;
