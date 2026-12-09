import { useState } from 'react'

const emptyForm = { name: '', email: '', subject: '', message: '' }

function Enquiry() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // null | 'error' | 'success'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // returns an object like { email: 'Enter a valid email' }; empty object = form is valid
  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name'
    if (!form.email.trim()) err.email = 'Please enter your email'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address'
    if (!form.subject.trim()) err.subject = 'Please enter a subject'
    if (!form.message.trim()) err.message = 'Please write a short message'
    return err
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)

    if (Object.keys(err).length > 0) {
      setStatus('error')
    } else {
      // no backend needed for this task, so we only show a success message
      setStatus('success')
      setForm(emptyForm)
    }
  }

  // small helper so every field is written the same way
  const field = (name, label, type = 'text') => (
    <div className={errors[name] ? 'form-group has-error' : 'form-group'}>
      {type === 'textarea' ? (
        <textarea id={name} name={name} rows="4" placeholder=" " value={form[name]} onChange={handleChange} />
      ) : (
        <input id={name} name={name} type={type} placeholder=" " value={form[name]} onChange={handleChange} />
      )}
      <label htmlFor={name}>{label}</label>
      {errors[name] && <span className="error">{errors[name]}</span>}
    </div>
  )

  return (
    <section id="enquiry" className="section contact">
      <div className="container contact-layout">
        <div className="contact-left">
          <p className="eyebrow">Let's Connect</p>
          <h2>Get In <em>Touch</em></h2>
          <p className="contact-intro">
            If you are looking for customized playing cards, promotional cards,
            educational cards, flash cards, poker cards or branded card games,
            A India Print House is ready to help. Send us an enquiry and tell us
            about the deck you have in mind.
          </p>
          <p className="contact-quote">"From ideas to finished cards, we bring creativity to every print."</p>

          {/* placeholder details, not the real business's contact info */}
          <div className="contact-info">
            <div className="ci-item">
              <span className="ci-ico">✉</span>
              <div><strong>Email</strong><span>hello@example.com</span></div>
            </div>
            <div className="ci-item">
              <span className="ci-ico">☏</span>
              <div><strong>Phone</strong><span>+91 00000 00000</span></div>
            </div>
            <div className="ci-item">
              <span className="ci-ico">⌖</span>
              <div><strong>Address</strong><span>Address placeholder</span></div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {field('name', 'Full Name')}
          {field('email', 'Email Address', 'email')}
          {field('subject', 'Subject')}
          {field('message', 'Your Message', 'textarea')}

          {status === 'error' && (
            <div className="cf-status cf-error" role="alert">Please fill in all required fields.</div>
          )}
          {status === 'success' && (
            <div className="cf-status cf-success" role="status">
              Thank you! Your enquiry has been submitted. We will contact you soon.
            </div>
          )}

          <button type="submit" className="form-submit">
            <span>Send Message</span>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </form>
      </div>
    </section>
  )
}

export default Enquiry
