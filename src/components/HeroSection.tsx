import { mediaAssets } from '../data/mediaData';
import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import { SmartImage } from './SmartImage';

export function HeroSection() {
  return (
    <section id="topo" className="hero">
      <div className="hero__media">
        <SmartImage
          src={mediaAssets.hero.src}
          alt={mediaAssets.hero.alt}
          className="hero__img"
          loading="eager"
        />
        <div className="hero__overlay" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <span className="hero__badge">
          Holambra, São Paulo · Tradição desde {restaurantConfig.foundedYear}
        </span>

        <h1 className="hero__title">{restaurantConfig.name}</h1>

        <p className="hero__subtitle">
          Aconchego familiar e sabor caseiro no centro de Holambra: buffet self-service,
          pratos especiais que celebram as raízes holandesas, pizzas, lanches, porções e
          marmitex preparados com dedicação há mais de três décadas.
        </p>

        <div className="hero__actions">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <WhatsAppIcon />
            Falar pelo WhatsApp
          </a>
          <a href="#cardapio" className="btn btn--outline-light">
            Explorar Cardápio
          </a>
          <a href="#contato" className="btn btn--outline-light">
            <PhoneIcon />
            Telefones e Contato
          </a>
        </div>

        <div className="hero__meta">
          <div className="hero__meta-item">
            <MapPinIcon className="hero__meta-icon" />
            <div>
              <span className="hero__meta-label">Localização</span>
              <span>
                {restaurantConfig.address.street}, {restaurantConfig.address.district} ·{' '}
                {restaurantConfig.address.cityState}
              </span>
            </div>
          </div>

          <div className="hero__meta-item">
            <PhoneIcon className="hero__meta-icon" />
            <div>
              <span className="hero__meta-label">Atendimento Telefônico</span>
              <span>
                {restaurantConfig.contact.phones[0].display} ·{' '}
                {restaurantConfig.contact.phones[1].display}
              </span>
            </div>
          </div>

          <div className="hero__meta-item">
            <ClockIcon className="hero__meta-icon" />
            <div>
              <span className="hero__meta-label">Funcionamento</span>
              <span>Confirme os horários do dia antes de sua visita</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
