import { useState } from 'react';
import { mediaAssets } from '../data/mediaData';
import { menuCategories, type MenuCategoryId } from '../data/menuData';
import { buildWhatsAppUrl } from '../data/restaurantConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { UtensilsIcon, WhatsAppIcon } from './Icons';
import { SmartImage } from './SmartImage';

export function MenuSection() {
  const [activeId, setActiveId] = useState<MenuCategoryId>('self-service');
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const activeCategory =
    menuCategories.find((cat) => cat.id === activeId) ?? menuCategories[0];
  const categoryPhoto = mediaAssets.categories[activeCategory.id];

  return (
    <section
      id="cardapio"
      ref={ref}
      className={`section section--sand reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="menu__header">
          <div>
            <span className="eyebrow">Cardápio</span>
            <h2 className="section-title">Sabores para cada momento do dia</h2>
            <p className="section-lead">
              Do buffet self-service do almoço aos pratos especiais à la carte, pizzas, lanches,
              porções e marmitex sob medida.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Olá! Gostaria de consultar os pratos e valores do cardápio de hoje no Madurodam.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            <WhatsAppIcon />
            Consultar cardápio do dia
          </a>
        </div>

        {/* Abas horizontais responsivas */}
        <div className="menu__tabs" role="tablist" aria-label="Categorias do cardápio">
          {menuCategories.map((category) => {
            const isSelected = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                className={`menu__tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveId(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Painel da categoria selecionada */}
        <div
          key={activeCategory.id}
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          className="menu__panel"
        >
          <div className="menu__category-banner">
            <div className="menu__category-photo">
              <SmartImage src={categoryPhoto.src} alt={categoryPhoto.alt} />
            </div>
            <div>
              <h3 className="menu__category-title">{activeCategory.title}</h3>
              <p className="menu__category-desc">{activeCategory.description}</p>
              <span className="menu__category-note">
                <UtensilsIcon />
                {activeCategory.availabilityNote}
              </span>
            </div>
          </div>

          <div className="menu__grid">
            {activeCategory.items.map((item) => (
              <article key={item.id} className="menu-card">
                <div>
                  <div className="menu-card__top">
                    <h4 className="menu-card__name">{item.name}</h4>
                    {item.tag && <span className="menu-card__tag">{item.tag}</span>}
                  </div>
                  <p className="menu-card__desc">{item.description}</p>
                </div>

                <div className="menu-card__footer">
                  <span>Disponibilidade e composição</span>
                  <span className="menu-card__price">
                    {item.price ? item.price : 'Sob consulta'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="menu__cta-bar">
          <div>
            <strong>Dúvidas sobre pratos do dia, marmitex ou reservas para grupos?</strong>
            <div style={{ color: 'var(--color-ink-muted)', fontSize: '0.92rem' }}>
              Nossa equipe informa opções disponíveis e valores atualizados pelo telefone ou WhatsApp.
            </div>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Olá! Gostaria de saber mais sobre a categoria ${activeCategory.label}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <WhatsAppIcon />
            Perguntar sobre {activeCategory.label}
          </a>
        </div>
      </div>
    </section>
  );
}
