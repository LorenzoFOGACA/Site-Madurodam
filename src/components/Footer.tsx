import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';
import { ArrowUpIcon } from './Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <h2 className="footer__brand-title">{restaurantConfig.name}</h2>
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.92rem' }}>
              {restaurantConfig.tagline}
            </p>
            <p style={{ margin: 0, fontSize: '0.86rem', color: '#F4D394' }}>
              Tradição familiar em Holambra desde {restaurantConfig.foundedYear}.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Navegação</h3>
            <ul className="footer__links">
              <li><a href="#historia">Nossa História</a></li>
              <li><a href="#cardapio">Cardápio</a></li>
              <li><a href="#galeria">Galeria de Fotos</a></li>
              <li><a href="#atendimento">Atendimento e Refeições</a></li>
              <li><a href="#localizacao">Localização</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Endereço</h3>
            <ul className="footer__links">
              <li>{restaurantConfig.address.street}</li>
              <li>
                {restaurantConfig.address.district} · {restaurantConfig.address.cityState}
              </li>
              <li>{restaurantConfig.address.zip}</li>
              <li>
                <a
                  href={restaurantConfig.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver no Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contato</h3>
            <ul className="footer__links">
              {restaurantConfig.contact.phones.map((phone) => (
                <li key={phone.display}>
                  <a href={phone.href}>{phone.display}</a>
                </li>
              ))}
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Atendimento via WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${restaurantConfig.contact.email}`}>
                  {restaurantConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {currentYear} {restaurantConfig.name} — Holambra, SP. Todos os direitos reservados.
          </span>
          <a href="#topo" className="footer__top-btn">
            Voltar ao topo
            <ArrowUpIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
