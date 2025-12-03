import React from 'react'
import { useState } from 'react'
import { FaMoon,FaSun } from 'react-icons/fa';


function Dark() {
  const [themeMode,setThemeMode]=useState("light")
    let Clikedclass="clicked"
    const body=document.body
    const ligththeme="light"
    const darkTheme="dark"
    let theme
    if(localStorage){
        theme= localStorage.getItem("theme")
    }
    if(theme===ligththeme || theme===darkTheme  ){
        body.classList.add(theme)


    }
  else{
    body.classList.add(ligththeme)

  }
    const switchThem = e =>{
if (theme===darkTheme){
    body.classList.replace(darkTheme, ligththeme)
    e.target.classList.remove(Clikedclass)
    localStorage.setItem("theme" , "light")
   theme = ligththeme

}
else{
    body.classList.replace(ligththeme,darkTheme)
    e.target.classList.add(Clikedclass)
    localStorage.setItem("theme" , "dark")
   theme= darkTheme
setThemeMode(theme)



}

    }

return (
    <button className={theme==="dark" ? Clikedclass:""} id='darkMode' onClick={e=>switchThem(e)}>

      {themeMode==="light" || theme==="light" ? (
      <FaSun/>
       ) : (
      <FaMoon/>)
      }

    </button>
  )
}

export default Dark