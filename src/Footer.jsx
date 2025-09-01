function Footer(){
  return(
    <>
<footer>
  <div className="footer-about">
    <h4>À propos</h4>
    <p>Dev-Job connecte les développeurs aux meilleures opportunités dans le monde de la tech.</p>
  </div>

  <div className="footer-links">
    <h4>Liens utiles</h4>
    <a href="/offres">Offres d'emploi</a>
    <a href="/candidats">Espace candidats</a>
    <a href="/recruteurs">Espace recruteurs</a>
    <a href="/faq">FAQ</a>
    <a href="/contact">Contact</a>
  </div>

  <div className="footer-contact">
    <h4>Contact</h4>
    <p>📧 contact@dev-job.com</p>
    <p>📞 +33 1 23 45 67 89</p>
  </div>

  <div className="footer-social">
    <h4>Suivez-nous</h4>
    <a href="#">LinkedIn</a>
    <a href="#">Twitter</a>
    <a href="#">GitHub</a>
  </div>

  <div className="footer-legal">
    <p>&copy; 2025 Dev-Job. Tous droits réservés.</p>
    <a href="/mentions-legales">Mentions légales</a> |
    <a href="/politique-confidentialite">Confidentialité</a> |
    <a href="/conditions">Conditions</a>
  </div>
</footer>
</>
  )
}
export default Footer

