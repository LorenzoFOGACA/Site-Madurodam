import { restaurantConfig } from '../data/restaurantConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ExternalLinkIcon, MapPinIcon } from './Icons';

export function LocationSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="localizacao"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container location__grid">
        <div className="location__card">
          <div>
            <span className="eyebrow">Localização</span>
            <h2 className="section-title">Visite-nos no Centro de Holambra</h2>
            <p className="section-lead">
              Estamos em ponto tradicional da cidade, de fácil acesso para moradores e
              visitantes que passeiam pela região central.
            </p>

            <div className="location__details">
              <div className="location__row">
                <MapPinIcon />
                <div>
                  <strong>{restaurantConfig.address.street}</strong>
                  <div>
                    {restaurantConfig.address.district} · {restaurantConfig.address.cityState}
                  </div>
                  <div>{restaurantConfig.address.zip}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="location__actions">
            <a
              href={restaurantConfig.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              Abrir no Google Maps
              <ExternalLinkIcon />
            </a>
            <a
              href={restaurantConfig.address.wazeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              Traçar rota no Waze
              <ExternalLinkIcon />
            </a>
          </div>
        </div>

        <div className="location__map">
          <iframe
            title="Mapa da localização do Restaurante Madurodam em Holambra, SP"
            src={restaurantConfig.address.mapEmbedUrl}
            className="location__iframe"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
