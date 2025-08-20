// Sample data seeder for the application
// Run this once to populate localStorage with initial data

const seedSampleData = () => {
  // Sample patients
  const samplePatients = [
    {
      id: "101",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@email.com",
      password: "password123",
      phone: "+1-555-1001",
      address: "123 Main St, Anytown, ST 12345",
      createdAt: "2024-01-15T00:00:00.000Z"
    },
    {
      id: "102",
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@email.com",
      password: "password123",
      phone: "+1-555-1002",
      address: "456 Oak Ave, Somewhere, ST 12346",
      createdAt: "2024-01-16T00:00:00.000Z"
    }
  ];

  // Sample appointments (updated structure without doctors)
  const sampleAppointments = [
    {
      id: "501",
      userId: "101",
      department: "cardiology",
      patientName: "John Doe",
      patientEmail: "john.doe@email.com",
      appointmentDate: "2024-02-15T10:00:00",
      reason: "Regular heart check-up",
      notes: "Follow-up on previous consultation",
      status: "completed",
      createdAt: "2024-01-20T00:00:00.000Z"
    },
    {
      id: "502",
      userId: "102",
      department: "dermatology",
      patientName: "Jane Smith",
      patientEmail: "jane.smith@email.com",
      appointmentDate: "2024-02-20T14:30:00",
      reason: "Skin rash examination",
      notes: "",
      status: "scheduled",
      createdAt: "2024-01-25T00:00:00.000Z"
    },
    {
      id: "503",
      userId: "101",
      department: "pediatrics",
      patientName: "John Doe",
      patientEmail: "john.doe@email.com",
      appointmentDate: "2024-02-10T09:00:00",
      reason: "General consultation",
      notes: "Regular health checkup",
      status: "scheduled",
      createdAt: "2024-01-18T00:00:00.000Z"
    }
  ];

  // Sample prescriptions (simplified structure)
  const samplePrescriptions = [
    {
      id: "701",
      userId: "101",
      appointmentId: "501",
      patientName: "John Doe",
      department: "cardiology",
      diagnosis: "Hypertension management",
      medications: [
        {
          name: "Lisinopril",
          dosage: "10mg",
          frequency: "Once daily",
          duration: "30 days",
          instructions: "Take with food"
        }
      ],
      notes: "Follow up in 4 weeks. Monitor blood pressure daily.",
      createdAt: "2024-01-22T00:00:00.000Z"
    }
  ];

  // Store data in localStorage
  localStorage.setItem('users', JSON.stringify(samplePatients));
  localStorage.setItem('appointments', JSON.stringify(sampleAppointments));
  localStorage.setItem('prescriptions', JSON.stringify(samplePrescriptions));

  console.log('Sample data seeded successfully!');
};

// Export for use in other files
export default seedSampleData;

// Auto-run if this file is loaded directly
if (typeof window !== 'undefined' && !localStorage.getItem('users')) {
  seedSampleData();
}
