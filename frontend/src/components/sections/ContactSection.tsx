import { useState, type FormEvent } from 'react';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { submitContact } from '../../api/client';
import { InView } from '../motion/InView';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await submitContact(form);
      setStatus(res.success ? 'success' : 'error');
      if (res.success) setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="bg-ink py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <InView>
          <p className="font-serif text-2xl md:text-3xl font-semibold text-cream leading-snug mb-4">
            Estoy en busca de nuevas aventuras profesionales donde pueda aprender, crecer y dar alas a mi imaginación.
          </p>
          <p className="font-sans text-cream/60 mb-12">
            ¿Tienes un proyecto interesante? ¡Hablemos!
          </p>
        </InView>

        <InView delay={0.2}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block font-mono text-xs text-cream/50 mb-2 uppercase tracking-wider">
                  Nombre
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-cream/5 border border-cream/10 rounded-lg px-4 py-3 text-cream font-sans text-sm placeholder:text-cream/30 focus:outline-none focus:border-accent transition-colors duration-200"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="email" className="block font-mono text-xs text-cream/50 mb-2 uppercase tracking-wider">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-cream/5 border border-cream/10 rounded-lg px-4 py-3 text-cream font-sans text-sm placeholder:text-cream/30 focus:outline-none focus:border-accent transition-colors duration-200"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block font-mono text-xs text-cream/50 mb-2 uppercase tracking-wider">
                Asunto
              </label>
              <input
                id="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full bg-cream/5 border border-cream/10 rounded-lg px-4 py-3 text-cream font-sans text-sm placeholder:text-cream/30 focus:outline-none focus:border-accent transition-colors duration-200"
                placeholder="Asunto del mensaje"
              />
            </div>

            <div>
              <label htmlFor="message" className="block font-mono text-xs text-cream/50 mb-2 uppercase tracking-wider">
                Mensaje
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-cream/5 border border-cream/10 rounded-lg px-4 py-3 text-cream font-sans text-sm placeholder:text-cream/30 focus:outline-none focus:border-accent transition-colors duration-200 resize-none"
                placeholder="Tu mensaje..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-sans font-medium px-6 py-3 rounded-lg transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? (
                <><Loader2 size={18} className="animate-spin" /> Enviando...</>
              ) : (
                <><Send size={18} /> Enviar mensaje</>
              )}
            </button>

            {status === 'success' && (
              <div className="flex items-center gap-2 text-green-400 font-sans text-sm">
                <CheckCircle size={18} />
                ¡Mensaje enviado correctamente!
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-400 font-sans text-sm">
                <AlertCircle size={18} />
                Error al enviar. Inténtalo de nuevo.
              </div>
            )}
          </form>
        </InView>
      </div>
    </section>
  );
}
