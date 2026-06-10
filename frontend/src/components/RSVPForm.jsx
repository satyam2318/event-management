import { useState } from 'react';
import { submitRSVP } from '../services/api';

export default function RSVPForm({ eventId, onSuccess }) {
  const [formData, setFormData] = useState({ name: '', email: '', plusOne: false });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.email.trim()) e.email = 'Email is required';
    else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) e.email = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await submitRSVP(eventId, formData);
      onSuccess?.();
      setFormData({ name: '', email: '', plusOne: false });
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'Submission failed' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">RSVP</h2>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Name <span className="text-red-500">*</span></label>
        <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
          className={`w-full px-3 py-2 border rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`} />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Email <span className="text-red-500">*</span></label>
        <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
          className={`w-full px-3 py-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>
      <div className="mb-6">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={formData.plusOne} onChange={e => setFormData({...formData, plusOne: e.target.checked})} />
          <span>I'm bringing a +1</span>
        </label>
      </div>
      {errors.submit && <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">{errors.submit}</div>}
      <button type="submit" disabled={submitting}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:bg-gray-400">
        {submitting ? 'Submitting...' : 'Submit RSVP'}
      </button>
    </form>
  );
}
