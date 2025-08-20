import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Calendar, Clock, Users, Star, Stethoscope, Heart, Shield } from 'lucide-react'

const Home = () => {
  const { isAuthenticated, userType } = useAuth();

  return (
    <div className="home">
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Your Health, Our Priority</h1>
            <p className="hero-subtitle">
              Book appointments with trusted doctors in just a few clicks. 
              Experience hassle-free healthcare scheduling with MediCare Appointments.
            </p>
            <div className="hero-actions">
              {!isAuthenticated ? (
                <>
                  <Link to="/register" className="btn btn-primary btn-large">
                    Get Started
                  </Link>
                  <Link to="/login" className="btn btn-outline btn-large">
                    Login
                  </Link>
                </>
              ) : (
                <>
                  <>
                    <Link to="/book" className="btn btn-primary btn-large">
                      Book Appointment
                    </Link>
                    <Link to="/dashboard" className="btn btn-secondary btn-large">
                      My Dashboard
                    </Link>
                  </>
                </>
              )}
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-stats">
              <div className="stat">
                <Stethoscope className="stat-icon" />
                <span className="stat-number">50+</span>
                <span className="stat-description">Expert Doctors</span>
              </div>
              <div className="stat">
                <Heart className="stat-icon" />
                <span className="stat-number">1000+</span>
                <span className="stat-description">Happy Patients</span>
              </div>
              <div className="stat">
                <Shield className="stat-icon" />
                <span className="stat-number">99%</span>
                <span className="stat-description">Success Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="section-title-center">
            <h2>Why Choose MediCare?</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <Calendar className="feature-icon" />
              <h3 className="feature-title">Easy Scheduling</h3>
              <p className="feature-description">Book appointments 24/7 with our user-friendly interface. Select your preferred doctor and time slot instantly.</p>
            </div>
            <div className="feature-card">
              <Clock className="feature-icon" />
              <h3 className="feature-title">Quick Service</h3>
              <p className="feature-description">Minimal waiting times and efficient appointment management. Get the care you need when you need it.</p>
            </div>
            <div className="feature-card">
              <Users className="feature-icon" />
              <h3 className="feature-title">Expert Doctors</h3>
              <p className="feature-description">Access to qualified and experienced healthcare professionals across various specialties.</p>
            </div>
            <div className="feature-card">
              <Star className="feature-icon" />
              <h3 className="feature-title">Quality Care</h3>
              <p className="feature-description">Comprehensive healthcare services with personalized attention and follow-up care.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="specialties">
        <div className="container">
          <h2 className="section-title">Medical Specialties</h2>
          <div className="specialties-grid">
            <div className="specialty-item">Cardiology</div>
            <div className="specialty-item">Dermatology</div>
            <div className="specialty-item">Pediatrics</div>
            <div className="specialty-item">Orthopedics</div>
            <div className="specialty-item">Neurology</div>
            <div className="specialty-item">General Medicine</div>
            <div className="specialty-item">Psychiatry</div>
            <div className="specialty-item">Gynecology</div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3 className="stat-number">1000+</h3>
              <p className="stat-label">Happy Patients</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">50+</h3>
              <p className="stat-label">Expert Doctors</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">24/7</h3>
              <p className="stat-label">Support Available</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">5★</h3>
              <p className="stat-label">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of satisfied patients who trust MediCare for their healthcare needs.</p>
            {!isAuthenticated && (
              <Link to="/register" className="btn btn-primary btn-large">
                Sign Up Today
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
