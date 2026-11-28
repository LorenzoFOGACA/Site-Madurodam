import { useState, type FormEvent } from 'react';
import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MailIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export function ContactSection() {
  const [customerName, setCustomerName] = useState('');
  const [topic, setTopic] = useState('Informações sobre cardápio e horários');
  const [notes, setNotes] = useState('');
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parts = [
      `Olá, equipe do ${restaurantConfig.name}!`,
      customerName.trim() ? `Meu nome é ${customerName.trim()}.` : '',
      `Assunto: ${topic}.`,
      notes.trim() ? `Mensagem: ${notes.trim()}` : '',
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(parts.join(' ')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contato"
      ref={ref}
      className={`section section--sand reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container contact__grid">
        <div>
          <span className="eyebrow">Contato</span>
          <h2 className="section-title">Fale diretamente com a nossa equipe</h2>
          <p className="section-lead">
            Entre em contato por telefone ou WhatsApp para confirmar horários, consultar o
            cardápio do dia, tirar dúvidas sobre marmitex ou verificar disponibilidade para
            grupos e eventos.
          </p>

          <div className="contact__cards">
            {restaurantConfig.contact.phones.map((phone) => (
              <a key={phone.display} href={phone.href} className="contact-item">
                <span className="contact-item__icon">
                  <PhoneIcon />
                </span>
                <span>
                  <span className="contact-item__label">Telefone fixo</span>
                  <span className="contact-item__value">{phone.display}</span>
                </span>
              </a>
            ))}

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span
                className="contact-item__icon"
                style={{ backgroundColor: 'rgba(31, 122, 76, 0.12)', color: 'var(--color-whatsapp)' }}
              >
                <WhatsAppIcon />
              </span>
              <span>
                <span className="contact-item__label">Atendimento rápido</span>
                <span className="contact-item__value">
                  {restaurantConfig.contact.whatsappDisplay || 'Conversar pelo WhatsApp'}
                </span>
              </span>
            </a>

            <a href={`mailto:${restaurantConfig.contact.email}`} className="contact-item">
              <span className="contact-item__icon">
                <MailIcon />
              </span>
              <span>
                <span className="contact-item__label">E-mail</span>
                <span className="contact-item__value">{restaurantConfig.contact.email}</span>
              </span>
            </a>
          </div>
        </div>

        {/* Compositor real que abre o WhatsApp com a mensagem montada (sem envio falso) */}
        <form className="contact-box" onSubmit={handleWhatsAppSubmit}>
          <h3 className="contact-box__title">Mensagem rápida no WhatsApp</h3>
          <p className="contact-box__desc">
            Preencha os campos abaixo para iniciar sua conversa já com o assunto definido.
          </p>

          <div className="form-group">
            <label htmlFor="wa-name" className="form-label">
              Seu nome (opcional)
            </label>
            <input
              id="wa-name"
              type="text"
              className="form-control"
              placeholder="Como gostaria de ser chamado(a)?"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="wa-topic" className="form-label">
              Assunto
            </label>
            <select
              id="wa-topic"
              className="form-control"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option>Informações sobre cardápio e horários</option>
              <option>Marmitex e atendimento empresarial</option>
              <option>Reserva para família, grupo ou evento</option>
              <option>Outro assunto</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="wa-notes" className="form-label">
              Sua mensagem (opcional)
            </label>
            <textarea
              id="wa-notes"
              rows={3}
              className="form-control"
              placeholder="Escreva sua dúvida ou preferência..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn--whatsapp" style={{ width: '100%' }}>
            <WhatsAppIcon />
            Iniciar conversa no WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
                                                                             }
