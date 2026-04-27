'use client';

import { useRef } from 'react';

export default function Contact({ data = {} }) {
  const {
    whatsapp = '',
    email = '',
    linkedin = '',
  } = data;
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const msgRef = useRef(null);

  const handleSubmit = () => {
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    if (!name || !email) {
      alert('Harap isi nama dan email terlebih dahulu.');
      return;
    }
    alert(`✨ Terima kasih ${name}! Pesan Anda telah terkirim. Saya akan menghubungi Anda segera.`);
    nameRef.current.value = '';
    emailRef.current.value = '';
    msgRef.current.value = '';
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-wrapper" data-aos="zoom-in">
          <div className="contact-badge">
            <i className="fas fa-hand-peace" />{' '}Let&apos;s Connect
          </div>
          <h2>Mari Kolaborasi 🚀</h2>
          <div className="contact-desc">
            Punya proyek menarik? Atau butuh diskusi teknis? Saya siap membantu mewujudkan ide Anda.
          </div>

          <div className="contact-options">
            <div className="contact-chip">
              <i className="fab fa-whatsapp" />{' '}{whatsapp}
            </div>
            <div className="contact-chip">
              <i className="far fa-envelope" />{' '}{email}
            </div>
            <div className="contact-chip">
              <i className="fab fa-linkedin-in" />{' '}{linkedin}
            </div>
          </div>

          <div className="contact-form">
            <input
              type="text"
              placeholder="Nama lengkap"
              ref={nameRef}
              autoComplete="off"
            />
            <input
              type="email"
              placeholder="Alamat email"
              ref={emailRef}
              autoComplete="off"
            />
            <textarea
              rows={3}
              placeholder="Ceritakan ide atau kebutuhan proyek Anda..."
              ref={msgRef}
            />
            <button type="button" onClick={handleSubmit}>
              <i className="fas fa-paper-plane" />{' '}Kirim Pesan
            </button>
          </div>

          <div className="contact-note">
            <i className="fas fa-lock" />{' '}Data Anda aman • Respon dalam 1x24 jam
          </div>
        </div>
      </div>
    </section>
  );
}
