import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    setSent(true)
  }

  return (
    <div className="contact">
      <div className="contact-header">
        <h1 className="page-title">Get in <span className="gradient-text">Touch</span></h1>
        <p className="page-sub">Have a question or want to work together? Fill out the form below.</p>
      </div>

      {sent ? (
        <div className="success-box">
          <span className="success-icon">✓</span>
          <h2>Message sent!</h2>
          <p>Thanks, {form.name}. We'll get back to you at <strong>{form.email}</strong> soon.</p>
          <button onClick={() => { setForm({ name:'', email:'', message:'' }); setSent(false) }}>Send another</button>
        </div>
      ) : (
        <div className="form-card">
          <div className="form-row">
            <div className="field">
              <label>Name</label>
              <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} />
            </div>
            <div className="field">
              <label>Email</label>
              <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
            </div>
          </div>
          <div className="field">
            <label>Message</label>
            <textarea name="message" placeholder="What's on your mind?" rows={5} value={form.message} onChange={handleChange} />
          </div>
          <button className="submit-btn" onClick={handleSubmit}>Send Message →</button>
        </div>
      )}
    </div>
  )
}
