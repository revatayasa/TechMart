import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../CartContext'

function fmt(n) { return "Rp " + n.toLocaleString("id-ID") }

function Checkout() {
  const navigate = useNavigate()
  const { cart, total } = useCart()
  const [form, setForm] = useState({ nama: '', email: '', alamat: '', kota: '', hp: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = () => {
    if (!form.nama || !form.email || !form.alamat || !form.kota || !form.hp) {
      alert('Mohon lengkapi semua form!')
      return
    }
    setSubmitted(true)
  }

  if (submitted) return (
    <div style={{ fontFamily: 'sans-serif', color: '#111', maxWidth: '500px', margin: '0 auto', padding: '4rem 2rem', textAlign: 'center' }}>
      <div style={{ fontSize: '64px', marginBottom: '1.5rem' }}>🎉</div>
      <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '1rem' }}>Pesanan Berhasil!</h1>
      <p style={{ color: '#888', fontSize: '15px', marginBottom: '2rem' }}>Terima kasih {form.nama}! Pesananmu sedang diproses dan akan dikirim ke {form.kota}.</p>
      <button onClick={() => navigate('/')} style={{ padding: '12px 32px', backgroundColor: '#111', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' }}>
        Kembali ke Home
      </button>
    </div>
  )

  return (
    <div style={{ fontFamily: 'sans-serif', color: '#111', maxWidth: '900px', margin: '0 auto', padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>

      {/* Form */}
      <div>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '2rem' }}>Checkout</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { label: 'Nama Lengkap', name: 'nama', type: 'text', placeholder: 'John Doe' },
            { label: 'Email', name: 'email', type: 'email', placeholder: 'john@email.com' },
            { label: 'No. HP', name: 'hp', type: 'text', placeholder: '08xxxxxxxxxx' },
            { label: 'Alamat Lengkap', name: 'alamat', type: 'text', placeholder: 'Jl. Merdeka No. 1' },
            { label: 'Kota', name: 'kota', type: 'text', placeholder: 'Bandung' },
          ].map(field => (
            <div key={field.name}>
              <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px', color: '#555' }}>{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={handleChange}
                style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e5e5', borderRadius: '8px', fontSize: '14px', outline: 'none' }}
              />
            </div>
          ))}

          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px', color: '#555' }}>Metode Pembayaran</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Transfer Bank', 'COD', 'QRIS'].map(m => (
                <div key={m} style={{ flex: 1, border: '1px solid #e5e5e5', borderRadius: '8px', padding: '10px', textAlign: 'center', fontSize: '13px', cursor: 'pointer' }}>{m}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Ringkasan */}
      <div style={{ border: '1px solid #e5e5e5', borderRadius: '12px', padding: '1.5rem', position: 'sticky', top: '80px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '1rem' }}>Ringkasan Pesanan</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '1rem' }}>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span style={{ color: '#555' }}>{item.emoji} {item.name} x{item.qty}</span>
              <span style={{ fontWeight: '600' }}>{fmt(item.price * item.qty)}</span>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '15px', marginBottom: '1rem' }}>
          <span>Total</span>
          <span>{fmt(total)}</span>
        </div>
        <button onClick={handleSubmit} style={{ width: '100%', padding: '12px', backgroundColor: '#111', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' }}>
          Pesan Sekarang 🎉
        </button>
      </div>

    </div>
  )
}

export default Checkout