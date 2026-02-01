import React, { useState } from 'react';
import Dropdown from './Dropdown';

const DecisionForm = () => {
  const [formData, setFormData] = useState({
    reviewType: '',
    decisionStatus: '',
    serviceDescription: '',
    fromDate: '',
    toDate: '',
    submittedDate: '',
    decisionDate: '',
    authNumber: '',
    memberDecision: '',
    providerDecision: '',
    decisionNotes: ''
  });

  const reviewTypes = [
    { value: 'initial', label: 'Initial Review' },
    { value: 'reconsideration', label: 'Reconsideration' },
    { value: 'expedited', label: 'Expedited Review' },
    { value: 'urgent', label: 'Urgent Review' }
  ];

  const decisionStatuses = [
    { value: 'approved', label: 'Approved' },
    { value: 'denied', label: 'Denied' },
    { value: 'partially_approved', label: 'Partially Approved' },
    { value: 'pending', label: 'Pending Review' },
    { value: 'additional_info', label: 'Additional Information Needed' }
  ];

  const serviceDescriptions = [
    { value: 'inpatient', label: 'Inpatient Hospital Stay' },
    { value: 'outpatient', label: 'Outpatient Surgery' },
    { value: 'rehab', label: 'Rehabilitation Services' },
    { value: 'home_health', label: 'Home Health Care' },
    { value: 'durable', label: 'Durable Medical Equipment' },
    { value: 'mental_health', label: 'Mental Health Services' },
    { value: 'physical_therapy', label: 'Physical Therapy' }
  ];

  const memberDecisions = [
    { value: 'agree', label: 'Member Agrees with Decision' },
    { value: 'disagree', label: 'Member Disagrees with Decision' },
    { value: 'appeal', label: 'Member Wants to Appeal' },
    { value: 'no_response', label: 'No Response from Member' }
  ];

  const providerDecisions = [
    { value: 'accept', label: 'Provider Accepts Decision' },
    { value: 'dispute', label: 'Provider Disputes Decision' },
    { value: 'modify', label: 'Provider Requests Modification' },
    { value: 'escalate', label: 'Provider Wants to Escalate' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div>
      <div className="form-section">
        <h3>Decision Information</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Review Type</label>
            <Dropdown
              options={reviewTypes}
              value={formData.reviewType}
              onChange={(value) => handleInputChange('reviewType', value)}
              placeholder="Select Review Type"
              searchable={true}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Decision Status</label>
            <Dropdown
              options={decisionStatuses}
              value={formData.decisionStatus}
              onChange={(value) => handleInputChange('decisionStatus', value)}
              placeholder="Select Decision Status"
              searchable={true}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Service Description</label>
            <Dropdown
              options={serviceDescriptions}
              value={formData.serviceDescription}
              onChange={(value) => handleInputChange('serviceDescription', value)}
              placeholder="Select Service Description"
              searchable={true}
            />
          </div>

          <div className="form-group">
            <label className="form-label">From Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.fromDate}
              onChange={(e) => handleInputChange('fromDate', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">To Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.toDate}
              onChange={(e) => handleInputChange('toDate', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Submitted Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.submittedDate}
              onChange={(e) => handleInputChange('submittedDate', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Decision Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.decisionDate}
              onChange={(e) => handleInputChange('decisionDate', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Auth Number</label>
            <input
              type="text"
              className="form-input"
              value={formData.authNumber}
              onChange={(e) => handleInputChange('authNumber', e.target.value)}
              placeholder="Enter Authorization Number"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Member Provider Decision Info</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Member Decision</label>
            <Dropdown
              options={memberDecisions}
              value={formData.memberDecision}
              onChange={(value) => handleInputChange('memberDecision', value)}
              placeholder="Select Member Decision"
              searchable={true}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Provider Decision</label>
            <Dropdown
              options={providerDecisions}
              value={formData.providerDecision}
              onChange={(value) => handleInputChange('providerDecision', value)}
              placeholder="Select Provider Decision"
              searchable={true}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Decision Notes</h3>
        <div className="form-group">
          <label className="form-label">Additional Notes</label>
          <textarea
            className="form-textarea"
            value={formData.decisionNotes}
            onChange={(e) => handleInputChange('decisionNotes', e.target.value)}
            placeholder="Enter any additional notes or comments regarding this decision..."
          />
        </div>
      </div>

      <div className="action-buttons">
        <button className="btn btn-secondary">
          Save Draft
        </button>
        <button className="btn btn-primary">
          Submit Decision
        </button>
      </div>
    </div>
  );
};

export default DecisionForm;
