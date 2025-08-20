import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/Button';

const Appointments = () => {
  const { user, isAuthenticated, userType, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Only redirect if auth has finished loading and user is not authenticated
    if (!authLoading && (!isAuthenticated || userType !== 'user')) {
      navigate('/login');
      return;
    }

    // Only proceed if user is authenticated
    if (isAuthenticated && user) {
      // Show success message if coming from booking
      if (location.state?.message) {
        setMessage(location.state.message);
        // Clear the message after 5 seconds
        setTimeout(() => setMessage(''), 5000);
      }

      loadAppointments();
    }
  }, [isAuthenticated, userType, navigate, user, location.state, authLoading]);

  const loadAppointments = () => {
    if (!user) return;
    
    const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const userAppointments = allAppointments.filter(apt => apt.userId === user.id);
    
    // Sort by date (newest first)
    const sortedAppointments = userAppointments.sort((a, b) => 
      new Date(b.appointmentDate) - new Date(a.appointmentDate)
    );
    
    setAppointments(sortedAppointments);
    setLoading(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'status-scheduled';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      case 'pending': return 'status-pending';
      default: return 'status-default';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const cancelAppointment = (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
      const updatedAppointments = allAppointments.map(apt => 
        apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
      );
      
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
      loadAppointments(); // Refresh the list
      setMessage('Appointment cancelled successfully');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="loading">
        <p>Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="view-appointments">
      <div className="container">
        <div className="page-header">
          <h1>My Appointments</h1>
          <p>View and manage your scheduled appointments</p>
        </div>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {appointments.length === 0 ? (
          <div className="empty-state">
            <h3>No appointments found</h3>
            <p>You haven't booked any appointments yet.</p>
            <Button onClick={() => navigate('/book')}>
              Book Your First Appointment
            </Button>
          </div>
        ) : (
          <div className="appointments-list">
            {appointments.map(appointment => (
              <div key={appointment.id} className="appointment-card">
                <div className="appointment-header">
                  <div className="doctor-info">
                    <h3>Dr. {appointment.doctorName}</h3>
                    <p className="specialty">{appointment.doctorSpecialty}</p>
                  </div>
                  <div className={`appointment-status ${getStatusColor(appointment.status)}`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </div>
                </div>

                <div className="appointment-details">
                  <div className="detail-item">
                    <div>
                      <strong>Date & Time</strong>
                      <p>{formatDate(appointment.appointmentDate)}</p>
                    </div>
                  </div>

                  {appointment.reason && (
                    <div className="detail-item">
                      <div>
                        <strong>Reason</strong>
                        <p>{appointment.reason}</p>
                      </div>
                    </div>
                  )}

                  {appointment.notes && (
                    <div className="detail-item">
                      <div>
                        <strong>Notes</strong>
                        <p>{appointment.notes}</p>
                      </div>
                    </div>
                  )}

                  <div className="detail-item">
                    <div>
                      <strong>Patient Email</strong>
                      <p>{appointment.patientEmail}</p>
                    </div>
                  </div>

                  <div className="detail-item">
                    <div>
                      <strong>Booked On</strong>
                      <p>{new Date(appointment.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                <div className="appointment-actions">
                  {appointment.status === 'pending' && (
                    <div className="pending-message">
                      <p>Waiting for doctor approval</p>
                    </div>
                  )}
                  
                  {(appointment.status === 'pending' || appointment.status === 'scheduled') && (
                    <Button
                      onClick={() => cancelAppointment(appointment.id)}
                      variant="danger"
                      size="small"
                    >
                      Cancel Appointment
                    </Button>
                  )}

                  {appointment.status === 'completed' && (
                    <div className="completed-message">
                      <p>Appointment completed</p>
                      <Button
                        onClick={() => navigate('/prescriptions')}
                        variant="outline"
                        size="small"
                      >
                        View Prescriptions
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="page-actions">
          <Button onClick={() => navigate('/book')} size="large">
            Book New Appointment
          </Button>
          <Button 
            onClick={() => navigate('/dashboard')} 
            variant="secondary" 
            size="large"
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
