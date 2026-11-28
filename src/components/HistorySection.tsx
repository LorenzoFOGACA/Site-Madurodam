import { mediaAssets } from '../data/mediaData';
import { restaurantConfig } from '../data/restaurantConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SmartImage } from './SmartImage';

export function HistorySection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="historia"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container history__grid">
        <div className="history__media">
          <div className="history__frame">
            <SmartImage
              src={mediaAssets.history.src}
              alt={mediaAssets.history.alt}
              className="history__img"
            />
          </div>
          <div className="history__seal">
            <span className="history__seal-year">Desde {restaurantConfig.foundedYear}</span>
            <span className="history__seal-text">
              Tradição familiar acompanhando a história de Holambra
            </span>
          </div>
        </div>

        <div>
          <span className="eyebrow">Nossa História</span>
          <h2 className="section-title">
            Um restaurante familiar nascido em 1993 no coração de Holambra
          </h2>

          <div className="history__paragraphs">
            <p>
              Inaugurado em <strong>1993</strong> por <strong>Henk e Miet (Maria) Van Mierlo van den Broek</strong>,
              o Restaurante Madurodam começou em um espaço pequeno e acolhedor, com o propósito
              de servir refeições caseiras saborosas e receber bem moradores, trabalhadores e
              visitantes da cidade.
            </p>
            <p>
              O nome <strong>Madurodam</strong> homenageia a famosa cidade em miniatura localizada em Haia
              (Den Haag), na Holanda — uma referência carinhosa às dimensões compactas do primeiro
              endereço onde tudo começou.
            </p>
            <p>
              Ao longo de mais de três décadas, o restaurante cresceu junto com Holambra,
              mantendo a gestão familiar e unindo a fartura da culinária brasileira a pratos
              especiais que remetem à cultura holandesa.
            </p>
          </div>

          <div className="history__highlights">
            <div className="history__pill">
              <span className="history__pill-title">Gestão Familiar</span>
              <span className="history__pill-desc">
                Hospitalidade próxima que atravessa gerações desde 1993.
              </span>
            </div>
            <div className="history__pill">
              <span className="history__pill-title">Brasil & Holanda</span>
              <span className="history__pill-desc">
                Comida caseira do dia a dia e referências típicas holandesas.
              </span>
            </div>
            <div className="history__pill">
              <span className="history__pill-title">Para Todos</span>
              <span className="history__pill-desc">
                Ambiente preparado para famílias, profissionais e turistas.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
