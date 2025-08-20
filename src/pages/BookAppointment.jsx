import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormField from '../components/FormField';
import Button from '../components/Button';
import { Calendar, Clock, User, Stethoscope, ClipboardList, AlertCircle, Info } from 'lucide-react';
// Helper function to get today's date in YYYY-MM-DD format for the date input min value
const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const BookAppointment = () => {
  const { user, isAuthenticated, userType, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    notes: '',
    visitType: 'initial'
  });
  const [doctors, setDoctors] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Only redirect if auth has finished loading and user is not authenticated
    if (!loading && (!isAuthenticated || userType !== 'user')) {
      navigate('/login');
      return;
    }
 
    if (isAuthenticated) { 
      const storedDoctors = JSON.parse(localStorage.getItem('doctors')) || [];
      setDoctors(storedDoctors.filter(doc => doc.status === 'active'));
    }
  }, [isAuthenticated, userType, navigate, loading]);

  const timeSlots = [
    { value: '09:00', label: '9:00 AM' },
    { value: '09:30', label: '9:30 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '10:30', label: '10:30 AM' },
    { value: '11:00', label: '11:00 AM' },
    { value: '11:30', label: '11:30 AM' },
    { value: '14:00', label: '2:00 PM' },
    { value: '14:30', label: '2:30 PM' },
    { value: '15:00', label: '3:00 PM' },
    { value: '15:30', label: '3:30 PM' },
    { value: '16:00', label: '4:00 PM' },
    { value: '16:30', label: '4:30 PM' },
    { value: '17:00', label: '5:00 PM' },
    { value: '17:30', label: '5:30 PM' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'reason') {
      const onlyLettersAndPunctuation = /^[a-zA-Z\s.,!?()-]*$/;
      if (!onlyLettersAndPunctuation.test(value)) {
        setErrors(prev => ({
          ...prev,
          [name]: 'Please enter only letters(no numbers)'
        }));
        return; 
      }
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
     
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.doctorId) {
      newErrors.doctorId = 'Please select a doctor';
    }
    
    if (!formData.appointmentDate) {
      newErrors.appointmentDate = 'Please select a date';
    } else {
      const selectedDate = new Date(formData.appointmentDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.appointmentDate = 'Please select a future date';
      }
    }
    
    if (!formData.appointmentTime) {
      newErrors.appointmentTime = 'Please select a time';
    }
    
    if (!formData.reason.trim()) {
      newErrors.reason = 'Please provide a reason for the appointment';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const selectedDoctor = doctors.find(doc => doc.id === formData.doctorId);
      
      // Create appointment object
      const appointment = {
        id: Date.now().toString(),
        userId: user.id,
        doctorId: formData.doctorId,
        doctorName: `${selectedDoctor.firstName} ${selectedDoctor.lastName}`,
        doctorSpecialty: selectedDoctor.specialty,
        patientName: `${user.firstName} ${user.lastName}`,
        patientEmail: user.email,
        appointmentDate: `${formData.appointmentDate}T${formData.appointmentTime}:00`,
        reason: formData.reason,
        notes: formData.notes,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // Save to localStorage
      const existingAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
      const updatedAppointments = [...existingAppointments, appointment];
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));

      // Reset form and navigate
      setFormData({
        doctorId: '',
        appointmentDate: '',
        appointmentTime: '',
        reason: '',
        notes: ''
      });

      navigate('/appointments', { 
        state: { message: 'Appointment booked successfully!' } 
      });
    } catch (error) {
      setErrors({ general: 'Failed to book appointment. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const doctorOptions = doctors.map(doctor => ({
    value: doctor.id,
    label: `Dr. ${doctor.firstName} ${doctor.lastName} - ${doctor.specialty} ($${doctor.consultationFee})`
  }));

  if (loading || !user) {
    return (
      <div className="loading">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="book-appointment">
      <div className="container">
        <div className="page-header">
          <h1>Book Appointment</h1>
          <p>Schedule your visit with our expert doctors</p>
        </div>

        <div className="appointment-form-container">
          <form onSubmit={handleSubmit} className="appointment-form">
            {errors.general && (
              <div className="error-message">
                <AlertCircle size={18} />
                {errors.general}
              </div>
            )}

            <div className="info-banner">
              <Info size={18} />
              <p>Please fill out the form below to schedule your appointment. Required fields are marked with an asterisk (*).</p>
            </div> 
            <div className="patient-info">
              <h3><User size={20} className="section-icon" /> Patient Information</h3>
              <div className="patient-details">
                <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Phone:</strong> {user.phone || 'Not provided'}</p>
              </div>
            </div>

            <div className="form-section">
              <h3><Stethoscope size={20} className="section-icon" /> Doctor Selection</h3>
              <FormField
                type="select"
                label="Select Doctor"
                name="doctorId"
                value={formData.doctorId}
                onChange={handleInputChange}
                options={doctorOptions}
                placeholder="Choose a doctor"
                required
                error={errors.doctorId}
              />
            </div>

            <div className="form-section">
              <h3><Calendar size={20} className="section-icon" /> Schedule Appointment</h3>
              <div className="form-row">
                <FormField
                  type="date"
                  label="Appointment Date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleInputChange}
                  required
                  error={errors.appointmentDate}
                  className="date-input"
                  min={getTodayDate()}
                />

                <FormField
                  type="select"
                  label="Appointment Time"
                  name="appointmentTime"
                  value={formData.appointmentTime}
                  onChange={handleInputChange}
                  options={timeSlots}
                  placeholder="Select time"
                  required
                  error={errors.appointmentTime}
                />
              </div>
              <div className="slot-availability-note">
                <Clock size={16} className="note-icon" />
                <span>Appointment slots are shown in your local timezone</span>
              </div>
            </div>

            {/* Reason for Visit */}
            <FormField
              type="textarea"
              label="Reason for Visit"
              name="reason"
              value={formData.reason}
              onChange={handleInputChange}
              placeholder="Please describe your symptoms or reason for the appointment (letters only)"
              required
              error={errors.reason}
            />

            <div className="form-section">
              <div className="appointment-info-box">
                <AlertCircle size={16} className="info-icon" />
                <p className="info-text">
                  Please arrive 15 minutes before your scheduled appointment. 
                  You can reschedule or cancel up to 24 hours before your appointment without a fee.
                </p>
              </div>
            </div>

            <div className="form-actions">
              <Button
                type="submit"
                loading={isSubmitting}
                size="large"
                className="submit-btn"
              >
                {isSubmitting ? 'Booking Appointment...' : 'Book Appointment'}
              </Button>
              
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/dashboard')}
                size="large"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;