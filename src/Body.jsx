import "./Body.css";
function Body() {
  return (
    <>
      <div className="div_body_globale">
        <div className="div1">
          <h1 className="le_h1">
            Construisez votre avenir, valorisez votre talent.
          </h1>
          <h2 className="le_h2">L’avenir appartient à ceux qui osent.</h2>
          <p>
            Montrez ce que vous valez. Créez votre profil, exposez vos projets
            et faites-vous remarquer par les recruteurs qui comptent. Ici,
            chaque talent a sa place, chaque projet mérite d’être vu. Valorisez
            votre parcours, mettez vos réalisations en lumière, et décrochez
            l’opportunité que vous méritez. Un profil bien construit, des
            projets visibles, et un avenir professionnel en marche. Trouvez
            rapidement un emploi ou un stage à la hauteur de vos ambitions.
          </p>
          <button>Candidat</button>
          <button>Recruteur</button>
        </div>

        <div className="div2">
          <img className="image_body"
            src="/Personne_AI.jpg"
            alt="image principale"
            width="300px"
            height="300px"
          />
        </div>
      </div>
    </>
  );
}
export default Body;
