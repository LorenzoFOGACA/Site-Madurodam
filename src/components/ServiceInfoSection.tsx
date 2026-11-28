import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BoxIcon, MoonIcon, UsersIcon, UtensilsIcon, WhatsAppIcon } from './Icons';

const services = [
  {
    icon: UtensilsIcon,
    title: 'Almoço Self-Service & À la Carte',
    text: 'Buffet variado por quilo ou à vontade, além de pratos especiais preparados na hora.',
  },
  {
    icon: MoonIcon,
    title: 'Atendimento Noturno',
    text: 'Cardápio à la carte, pizzas, lanches, porções e marmitex para aproveitar no salão ou retirar.',
  },
  {
    icon: BoxIcon,
    title: 'Marmitex & Empresas',
    text: 'Montagem personalizada para retirada no balcão e condições sob consulta para atendimento corporativo.',
  },
  {
    icon: UsersIcon,
    title: 'Famílias, Grupos & Eventos',
    text: 'Ambiente amplo e acolhedor no centro de Holambra para receber excursões, aniversários e confraternizações.',
  },
];

export function ServiceInfoSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="atendimento"
      ref={ref}
      className={`section section--forest reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <span className="eyebrow">Atendimento e Refeições</span>
        <h2 className="section-title">Como recebemos você em Holambra</h2>
        <p className="section-lead">
          Estrutura pensada para o almoço rápido do dia a dia, passeios turísticos em família,
          encontros noturnos e atendimento a grupos.
        </p>

        <div className="services__grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="service-card">
                <div className="service-card__icon">
                  <Icon />
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__text">{service.text}</p>
              </article>
            );
          })}
        </div>

        <div className="hours-banner">
          <div className="hours-banner__list">
            {restaurantConfig.openingHours.map((item) => (
              <div key={item.label}>
                <span className="hours-banner__label">{item.label}</span>
                <span className="hours-banner__value">{item.value}</span>
              </div>
            ))}
          </div>

          <a
            href={buildWhatsAppUrl('Olá! Gostaria de confirmar o horário de funcionamento de hoje.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <WhatsAppIcon />
            Confirmar horário
          </a>
        </div>
      </div>
    </section>
  );
}
