import { useCallback, useEffect, useMemo, useState } from 'react';
import { mediaAssets, type GalleryItem } from '../data/mediaData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';
import { SmartImage } from './SmartImage';

type FilterType = 'Todas' | GalleryItem['category'];

const filters: FilterType[] = ['Todas', 'Pratos', 'Buffet', 'Pizzas', 'Ambiente'];

export function GallerySection() {
  const [filter, setFilter] = useState<FilterType>('Todas');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const items = useMemo(() => {
    if (filter === 'Todas') return mediaAssets.gallery;
    return mediaAssets.gallery.filter((item) => item.category === filter);
  }, [filter]);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="galeria"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <span className="eyebrow">Galeria</span>
        <h2 className="section-title">À mesa com o Madurodam</h2>
        <p className="section-lead">
          Clique em qualquer fotografia para ampliar. Todas as imagens podem ser substituídas
          pelos registros oficiais do seu salão e pratos em <code>src/data/mediaData.ts</code>.
        </p>

        <div className="gallery__filters" role="group" aria-label="Filtrar fotografias">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`gallery__filter ${filter === f ? 'is-active' : ''}`}
              onClick={() => {
                setFilter(f);
                setSelectedIndex(null);
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Ampliar foto: ${item.title}`}
            >
              <SmartImage
                src={item.src}
                alt={item.alt}
                className="gallery-card__img"
              />
              <span className="gallery-card__caption">
                <span className="gallery-card__cat">{item.category}</span>
                <span className="gallery-card__title">{item.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label="Fechar visualização"
            onClick={closeModal}
          >
            <CloseIcon />
          </button>

          <div className="lightbox__dialog">
            <div className="lightbox__stage">
              <SmartImage
                src={activeItem.src}
                alt={activeItem.alt}
                className="lightbox__img"
                loading="eager"
              />
            </div>

            <div className="lightbox__nav">
              <div>
                <div style={{ fontSize: '0.78rem', color: '#F4D394', textTransform: 'uppercase' }}>
                  {activeItem.category}
                </div>
                <strong>{activeItem.title}</strong>
              </div>

              <div className="lightbox__arrows">
                <button
                  type="button"
                  className="lightbox__arrow"
                  aria-label="Foto anterior"
                  onClick={showPrev}
                >
                  <ChevronLeftIcon />
                </button>
                <button
                  type="button"
                  className="lightbox__arrow"
                  aria-label="Próxima foto"
                  onClick={showNext}
                >
                  <ChevronRightIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
