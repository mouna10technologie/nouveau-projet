import Body from "./Body";
import Careau from "./Careau";
import "./App.css";
function App() {
  let box = [
    [
      {
        image: "/ImageCarte/OptimisezVosCompétences.png",
        titre: "Optimisez vos compétences",
        description:
          "Construisez un profil qui valorise votre savoir-faire technique et vos réalisations professionnelles.",
      },

      {
        image: "/ImagePersonne.png",
        titre: "Trouvez votre emploi idéal",
        description:
          "Découvrez les offres les plus pertinentes et saisissez votre nouvelle opportunité professionnelle.",
      },

      {
        image: "/imageCreation3d.png",
        titre: "Attirez les talents d’exception",
        description:
          "Identifiez des développeurs compétents parfaitement adaptés à vos exigences.",
      },

      {
        image: "/connexion.jpg",
        titre: "Correspondance intelligente",
        description:
          "Notre technologie associe automatiquement les profils les plus pertinents.",
      },
    ],

    [
      {
        image: "/IcônesDeCVEn3DStyleCartoon.avif",
        titre: "CV",
        description: "Parcours résumé",
      },

      {
        image: "/imageCreation3d.png",
        titre: "Creation",
        description: "Création intégrale",
      },

      {
        image: "/ProfilAvecLoupe3D.avif",
        titre: "Profile",
        description: "Profil créateur",
      },

      {
        image: "/MaquetteInterfaceDeProfil.png",
        titre: "Maquette Interface de profile",
        description: ". Conception visuelle",
      },
    ],

    [
      {
        image: "/VersionMonochromeParcoursDeCarrière.png",
        titre: "Parcours De Carrière",
        description: "Évolution professionnelle",
      },

      {
        image: "/Realisation.webp",
        titre: "realisation",
        description: "Réalisations concrètes",
      },

      {
        image: "/ProfilAvecLoupe3D.avif",
        titre: "Pofil avec loupe",
        description: "Analyse de profil",
      },
    ],
  ];
  return (
    <>
      <Body />
      {box.map((carrer) => (
        <Careau carrer={carrer} />
      ))}
    </>
  );
}
export default App;
