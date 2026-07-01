
'use client';

import { useState } from 'react';

interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    country: string;
    linkedin: string;
  };
  professionalSummary: string;
  workExperience: {
    id: number;
    jobTitle: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  education: {
    id: number;
    degree: string;
    school: string;
    location: string;
    graduationDate: string;
  }[];
  skills: string[];
}

export default function ResumeBuilderClient() {
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      city: '',
      country: 'United States',
      linkedin: '',
    },
    professionalSummary: '',
    workExperience: [],
    education: [],
    skills: [],
  });

  const [newSkill, setNewSkill] = useState('');
  const [loading, setLoading] = useState(false);

  const addWorkExperience = () => {
    setResumeData(prev => ({
      ...prev,
      workExperience: [
        ...prev.workExperience,
        {
          id: Date.now(),
          jobTitle: '',
          company: '',
          location: '',
          startDate: '',
          endDate: '',
          description: '',
        }
      ]
    }));
  };

  const removeWorkExperience = (id: number) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.filter(exp => exp.id !== id)
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: Date.now(),
          degree: '',
          school: '',
          location: '',
          graduationDate: '',
        }
      ]
    }));
  };

  const removeEducation = (id: number) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const handleDownload = async () => {
    setLoading(true);
    // Simulate PDF generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert('Resume generation is simulated! Connect to a PDF library for real functionality.');
    setLoading(false);
  };

  return (
    <div className="resume-builder-container">
      <style>{`
        .resume-builder-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          padding: 40px 20px;
        }

        .rb-card {
          max-width: 900px;
          margin: 0 auto;
          background: white;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          padding: 40px;
          animation: slideUp 0.5s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rb-steps {
          display: flex;
          justify-content: space-between;
          margin-bottom: 40px;
          position: relative;
        }

        .rb-steps::before {
          content: '';
          position: absolute;
          top: 16px;
          left: 0;
          right: 0;
          height: 3px;
          background: #e5e7eb;
          z-index: 0;
        }

        .rb-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          position: relative;
          z-index: 1;
        }

        .rb-step-number {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          background: #e5e7eb;
          color: #6b7280;
        }

        .rb-step.active .rb-step-number {
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          color: white;
        }

        .rb-step.completed .rb-step-number {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
        }

        .rb-step-label {
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
        }

        .rb-step.active .rb-step-label {
          color: #3b82f6;
        }

        .rb-section-title {
          font-size: 20px;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid #e5e7eb;
        }

        .rb-input-group {
          margin-bottom: 20px;
        }

        .rb-input-group label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 6px;
        }

        .rb-input-group input,
        .rb-input-group textarea,
        .rb-input-group select {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 10px;
          font-size: 14px;
          font-family: inherit;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        .rb-input-group input:focus,
        .rb-input-group textarea:focus,
        .rb-input-group select:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .rb-buttons {
          display: flex;
          gap: 15px;
          margin-top: 30px;
        }

        .rb-button {
          flex: 1;
          padding: 14px 24px;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .rb-button-primary {
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          color: white;
        }

        .rb-button-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
        }

        .rb-button-secondary {
          background: white;
          color: #6b7280;
          border: 2px solid #e5e7eb;
        }

        .rb-button-secondary:hover:not(:disabled) {
          border-color: #d1d5db;
          background: #f9fafb;
        }

        .rb-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .rb-experience-item,
        .rb-education-item {
          background: #f8fafc;
          padding: 20px;
          border-radius: 12px;
          margin-bottom: 15px;
          position: relative;
        }

        .rb-remove-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          background: #fee2e2;
          color: #ef4444;
          border: none;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .rb-add-btn {
          background: #dbeafe;
          color: #3b82f6;
          border: 2px dashed #93c5fd;
          padding: 12px 24px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
          transition: all 0.2s ease;
        }

        .rb-add-btn:hover {
          background: #bfdbfe;
          border-color: #60a5fa;
        }

        .rb-skills-container {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 15px;
        }

        .rb-skill-tag {
          background: #dbeafe;
          color: #1e40af;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .rb-skill-tag button {
          background: none;
          border: none;
          color: #1e40af;
          cursor: pointer;
          font-weight: bold;
          font-size: 16px;
          padding: 0;
          line-height: 1;
        }

        .rb-skill-input-container {
          display: flex;
          gap: 10px;
        }

        .rb-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        @media (max-width: 768px) {
          .rb-card {
            padding: 25px;
          }
          .rb-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="rb-card">
        {/* Progress Steps */}
        <div className="rb-steps">
          {[
            { num: 1, label: 'Personal Info' },
            { num: 2, label: 'Experience' },
            { num: 3, label: 'Education' },
            { num: 4, label: 'Skills & Download' }
          ].map((step) => (
            <div
              key={step.num}
              className={`rb-step ${currentStep === step.num ? 'active' : ''} ${currentStep > step.num ? 'completed' : ''}`}
            >
              <div className="rb-step-number">{currentStep > step.num ? '✓' : step.num}</div>
              <div className="rb-step-label">{step.label}</div>
            </div>
          ))}
        </div>

        {/* Step 1: Personal Info */}
        {currentStep === 1 && (
          <div>
            <h3 className="rb-section-title">Personal Information</h3>
            <div className="rb-input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={resumeData.personalInfo.fullName}
                onChange={(e) => setResumeData(prev => ({
                  ...prev,
                  personalInfo: { ...prev.personalInfo, fullName: e.target.value }
                }))}
              />
            </div>
            <div className="rb-grid">
              <div className="rb-input-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={resumeData.personalInfo.email}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, email: e.target.value }
                  }))}
                />
              </div>
              <div className="rb-input-group">
                <label>Phone</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, phone: e.target.value }
                  }))}
                />
              </div>
            </div>
            <div className="rb-grid">
              <div className="rb-input-group">
                <label>City</label>
                <input
                  type="text"
                  placeholder="New York"
                  value={resumeData.personalInfo.city}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, city: e.target.value }
                  }))}
                />
              </div>
              <div className="rb-input-group">
                <label>Country</label>
                <select
                  value={resumeData.personalInfo.country}
                  onChange={(e) => setResumeData(prev => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, country: e.target.value }
                  }))}
                >
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>Germany</option>
                  <option>France</option>
                </select>
              </div>
            </div>
            <div className="rb-input-group">
              <label>LinkedIn URL (Optional)</label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/johndoe"
                value={resumeData.personalInfo.linkedin}
                onChange={(e) => setResumeData(prev => ({
                  ...prev,
                  personalInfo: { ...prev.personalInfo, linkedin: e.target.value }
                }))}
              />
            </div>
            <div className="rb-input-group">
              <label>Professional Summary</label>
              <textarea
                rows={4}
                placeholder="Experienced professional with a passion for..."
                value={resumeData.professionalSummary}
                onChange={(e) => setResumeData(prev => ({
                  ...prev,
                  professionalSummary: e.target.value
                }))}
              />
            </div>
            <div className="rb-buttons">
              <div></div>
              <button
                className="rb-button rb-button-primary"
                onClick={() => setCurrentStep(2)}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Work Experience */}
        {currentStep === 2 && (
          <div>
            <h3 className="rb-section-title">Work Experience</h3>
            {resumeData.workExperience.map((exp) => (
              <div key={exp.id} className="rb-experience-item">
                <button
                  className="rb-remove-btn"
                  onClick={() => removeWorkExperience(exp.id)}
                >
                  ✕ Remove
                </button>
                <div className="rb-input-group">
                  <label>Job Title</label>
                  <input
                    type="text"
                    placeholder="Software Engineer"
                    value={exp.jobTitle}
                    onChange={(e) => {
                      setResumeData(prev => ({
                        ...prev,
                        workExperience: prev.workExperience.map(work =>
                          work.id === exp.id ? { ...work, jobTitle: e.target.value } : work
                        )
                      }));
                    }}
                  />
                </div>
                <div className="rb-grid">
                  <div className="rb-input-group">
                    <label>Company</label>
                    <input
                      type="text"
                      placeholder="Tech Corp Inc."
                      value={exp.company}
                      onChange={(e) => {
                        setResumeData(prev => ({
                          ...prev,
                          workExperience: prev.workExperience.map(work =>
                            work.id === exp.id ? { ...work, company: e.target.value } : work
                          )
                        }));
                      }}
                    />
                  </div>
                  <div className="rb-input-group">
                    <label>Location</label>
                    <input
                      type="text"
                      placeholder="San Francisco, CA"
                      value={exp.location}
                      onChange={(e) => {
                        setResumeData(prev => ({
                          ...prev,
                          workExperience: prev.workExperience.map(work =>
                            work.id === exp.id ? { ...work, location: e.target.value } : work
                          )
                        }));
                      }}
                    />
                  </div>
                </div>
                <div className="rb-grid">
                  <div className="rb-input-group">
                    <label>Start Date</label>
                    <input
                      type="month"
                      value={exp.startDate}
                      onChange={(e) => {
                        setResumeData(prev => ({
                          ...prev,
                          workExperience: prev.workExperience.map(work =>
                            work.id === exp.id ? { ...work, startDate: e.target.value } : work
                          )
                        }));
                      }}
                    />
                  </div>
                  <div className="rb-input-group">
                    <label>End Date (or "Present")</label>
                    <input
                      type="text"
                      placeholder="Present"
                      value={exp.endDate}
                      onChange={(e) => {
                        setResumeData(prev => ({
                          ...prev,
                          workExperience: prev.workExperience.map(work =>
                            work.id === exp.id ? { ...work, endDate: e.target.value } : work
                          )
                        }));
                      }}
                    />
                  </div>
                </div>
                <div className="rb-input-group">
                  <label>Description</label>
                  <textarea
                    rows={3}
                    placeholder="Describe your responsibilities and achievements..."
                    value={exp.description}
                    onChange={(e) => {
                      setResumeData(prev => ({
                        ...prev,
                        workExperience: prev.workExperience.map(work =>
                          work.id === exp.id ? { ...work, description: e.target.value } : work
                        )
                      }));
                    }}
                  />
                </div>
              </div>
            ))}
            <button className="rb-add-btn" onClick={addWorkExperience}>
              + Add Work Experience
            </button>
            <div className="rb-buttons">
              <button
                className="rb-button rb-button-secondary"
                onClick={() => setCurrentStep(1)}
              >
                ← Previous
              </button>
              <button
                className="rb-button rb-button-primary"
                onClick={() => setCurrentStep(3)}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Education */}
        {currentStep === 3 && (
          <div>
            <h3 className="rb-section-title">Education</h3>
            {resumeData.education.map((edu) => (
              <div key={edu.id} className="rb-education-item">
                <button
                  className="rb-remove-btn"
                  onClick={() => removeEducation(edu.id)}
                >
                  ✕ Remove
                </button>
                <div className="rb-input-group">
                  <label>Degree</label>
                  <input
                    type="text"
                    placeholder="Bachelor of Science in Computer Science"
                    value={edu.degree}
                    onChange={(e) => {
                      setResumeData(prev => ({
                        ...prev,
                        education: prev.education.map(ed =>
                          ed.id === edu.id ? { ...ed, degree: e.target.value } : ed
                        )
                      }));
                    }}
                  />
                </div>
                <div className="rb-grid">
                  <div className="rb-input-group">
                    <label>School</label>
                    <input
                      type="text"
                      placeholder="University of California"
                      value={edu.school}
                      onChange={(e) => {
                        setResumeData(prev => ({
                          ...prev,
                          education: prev.education.map(ed =>
                            ed.id === edu.id ? { ...ed, school: e.target.value } : ed
                          )
                        }));
                      }}
                    />
                  </div>
                  <div className="rb-input-group">
                    <label>Location</label>
                    <input
                      type="text"
                      placeholder="Berkeley, CA"
                      value={edu.location}
                      onChange={(e) => {
                        setResumeData(prev => ({
                          ...prev,
                          education: prev.education.map(ed =>
                            ed.id === edu.id ? { ...ed, location: e.target.value } : ed
                          )
                        }));
                      }}
                    />
                  </div>
                </div>
                <div className="rb-input-group">
                  <label>Graduation Date</label>
                  <input
                    type="month"
                    value={edu.graduationDate}
                    onChange={(e) => {
                      setResumeData(prev => ({
                        ...prev,
                        education: prev.education.map(ed =>
                          ed.id === edu.id ? { ...ed, graduationDate: e.target.value } : ed
                        )
                      }));
                    }}
                  />
                </div>
              </div>
            ))}
            <button className="rb-add-btn" onClick={addEducation}>
              + Add Education
            </button>
            <div className="rb-buttons">
              <button
                className="rb-button rb-button-secondary"
                onClick={() => setCurrentStep(2)}
              >
                ← Previous
              </button>
              <button
                className="rb-button rb-button-primary"
                onClick={() => setCurrentStep(4)}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Skills & Download */}
        {currentStep === 4 && (
          <div>
            <h3 className="rb-section-title">Skills</h3>
            <div className="rb-skills-container">
              {resumeData.skills.map((skill, idx) => (
                <div key={idx} className="rb-skill-tag">
                  {skill}
                  <button onClick={() => removeSkill(skill)}>×</button>
                </div>
              ))}
            </div>
            <div className="rb-skill-input-container">
              <input
                type="text"
                placeholder="Add a skill (e.g., JavaScript, Communication)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                style={{ flex: 1 }}
              />
              <button className="rb-button rb-button-primary" onClick={addSkill} style={{ flex: 'none', padding: '12px 24px' }}>
                Add
              </button>
            </div>
            <div className="rb-buttons" style={{ marginTop: '40px' }}>
              <button
                className="rb-button rb-button-secondary"
                onClick={() => setCurrentStep(3)}
              >
                ← Previous
              </button>
              <button
                className="rb-button rb-button-primary"
                onClick={handleDownload}
                disabled={loading}
              >
                {loading ? 'Generating PDF...' : '💾 Download Resume as PDF'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
