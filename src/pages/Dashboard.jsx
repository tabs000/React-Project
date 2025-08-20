import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Dashboard = () => {
  const { user, isAuthenticated, userType } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({
    upcoming: 0,
    completed: 0,
    cancelled: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || userType !== 'user') {
      navigate('/login');
      return;
    }

    // Load user appointments from localStorage
    loadUserAppointments();
  }, [isAuthenticated, userType, navigate, user]);

  const loadUserAppointments = () => {
    if (!user) return;
    
    const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const userAppointments = allAppointments.filter(apt => apt.userId === user.id);
    
    // Sort by date (newest first)
    const sortedAppointments = userAppointments.sort((a, b) => 
      new Date(b.appointmentDate) - new Date(a.appointmentDate)
    );
    
    setAppointments(sortedAppointments);
    
    // Calculate stats
    const upcoming = userAppointments.filter(apt => 
      apt.status === 'scheduled' && new Date(apt.appointmentDate) > new Date()
    ).length;
    
    const completed = userAppointments.filter(apt => 
      apt.status === 'completed'
    ).length;
    
    const cancelled = userAppointments.filter(apt => 
      apt.status === 'cancelled'
    ).length;
    
    setStats({ upcoming, completed, cancelled });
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

  if (!user) {
    return (
      <div className="dashboard-loading">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome, {user.firstName} {user.lastName}!</h1>
            <p>Manage your appointments and health information</p>
          </div>
        </div>

        {/* User Info Card */}
        <div className="dashboard-section user-info-card">
          <h2 className="section-title">Your Information</h2>
          <div className="user-details">
            <div className="detail-item">
              <strong>Email:</strong> {user.email}
            </div>
            <div className="detail-item">
              <strong>Phone:</strong> {user.phone}
            </div>
            {user.address && (
              <div className="detail-item">
                <strong>Address:</strong> {user.address}
              </div>
            )}
            <div className="detail-item">
              <strong>Member Since:</strong> {new Date(user.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number highlight">{stats.upcoming}</div>
            <div className="stat-label">Upcoming Appointments</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.completed}</div>
            <div className="stat-label">Completed Appointments</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.cancelled}</div>
            <div className="stat-label">Cancelled Appointments</div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="dashboard-section">
          <h2 className="section-title">Quick Actions</h2>
          <div className="flex gap-4 flex-wrap">
            <Button onClick={() => navigate('/book')}>
              Book New Appointment
            </Button>
            <Button 
              onClick={() => navigate('/appointments')} 
              variant="secondary"
            >
              View All Appointments
            </Button>
            <Button 
              onClick={() => navigate('/prescriptions')} 
              variant="outline"
            >
              View Prescriptions
            </Button>
          </div>
        </div>

        {/* Featured Doctors Section */}
        <div className="dashboard-section">
          <h2 className="section-title">Featured Doctors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="dashboard-card">
              <div className="doctor-card-header">
                <h3>Dr. Sarah Johnson</h3>
                <p className="doctor-specialty">Cardiology</p>
              </div>
              <div className="doctor-availability">
                <p className="availability-status available">Available Today</p>
                <Button onClick={() => navigate('/book')} size="small" variant="outline">
                  Book Appointment
                </Button>
              </div>
            </div>
            
            <div className="dashboard-card">
              <div className="doctor-card-header">
                <h3>Dr. Michael Chen</h3>
                <p className="doctor-specialty">Neurology</p>
              </div>
              <div className="doctor-availability">
                <p className="availability-status available">Available Today</p>
                <Button onClick={() => navigate('/book')} size="small" variant="outline">
                  Book Appointment
                </Button>
              </div>
            </div>
            
            <div className="dashboard-card">
              <div className="doctor-card-header">
                <h3>Dr. Emily Rodriguez</h3>
                <p className="doctor-specialty">Pediatrics</p>
              </div>
              <div className="doctor-availability">
                <p className="availability-status">Next Available: Tomorrow</p>
                <Button onClick={() => navigate('/book')} size="small" variant="outline">
                  Book Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
