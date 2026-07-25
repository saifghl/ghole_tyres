import React, { useState } from 'react';
import '../styles/sellSection.css';

export default function BookingForm({ showToast, initialService }) {
  const getMappedService = (serviceName) => {
    if (!serviceName) return 'Wheel Alignment & Balancing';
    if (serviceName.includes('Repair')) return 'Tyre Repair / Vulcanization';
    if (serviceName.includes('Balancing') || serviceName.includes('Alignment')) return 'Wheel Alignment & Balancing';
    if (serviceName.includes('Diagnostics') || serviceName.includes('Safety')) return 'Tread & Safety Diagnostics';
    return serviceName;
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleType: '',
    serviceType: getMappedService(initialService),
    preferredDate: '',
    preferredTime: '07:00 AM - 9:00 AM',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, serviceType: getMappedService(initialService) }));
    }
  }, [initialService]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        showToast('Opening WhatsApp... Please click SEND to complete your request!', 'success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          vehicleType: '',
          serviceType: 'Wheel Alignment & Balancing',
          preferredDate: '',
          preferredTime: '09:00 AM - 11:00 AM',
          notes: '',
        });
        if (result.whatsappUrl) {
          setTimeout(() => {
            window.location.href = result.whatsappUrl;
          }, 300);
        }
      } else {
        showToast(result.message || 'Failed to send booking. Please try again.', 'error');
      }
    } catch (err) {
      showToast('An error occurred. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="glass-panel form-container" onSubmit={handleSubmit}>
      <h3 className="form-title">Schedule a Service</h3>
      <p className="form-subtitle">Pick a service and your preferred slot. We will confirm your appointment via email or call.</p>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="book-name">Full Name</label>
          <input
            type="text"
            id="book-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Full Name"
          />
        </div>

        <div className="form-grid-2-col">
          <div className="form-group">
            <label htmlFor="book-email">Email Address</label>
            <input
              type="email"
              id="book-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="[EMAIL_ADDRESS]"
            />
          </div>
          <div className="form-group">
            <label htmlFor="book-phone">Phone Number</label>
            <input
              type="tel"
              id="book-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+91 1234567890"
            />
          </div>
        </div>

        <div className="form-grid-2-col">
          <div className="form-group">
            <label htmlFor="book-vehicle">Vehicle Make & Model</label>
            <input
              type="text"
              id="book-vehicle"
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
              required
              placeholder="e.g. Toyota Camry 2021"
            />
          </div>
          <div className="form-group">
            <label htmlFor="book-service">Service Required</label>
            <select
              id="book-service"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
            >
              <option value="Tyre Repair / Vulcanization">Tyre Repair / Vulcanization</option>
              <option value="Wheel Alignment & Balancing">Wheel Alignment & Balancing</option>
              <option value="Tread & Safety Diagnostics">Tread & Safety Diagnostics</option>
              <option value="Full Tyre Replacement">Full Tyre Replacement</option>
            </select>
          </div>
        </div>

        <div className="form-grid-2-col">
          <div className="form-group">
            <label htmlFor="book-date">Preferred Date</label>
            <input
              type="date"
              id="book-date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="book-time">Preferred Time Window</label>
            <select
              id="book-time"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
            >
              <option value="07:00 AM - 09:00 AM">07:00 AM - 09:00 AM</option>
              <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
              <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
              <option value="01:00 PM - 03:00 PM">01:00 PM - 03:00 PM</option>
              <option value="03:00 PM - 05:00 PM">03:00 PM - 05:00 PM</option>
              <option value="05:00 PM - 07:00 PM">05:00 PM - 07:00 PM</option>
              <option value="07:00 PM - 09:00 PM">07:00 PM - 09:00 PM</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="book-notes">Additional Requests / Notes</label>
          <textarea
            id="book-notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Let us know if you have specific requests or questions..."
            rows="3"
          />
        </div>

        <button type="submit" className="btn btn-primary form-submit-btn" disabled={loading}>
          {loading ? 'Requesting booking...' : 'Request Appointment'}
        </button>
      </div>
    </form>
  );
}
