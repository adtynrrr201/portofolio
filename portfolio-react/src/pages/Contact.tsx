import React, { useState, type FormEvent } from 'react'
import { ApiService } from '../services/api'

export default function Contact(): React.ReactElement {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    ApiService.contact({ name, email, message })
      .then(() => setSubmitted(true))
      .catch(() => alert('Gagal mengirim pesan'))
  }

  if (submitted) {
    return (
      <div className="alert-success">
        <h4>Terima Kasih!</h4>
        <p>Pesan Anda sudah kami terima. Kami akan segera menghubungi Anda.</p>
      </div>
    )
  }

  return (
    <section className="section">
      <h1 className="title text-center">Hubungi Kami</h1>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nama</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Pesan</label>
          <textarea
            id="message"
            rows={4}
            value={message}
            onChange={e => setMessage(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn">
          Kirim Pesan
        </button>
      </form>
    </section>
  )
}
