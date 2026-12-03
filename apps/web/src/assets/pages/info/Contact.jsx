import { useState, useEffect } from 'react';
import { CheckCircle, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import api from '../../../utils/api';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { setMeta } from '../../../utils/seo';
import toast from 'react-hot-toast';

const SUBJECTS = [
  { value: '', label: 'Select inquiry type' },
  { value: 'Bulk / B2B Order', label: 'Bulk / B2B Order' },
  { value: 'Product Question', label: 'Product Question' },
  { value: 'Technical Support', label: 'Technical Support' },
  { value: 'Shipping & Delivery', label: 'Shipping & Delivery' },
  { value: 'Returns & Warranty', label: 'Returns & Warranty' },
  { value: 'Partnership / Vendor', label: 'Partnership / Vendor' },
  { value: 'Other', label: 'Other' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setMeta({
      title: 'Contact Us | Macgly',
      description: 'Contact Macgly for help with orders, delivery, returns, GST invoices or selling on Macgly. Send us a message and our support team will get back to you.',
      canonical: 'https://www.macgly.com/info/contact',
    });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', form);
      setSent(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.error?.message || 'Could not send message. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
      <p className="text-secondary-500 mb-8">Have a question, bulk order enquiry, or need technical help? We're here.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact info */}
        <div className="space-y-6">
          <div>
            <h2 className="font-bold text-secondary-800 mb-4">Get in Touch</h2>
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'macglyshop@gmail.com' },
                { icon: Phone, label: 'Phone', value: '+91 99445 56683' },
                { icon: MapPin, label: 'Address', value: '9/83, E, 4th Street, T.Balan Nagar, Ganapathipudur, Coimbatore - 641006, Tamil Nadu, India' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={15} />
                  </div>
                  <div>
                    <p className="text-xs text-secondary-400 font-medium">{label}</p>
                    <p className="text-sm text-secondary-700">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary-50 rounded-xl p-4 text-sm text-secondary-600 space-y-1">
            <p className="font-semibold text-secondary-800">Business Hours</p>
            <p>Mon–Sat: 9:00 AM – 6:00 PM IST</p>
            <p>Sunday: Closed</p>
          </div>

          <a
            href="https://wa.me/919944556683?text=Hi%2C+I%27d+like+to+get+in+touch+with+Macgly."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm text-white transition-colors"
            style={{ background: '#25D366' }}
          >
            <MessageCircle size={16} />
            Quick reply on WhatsApp
          </a>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          {sent ? (
            <div className="card p-8 text-center space-y-3">
              <CheckCircle size={48} className="mx-auto text-green-500" />
              <h2 className="text-xl font-bold">Message Sent!</h2>
              <p className="text-secondary-500 text-sm">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button onClick={() => setSent(false)} className="text-sm text-primary-600 hover:underline font-medium">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Full Name" value={form.name} onChange={set('name')} required className="col-span-2 sm:col-span-1" />
                <Input label="Email" type="email" value={form.email} onChange={set('email')} required className="col-span-2 sm:col-span-1" />
              </div>
              <Input label="Phone (optional)" type="tel" value={form.phone} onChange={set('phone')} placeholder="Enter phone number" />
              <div className="space-y-1">
                <label className="block text-sm font-medium text-secondary-700">Inquiry Type *</label>
                <select
                  className="input w-full text-sm"
                  value={form.subject}
                  onChange={set('subject')}
                  required
                >
                  {SUBJECTS.map(({ value, label }) => (
                    <option key={value} value={value} disabled={value === ''}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-secondary-700">Message *</label>
                <textarea
                  className="input h-32 resize-none"
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Describe your enquiry, bulk order requirement, or technical question…"
                  required
                  maxLength={2000}
                />
                <p className="text-xs text-secondary-400 text-right">{form.message.length}/2000</p>
              </div>
              <Button type="submit" loading={loading} className="w-full">Send Message</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
