import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Prescriptions = () => {
  const { user, isAuthenticated, userType, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Only redirect if auth has finished loading and user is not authenticated
    if (!authLoading && (!isAuthenticated || userType !== 'user')) {
      navigate('/login');
      return;
    }

    // Only load prescriptions if user is authenticated
    if (isAuthenticated && user) {
      loadPrescriptions();
    }
  }, [isAuthenticated, userType, navigate, user, authLoading]);

  const loadPrescriptions = () => {
    if (!user) return;
    
    // Load prescriptions from localStorage
    const allPrescriptions = JSON.parse(localStorage.getItem('prescriptions')) || [];
    const userPrescriptions = allPrescriptions.filter(prescription => 
      prescription.patientId === user.id
    );
    
    // Sort by date (newest first)
    const sortedPrescriptions = userPrescriptions.sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
    
    setPrescriptions(sortedPrescriptions);
    setLoading(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const downloadPrescription = (prescription) => {
    // Create a simple text format for download
    let content = `PRESCRIPTION\n\n`;
    content += `Patient: ${prescription.patientName}\n`;
    content += `Department: ${prescription.department}\n`;
    content += `Date: ${formatDate(prescription.createdAt)}\n`;
    content += `Diagnosis: ${prescription.diagnosis}\n\n`;
    content += `MEDICATIONS:\n`;
    
    prescription.medications.forEach((med, index) => {
      content += `${index + 1}. ${med.name}\n`;
      content += `   Dosage: ${med.dosage}\n`;
      content += `   Frequency: ${med.frequency}\n`;
      content += `   Duration: ${med.duration}\n`;
      if (med.instructions) {
        content += `   Instructions: ${med.instructions}\n`;
      }
      content += '\n';
    });

    if (prescription.notes) {
      content += `NOTES:\n${prescription.notes}\n`;
    }

    // Create and download file
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `prescription-${prescription.id}-${prescription.createdAt.split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  if (authLoading || loading) {
    return (
      <div className="loading">
        <p>Loading prescriptions...</p>
      </div>
    );
  }

  return (
    <div className="prescription-viewer">
      <div className="container">
        <div className="page-header">
          <h1>My Prescriptions</h1>
          <p>View and manage your prescription history</p>
        </div>

        {prescriptions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💊</div>
            <h3>No prescriptions found</h3>
            <p>
              You don't have any prescriptions yet. Prescriptions will appear here 
              after your appointments are completed.
            </p>
            <Button onClick={() => navigate('/appointments')}>
              View My Appointments
            </Button>
          </div>
        ) : (
          <div className="prescriptions-list">
            {prescriptions.map(prescription => (
              <div key={prescription.id} className="prescription-card">
                <div className="prescription-header">
                  <div className="prescription-info">
                    <h3>Department: {prescription.department}</h3>
                    <p className="department">{prescription.department}</p>
                    <p className="date">Prescribed on {formatDate(prescription.createdAt)}</p>
                  </div>
                  <Button 
                    onClick={() => downloadPrescription(prescription)}
                    variant="outline"
                    size="small"
                  >
                    📥 Download
                  </Button>
                </div>

                {prescription.diagnosis && (
                  <div className="diagnosis-section">
                    <h4>Diagnosis</h4>
                    <p>{prescription.diagnosis}</p>
                  </div>
                )}

                <div className="medications-section">
                  <h4>Medications</h4>
                  <div className="medications-list">
                    {prescription.medications.map((medication, index) => (
                      <div key={index} className="medication-item">
                        <div className="medication-header">
                          <h5>{medication.name}</h5>
                          <span className="dosage">{medication.dosage}</span>
                        </div>
                        <div className="medication-details">
                          <div className="detail">
                            <span className="label">Frequency:</span>
                            <span className="value">{medication.frequency}</span>
                          </div>
                          <div className="detail">
                            <span className="label">Duration:</span>
                            <span className="value">{medication.duration}</span>
                          </div>
                          {medication.instructions && (
                            <div className="detail">
                              <span className="label">Instructions:</span>
                              <span className="value">{medication.instructions}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {prescription.notes && (
                  <div className="notes-section">
                    <h4>Medical Notes</h4>
                    <p>{prescription.notes}</p>
                  </div>
                )}

                <div className="prescription-footer">
                  <small>
                    Prescription ID: {prescription.id} | 
                    Related Appointment: {prescription.appointmentId}
                  </small>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="page-actions">
          <Button 
            onClick={() => navigate('/appointments')} 
            variant="secondary"
            size="large"
          >
            View Appointments
          </Button>
          <Button 
            onClick={() => navigate('/dashboard')} 
            variant="primary"
            size="large"
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Prescriptions;
