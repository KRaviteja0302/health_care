import React, { useState } from 'react';
import Dropdown from './Dropdown';
import { Calendar, User, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const MDReview = () => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      reviewer: 'Dr. Michael Chen',
      reviewDate: '01/22/2026',
      reviewTime: '10:30 AM',
      decision: 'Approved',
      comments: 'Patient meets criteria for requested services. Medical necessity confirmed.',
      recommendations: 'Continue with planned treatment. Follow up in 2 weeks.',
      clinicalFindings: 'Patient presents with acute symptoms requiring immediate intervention. Lab values within normal limits.',
      riskAssessment: 'Low to moderate risk. No contraindications identified.'
    },
    {
      id: 2,
      reviewer: 'Dr. Sarah Williams',
      reviewDate: '01/21/2026',
      reviewTime: '2:15 PM',
      decision: 'Pending',
      comments: 'Additional clinical documentation required for final determination.',
      recommendations: 'Request recent progress notes and specialist consultation reports.',
      clinicalFindings: 'Incomplete clinical information. Need more details about symptom progression.',
      riskAssessment: 'Unable to complete assessment without additional information.'
    }
  ]);

  const [newReview, setNewReview] = useState({
    reviewer: '',
    reviewDate: '',
    reviewTime: '',
    decision: '',
    comments: '',
    recommendations: '',
    clinicalFindings: '',
    riskAssessment: ''
  });

  const [showAddForm, setShowAddForm] = useState(false);

  const decisionOptions = [
    { value: 'approved', label: 'Approved' },
    { value: 'denied', label: 'Denied' },
    { value: 'partially_approved', label: 'Partially Approved' },
    { value: 'pending', label: 'Pending' },
    { value: 'additional_info', label: 'Additional Information Needed' }
  ];

  const reviewerOptions = [
    { value: 'dr_michael_chen', label: 'Dr. Michael Chen' },
    { value: 'dr_sarah_williams', label: 'Dr. Sarah Williams' },
    { value: 'dr_james_rodriguez', label: 'Dr. James Rodriguez' },
    { value: 'dr_emily_davis', label: 'Dr. Emily Davis' },
    { value: 'dr_robert_johnson', label: 'Dr. Robert Johnson' }
  ];

  const getDecisionIcon = (decision) => {
    switch (decision) {
      case 'Approved':
        return <CheckCircle size={20} style={{ color: '#10b981' }} />;
      case 'Denied':
        return <XCircle size={20} style={{ color: '#dc2626' }} />;
      case 'Partially Approved':
        return <AlertCircle size={20} style={{ color: '#f59e0b' }} />;
      case 'Pending':
        return <Clock size={20} style={{ color: '#6b7280' }} />;
      default:
        return <Clock size={20} style={{ color: '#6b7280' }} />;
    }
  };

  const getDecisionColor = (decision) => {
    switch (decision) {
      case 'Approved':
        return '#10b981';
      case 'Denied':
        return '#dc2626';
      case 'Partially Approved':
        return '#f59e0b';
      case 'Pending':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  const handleAddReview = () => {
    if (newReview.reviewer && newReview.decision) {
      setReviews([...reviews, {
        id: reviews.length + 1,
        ...newReview
      }]);
      setNewReview({
        reviewer: '',
        reviewDate: '',
        reviewTime: '',
        decision: '',
        comments: '',
        recommendations: '',
        clinicalFindings: '',
        riskAssessment: ''
      });
      setShowAddForm(false);
    }
  };

  const handleInputChange = (field, value) => {
    setNewReview(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div>
      <div className="form-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>Medical Director Reviews</h3>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn btn-primary"
          >
            Add New Review
          </button>
        </div>

        {showAddForm && (
          <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e1e8ed' }}>
            <h4 style={{ margin: '0 0 1rem 0', color: '#1e3c72' }}>Add New MD Review</h4>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Reviewer</label>
                <Dropdown
                  options={reviewerOptions}
                  value={newReview.reviewer}
                  onChange={(value) => handleInputChange('reviewer', value)}
                  placeholder="Select Reviewer"
                  searchable={true}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Review Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={newReview.reviewDate}
                  onChange={(e) => handleInputChange('reviewDate', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Review Time</label>
                <input
                  type="time"
                  className="form-input"
                  value={newReview.reviewTime}
                  onChange={(e) => handleInputChange('reviewTime', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Decision</label>
                <Dropdown
                  options={decisionOptions}
                  value={newReview.decision}
                  onChange={(value) => handleInputChange('decision', value)}
                  placeholder="Select Decision"
                  searchable={true}
                />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Comments</label>
                <textarea
                  className="form-textarea"
                  value={newReview.comments}
                  onChange={(e) => handleInputChange('comments', e.target.value)}
                  placeholder="Enter review comments..."
                  rows={3}
                />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Recommendations</label>
                <textarea
                  className="form-textarea"
                  value={newReview.recommendations}
                  onChange={(e) => handleInputChange('recommendations', e.target.value)}
                  placeholder="Enter recommendations..."
                  rows={3}
                />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Clinical Findings</label>
                <textarea
                  className="form-textarea"
                  value={newReview.clinicalFindings}
                  onChange={(e) => handleInputChange('clinicalFindings', e.target.value)}
                  placeholder="Enter clinical findings..."
                  rows={3}
                />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Risk Assessment</label>
                <textarea
                  className="form-textarea"
                  value={newReview.riskAssessment}
                  onChange={(e) => handleInputChange('riskAssessment', e.target.value)}
                  placeholder="Enter risk assessment..."
                  rows={3}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button onClick={handleAddReview} className="btn btn-primary">
                Save Review
              </button>
              <button onClick={() => setShowAddForm(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {reviews.map((review) => (
            <div key={review.id} style={{
              padding: '1.5rem',
              backgroundColor: 'white',
              borderRadius: '8px',
              border: '1px solid #e1e8ed',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#e6f3ff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#1e3c72'
                  }}>
                    <User size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1e3c72', fontSize: '1.1rem' }}>
                      {review.reviewer}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.9rem' }}>
                      <Calendar size={14} />
                      {review.reviewDate}
                      <Clock size={14} />
                      {review.reviewTime}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {getDecisionIcon(review.decision)}
                  <span style={{
                    fontWeight: '600',
                    color: getDecisionColor(review.decision),
                    fontSize: '1rem'
                  }}>
                    {review.decision}
                  </span>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <h5 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem', fontWeight: '600' }}>
                    Comments
                  </h5>
                  <p style={{ margin: 0, color: '#4b5563', lineHeight: '1.5' }}>
                    {review.comments}
                  </p>
                </div>

                {review.recommendations && (
                  <div>
                    <h5 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem', fontWeight: '600' }}>
                      Recommendations
                    </h5>
                    <p style={{ margin: 0, color: '#4b5563', lineHeight: '1.5' }}>
                      {review.recommendations}
                    </p>
                  </div>
                )}

                {review.clinicalFindings && (
                  <div>
                    <h5 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem', fontWeight: '600' }}>
                      Clinical Findings
                    </h5>
                    <p style={{ margin: 0, color: '#4b5563', lineHeight: '1.5' }}>
                      {review.clinicalFindings}
                    </p>
                  </div>
                )}

                {review.riskAssessment && (
                  <div>
                    <h5 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem', fontWeight: '600' }}>
                      Risk Assessment
                    </h5>
                    <p style={{ margin: 0, color: '#4b5563', lineHeight: '1.5' }}>
                      {review.riskAssessment}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-section">
        <h3>Review Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#16a34a' }}>
              {reviews.filter(r => r.decision === 'Approved').length}
            </div>
            <div style={{ fontSize: '0.9rem', color: '#15803d' }}>Approved</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#dc2626' }}>
              {reviews.filter(r => r.decision === 'Denied').length}
            </div>
            <div style={{ fontSize: '0.9rem', color: '#b91c1c' }}>Denied</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#fefce8',
            border: '1px solid #fef3c7',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#d97706' }}>
              {reviews.filter(r => r.decision === 'Partially Approved').length}
            </div>
            <div style={{ fontSize: '0.9rem', color: '#b45309' }}>Partially Approved</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#64748b' }}>
              {reviews.filter(r => r.decision === 'Pending').length}
            </div>
            <div style={{ fontSize: '0.9rem', color: '#475569' }}>Pending</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MDReview;
