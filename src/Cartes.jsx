import "./Cartes.css";
function Cartes({ image, titre, description }) {
  return (
    <>
      <div className="div_carte">
        <img src={image} alt="image des cartes" width="100px" heigth="100px" />
        <h1 className="h1_cartes">{titre}</h1>
        <p className="p_cartes">{description}</p>
      </div>
    </>
  );
}
export default Cartes;
