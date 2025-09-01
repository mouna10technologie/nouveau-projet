import { useState } from "react";
import "./NavBar.css";
function NavBar() {
const[email,setEmail]=useState("")
const handlEmailChange=(e)=>{
setEmail(e.target.value)
}

const handlEmailSubmit=(e)=>{
e.preventDefault()
console.log("soumission de l'email",email)

}

  return (<>
  
  <nav>
<form onSubmit={handlEmailSubmit}> 
 <h1>Dev-Job</h1>
 <label htmlFor="choix_offres">Choisissez les offres: </label>
 <select id="choix_offres" name="choix_offres">
  <option value="categories"> Par Categories </option>
 <option value="Recruteurs">Par Recruteurs </option>
 <option value="competences techniques"> Par competences techniques: </option>
 <option value="contrat"> Par type du contrat</option>
</select>
 <label htmlFor="astuces">conseils et nouveauté: </label>
 <input list="nouveauté" id="astuces" />
 <datalist id="nouveauté">
 <option value=" conseils"/>
 <option value="Avancée technologique"/>
 <option value="Site d'apprentissage"/>
 </datalist>
 <label htmlFor="connect">Connexion: </label>
 <input type="email" id="connect" placeholder="Entrer votre email" required value={email}onChange={handlEmailChange}/>
 <button type="submit">submit</button>
 <a href="#">inscription </a>
</form>
 
 
 










  </nav>
  
  
  
  
  
  
  </>);
}
export default NavBar;
