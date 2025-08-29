import "./Cartes.css";
function Cartes({ image, titre, descrption }) {
  return (
    <>
      <div className="div_carte">
        <img src={image} alt="image des cartes" width="100px" heigth="100px" />
        <h1>{titre}</h1>
        <p>{descrption}</p>
      </div>
    </>
  );
}
export default Cartes;
