import Footer from "./Footer";
import Header from "./Header";
import Body from "./Body";
import Careau from "./Careau";
import "./App.css";
function App() {
  let box = [
    [
      {
        image: "/ImageCarte/OptimisezVosCompétences.png",
        titre: "Optimisez vos compétences",
        description:"Construisez un profil qui valorise votre savoir-faire technique et vos réalisations professionnelles.",
      },

      {
        image: "/ImagePersonne.png",
        titre: "Trouvez votre emploi idéal",
        description:"Découvrez les offres les plus pertinentes et saisissez votre nouvelle opportunité professionnelle.",
      },

      {
        image: "/ImageCarte3/imageCreation3d.png",
        titre: "Attirez les talents d’exception",
        description:"Identifiez des développeurs compétents parfaitement adaptés à vos exigences.",
      },

      {
        image: "/connexion.jpg",
        titre: "Correspondance intelligente",
        description: "Notre technologie associe automatiquement les profils les plus pertinents.",
      },
    ],

    [
      {
        image: "/ImageCarte3/IcônesDeCVEn3DStyleCartoon.avif",
        titre: "CV",
        description: "Parcours résumé",
      },

      {
        image: "/ImageCarte3/imageCreation3d.png",
        titre: "Creation",
        description: "Création intégrale",
      },

      {
        image: "/ImagCarte1/carte1-portfolios.jpg",
        titre: "Profile",
        description: "Profil créateur",
      },

      {
        image: "/ImageCarte2/MaquetteInterfaceDeProfil.png",
        titre: "Maquette Interface de profile",
        description: ". Conception visuelle",
      },
    ],

    [
      {
        image: "/ImageCarte2/VersionMonochromeParcoursDeCarrière.jpg",
        titre: "Parcours De Carrière",
        description: "Évolution professionnelle",
      },

      {
        image: "/ImageCarte2/Realisation.webp",
        titre: "realisation",
        description: "Réalisations concrètes",
      },

      {
        image: "/ImageCarte3/ProfilAvecLoupe3D.avif",
        titre: "Pofil avec loupe",
        description: "Analyse de profil",
      },
    ],
  ];
  return (
    <>
    <Header/>
      <Body />
      {box.map((carrer) => (
        <Careau carrer={carrer} />
      ))}

      <Footer/>
    </>
  );
}
export default App;
