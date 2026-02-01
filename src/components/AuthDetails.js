import React, { useState } from 'react';
import Dropdown from './Dropdown';
import { Calendar, Plus, X } from 'lucide-react';

const AuthDetails = () => {
  const [diagnoses, setDiagnoses] = useState([
    { code: 'A00', description: 'CHOLERA', codeType: 'Admission' }
  ]);
  
  const [procedures, setProcedures] = useState([
    { 
      code: 'A0021', 
      description: 'AMB SERVICE OUTSIDE STATE PER MILE TRANSPORT',
      reviewType: 'Initial',
      fromDate: '01/21/2026',
      toDate: '01/23/2026',
      requested: '2',
      modifier: '',
      unitType: 'Days',
      approved: '',
      denied: '',
      used: ''
    }
  ]);

  const [additionalDetails, setAdditionalDetails] = useState({
    alternateAuthId: '',
    dischargeType: '',
    dischargeTo: '',
    actualDischargeDate: '',
    claimType: '',
    outOfAreaIndicator: '',
    episode: '',
    episodeDescription: '',
    outboundGenerated: ''
  });

  const codeTypes = [
    { value: 'admission', label: 'Admission' },
    { value: 'primary', label: 'Primary' },
    { value: 'secondary', label: 'Secondary' },
    { value: 'complication', label: 'Complication' }
  ];

  const reviewTypes = [
    { value: 'initial', label: 'Initial' },
    { value: 'reconsideration', label: 'Reconsideration' },
    { value: 'expedited', label: 'Expedited' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const unitTypes = [
    { value: 'days', label: 'Days' },
    { value: 'units', label: 'Units' },
    { value: 'visits', label: 'Visits' },
    { value: 'hours', label: 'Hours' }
  ];

  const dischargeTypes = [
    { value: 'routine', label: 'Routine' },
    { value: 'transfer', label: 'Transfer to another facility' },
    { value: 'ama', label: 'Against Medical Advice' },
    { value: 'expired', label: 'Expired' }
  ];

  const claimTypes = [
    { value: 'institutional', label: 'Institutional' },
    { value: 'professional', label: 'Professional' },
    { value: 'dental', label: 'Dental' },
    { value: 'vision', label: 'Vision' }
  ];

  const addDiagnosis = () => {
    setDiagnoses([...diagnoses, { code: '', description: '', codeType: 'Admission' }]);
  };

  const removeDiagnosis = (index) => {
    setDiagnoses(diagnoses.filter((_, i) => i !== index));
  };

  const addProcedure = () => {
    setProcedures([...procedures, { 
      code: '', 
      description: '',
      reviewType: 'Initial',
      fromDate: '',
      toDate: '',
      requested: '',
      modifier: '',
      unitType: 'Days',
      approved: '',
      denied: '',
      used: ''
    }]);
  };

  const removeProcedure = (index) => {
    setProcedures(procedures.filter((_, i) => i !== index));
  };

  const updateDiagnosis = (index, field, value) => {
    const updated = [...diagnoses];
    updated[index][field] = value;
    setDiagnoses(updated);
  };

  const updateProcedure = (index, field, value) => {
    const updated = [...procedures];
    updated[index][field] = value;
    setProcedures(updated);
  };

  const updateAdditionalDetails = (field, value) => {
    setAdditionalDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div>
      <div className="form-section">
        <h3>Authorization Information</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Auth #</label>
            <input
              type="text"
              className="form-input"
              value="B75RQGEXY"
              readOnly
              style={{ backgroundColor: '#f8fafc' }}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Created By</label>
            <input
              type="text"
              className="form-input"
              value="3"
              readOnly
              style={{ backgroundColor: '#f8fafc' }}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Created On</label>
            <input
              type="date"
              className="form-input"
              value="2026-01-21"
              readOnly
              style={{ backgroundColor: '#f8fafc' }}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input
              type="date"
              className="form-input"
              value=""
              readOnly
              style={{ backgroundColor: '#f8fafc' }}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Diagnosis Details</h3>
        {diagnoses.map((diagnosis, index) => (
          <div key={index} style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid #e1e8ed', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h4 style={{ margin: 0, color: '#1e3c72' }}>ICD #{index + 1}</h4>
              {diagnoses.length > 1 && (
                <button
                  onClick={() => removeDiagnosis(index)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#dc2626',
                    cursor: 'pointer',
                    padding: '0.25rem'
                  }}
                >
                  <X size={20} />
                </button>
              )}
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Code Type</label>
                <Dropdown
                  options={codeTypes}
                  value={diagnosis.codeType}
                  onChange={(value) => updateDiagnosis(index, 'codeType', value)}
                  searchable={true}
                />
              </div>
              <div className="form-group">
                <label className="form-label">ICD Code</label>
                <input
                  type="text"
                  className="form-input"
                  value={diagnosis.code}
                  onChange={(e) => updateDiagnosis(index, 'code', e.target.value)}
                  placeholder="Enter ICD Code"
                />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-input"
                  value={diagnosis.description}
                  onChange={(e) => updateDiagnosis(index, 'description', e.target.value)}
                  placeholder="Enter diagnosis description"
                />
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={addDiagnosis}
          className="btn btn-outline"
          style={{ marginTop: '1rem' }}
        >
          <Plus size={16} />
          Add Diagnosis
        </button>
      </div>

      <div className="form-section">
        <h3>Service Details</h3>
        {procedures.map((procedure, index) => (
          <div key={index} style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid #e1e8ed', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h4 style={{ margin: 0, color: '#1e3c72' }}>Procedure #{index + 1}</h4>
              {procedures.length > 1 && (
                <button
                  onClick={() => removeProcedure(index)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#dc2626',
                    cursor: 'pointer',
                    padding: '0.25rem'
                  }}
                >
                  <X size={20} />
                </button>
              )}
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Review Type</label>
                <Dropdown
                  options={reviewTypes}
                  value={procedure.reviewType}
                  onChange={(value) => updateProcedure(index, 'reviewType', value)}
                  searchable={true}
                />
              </div>
              <div className="form-group">
                <label className="form-label">From Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={procedure.fromDate}
                  onChange={(e) => updateProcedure(index, 'fromDate', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">To Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={procedure.toDate}
                  onChange={(e) => updateProcedure(index, 'toDate', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Procedure Code</label>
                <input
                  type="text"
                  className="form-input"
                  value={procedure.code}
                  onChange={(e) => updateProcedure(index, 'code', e.target.value)}
                  placeholder="Enter procedure code"
                />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-input"
                  value={procedure.description}
                  onChange={(e) => updateProcedure(index, 'description', e.target.value)}
                  placeholder="Enter procedure description"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Req.</label>
                <input
                  type="text"
                  className="form-input"
                  value={procedure.requested}
                  onChange={(e) => updateProcedure(index, 'requested', e.target.value)}
                  placeholder="Requested quantity"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Modifier</label>
                <input
                  type="text"
                  className="form-input"
                  value={procedure.modifier}
                  onChange={(e) => updateProcedure(index, 'modifier', e.target.value)}
                  placeholder="Modifier"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Unit Type</label>
                <Dropdown
                  options={unitTypes}
                  value={procedure.unitType}
                  onChange={(value) => updateProcedure(index, 'unitType', value)}
                  searchable={true}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Appr.</label>
                <input
                  type="text"
                  className="form-input"
                  value={procedure.approved}
                  onChange={(e) => updateProcedure(index, 'approved', e.target.value)}
                  placeholder="Approved quantity"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Denied</label>
                <input
                  type="text"
                  className="form-input"
                  value={procedure.denied}
                  onChange={(e) => updateProcedure(index, 'denied', e.target.value)}
                  placeholder="Denied quantity"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Used</label>
                <input
                  type="text"
                  className="form-input"
                  value={procedure.used}
                  onChange={(e) => updateProcedure(index, 'used', e.target.value)}
                  placeholder="Used quantity"
                />
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={addProcedure}
          className="btn btn-outline"
          style={{ marginTop: '1rem' }}
        >
          <Plus size={16} />
          Add Procedure
        </button>
      </div>

      <div className="form-section">
        <h3>Additional Details</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Alternate Auth ID</label>
            <input
              type="text"
              className="form-input"
              value={additionalDetails.alternateAuthId}
              onChange={(e) => updateAdditionalDetails('alternateAuthId', e.target.value)}
              placeholder="Enter alternate auth ID"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Discharge Type</label>
            <Dropdown
              options={dischargeTypes}
              value={additionalDetails.dischargeType}
              onChange={(value) => updateAdditionalDetails('dischargeType', value)}
              searchable={true}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Discharge To</label>
            <input
              type="text"
              className="form-input"
              value={additionalDetails.dischargeTo}
              onChange={(e) => updateAdditionalDetails('dischargeTo', e.target.value)}
              placeholder="Enter discharge destination"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Actual Discharge Date</label>
            <input
              type="date"
              className="form-input"
              value={additionalDetails.actualDischargeDate}
              onChange={(e) => updateAdditionalDetails('actualDischargeDate', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Claim Type</label>
            <Dropdown
              options={claimTypes}
              value={additionalDetails.claimType}
              onChange={(value) => updateAdditionalDetails('claimType', value)}
              searchable={true}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Out Of Area Indicator</label>
            <Dropdown
              options={[
                { value: 'yes', label: 'Yes' },
                { value: 'no', label: 'No' }
              ]}
              value={additionalDetails.outOfAreaIndicator}
              onChange={(value) => updateAdditionalDetails('outOfAreaIndicator', value)}
              searchable={true}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Episode</label>
            <Dropdown
              options={[
                { value: 'episode1', label: 'Episode 1' },
                { value: 'episode2', label: 'Episode 2' },
                { value: 'episode3', label: 'Episode 3' }
              ]}
              value={additionalDetails.episode}
              onChange={(value) => updateAdditionalDetails('episode', value)}
              searchable={true}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Episode Description</label>
            <input
              type="text"
              className="form-input"
              value={additionalDetails.episodeDescription}
              onChange={(e) => updateAdditionalDetails('episodeDescription', e.target.value)}
              placeholder="Enter episode description"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Outbound Generated</label>
            <input
              type="date"
              className="form-input"
              value={additionalDetails.outboundGenerated}
              onChange={(e) => updateAdditionalDetails('outboundGenerated', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button className="btn btn-secondary">
          Save Draft
        </button>
        <button className="btn btn-primary">
          Save Authorization
        </button>
      </div>
    </div>
  );
};

export default AuthDetails;
