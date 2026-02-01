import React, { useState } from 'react';
import { FileText, Upload, Download, Eye, Trash2, Search, Filter, Calendar, User, Paperclip, AlertCircle } from 'lucide-react';

const Documents = () => {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'Initial_Consultation_Report.pdf',
      type: 'clinical',
      category: 'consultation',
      size: '2.4 MB',
      uploadDate: '2026-01-22',
      uploadTime: '10:30 AM',
      uploadedBy: 'Dr. Sarah Johnson',
      description: 'Initial consultation report with patient history and examination findings',
      tags: ['consultation', 'initial', 'examination'],
      status: 'active'
    },
    {
      id: 2,
      name: 'MRI_Lumbar_Spine_Results.dcm',
      type: 'imaging',
      category: 'diagnostic',
      size: '15.8 MB',
      uploadDate: '2026-01-20',
      uploadTime: '2:15 PM',
      uploadedBy: 'Radiology Department',
      description: 'MRI scan of lumbar spine showing L4-L5 disc herniation',
      tags: ['MRI', 'lumbar spine', 'disc herniation'],
      status: 'active'
    },
    {
      id: 3,
      name: 'Physical_Therapy_Notes_Week1.pdf',
      type: 'therapy',
      category: 'progress',
      size: '1.2 MB',
      uploadDate: '2026-01-19',
      uploadTime: '11:45 AM',
      uploadedBy: 'Jennifer Smith, PT',
      description: 'Physical therapy progress notes from first week of treatment',
      tags: ['physical therapy', 'progress', 'week 1'],
      status: 'active'
    },
    {
      id: 4,
      name: 'Lab_Results_Complete.pdf',
      type: 'laboratory',
      category: 'diagnostic',
      size: '856 KB',
      uploadDate: '2026-01-18',
      uploadTime: '9:00 AM',
      uploadedBy: 'Laboratory Services',
      description: 'Complete blood count and comprehensive metabolic panel results',
      tags: ['lab results', 'blood work', 'metabolic panel'],
      status: 'active'
    },
    {
      id: 5,
      name: 'Neurology_Consultation_Letter.pdf',
      type: 'clinical',
      category: 'consultation',
      size: '1.8 MB',
      uploadDate: '2026-01-16',
      uploadTime: '3:30 PM',
      uploadedBy: 'Dr. Emily Davis',
      description: 'Neurology consultation letter with recommendations',
      tags: ['neurology', 'consultation', 'recommendations'],
      status: 'active'
    },
    {
      id: 6,
      name: 'Insurance_Authorization_Form.pdf',
      type: 'administrative',
      category: 'insurance',
      size: '445 KB',
      uploadDate: '2026-01-15',
      uploadTime: '1:15 PM',
      uploadedBy: 'Billing Department',
      description: 'Completed insurance authorization form for physical therapy',
      tags: ['insurance', 'authorization', 'billing'],
      status: 'pending'
    },
    {
      id: 7,
      name: 'Discharge_Summary_Previous.pdf',
      type: 'clinical',
      category: 'summary',
      size: '2.1 MB',
      uploadDate: '2026-01-14',
      uploadTime: '4:00 PM',
      uploadedBy: 'Hospital Records',
      description: 'Discharge summary from previous hospital admission',
      tags: ['discharge', 'hospital', 'summary'],
      status: 'active'
    },
    {
      id: 8,
      name: 'Medication_List_Current.pdf',
      type: 'medication',
      category: 'medication',
      size: '234 KB',
      uploadDate: '2026-01-13',
      uploadTime: '10:00 AM',
      uploadedBy: 'Pharmacy',
      description: 'Current medication list with dosages and instructions',
      tags: ['medication', 'pharmacy', 'current'],
      status: 'active'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const categories = [
    { value: 'all', label: 'All Documents', count: documents.length },
    { value: 'clinical', label: 'Clinical', count: documents.filter(d => d.type === 'clinical').length },
    { value: 'imaging', label: 'Imaging', count: documents.filter(d => d.type === 'imaging').length },
    { value: 'laboratory', label: 'Laboratory', count: documents.filter(d => d.type === 'laboratory').length },
    { value: 'therapy', label: 'Therapy', count: documents.filter(d => d.type === 'therapy').length },
    { value: 'medication', label: 'Medication', count: documents.filter(d => d.type === 'medication').length },
    { value: 'administrative', label: 'Administrative', count: documents.filter(d => d.type === 'administrative').length }
  ];

  const getFileIcon = (type) => {
    return <FileText size={20} style={{ color: '#6b7280' }} />;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'archived': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const formatFileSize = (size) => {
    return size;
  };

  const formatDate = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      const newDoc = {
        id: documents.length + 1,
        name: selectedFile.name,
        type: 'general',
        category: 'general',
        size: `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadDate: new Date().toISOString().split('T')[0],
        uploadTime: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        uploadedBy: 'Dr. Sarah Johnson',
        description: 'Newly uploaded document',
        tags: [],
        status: 'pending'
      };
      setDocuments([newDoc, ...documents]);
      setSelectedFile(null);
      setShowUploadModal(false);
    }
  };

  const handleDeleteDocument = (id) => {
    setDocuments(documents.filter(doc => doc.id !== id));
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesFilter = filter === 'all' || doc.type === filter;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <div className="form-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>Documents & Medical Records</h3>
          <button
            onClick={() => setShowUploadModal(true)}
            className="btn btn-primary"
          >
            <Upload size={16} />
            Upload Document
          </button>
        </div>

        {/* Search and Filters */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
              <Search size={20} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#6b7280'
              }} />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem 0.75rem 2.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '0.9rem'
                }}
              />
            </div>
          </div>

          {/* Category Filters */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setFilter(category.value)}
                style={{
                  padding: '0.5rem 1rem',
                  border: `1px solid ${filter === category.value ? '#1e3c72' : '#d1d5db'}`,
                  backgroundColor: filter === category.value ? '#e6f3ff' : 'white',
                  color: filter === category.value ? '#1e3c72' : '#374151',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <FileText size={14} />
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Documents Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1rem' }}>
          {filteredDocuments.map((doc) => (
            <div key={doc.id} style={{
              padding: '1.5rem',
              backgroundColor: 'white',
              border: '1px solid #e1e8ed',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              transition: 'all 0.2s ease'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {getFileIcon(doc.type)}
                  <div>
                    <div style={{ fontWeight: '600', color: '#1e3c72', fontSize: '0.95rem' }}>
                      {doc.name.length > 25 ? doc.name.substring(0, 25) + '...' : doc.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      {formatFileSize(doc.size)}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#1e3c72',
                      cursor: 'pointer',
                      padding: '0.25rem',
                      borderRadius: '4px'
                    }}
                    title="View"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#1e3c72',
                      cursor: 'pointer',
                      padding: '0.25rem',
                      borderRadius: '4px'
                    }}
                    title="Download"
                  >
                    <Download size={16} />
                  </button>
                  <button
                    onClick={() => handleDeleteDocument(doc.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#dc2626',
                      cursor: 'pointer',
                      padding: '0.25rem',
                      borderRadius: '4px'
                    }}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <p style={{ margin: 0, color: '#4b5563', fontSize: '0.85rem', lineHeight: '1.4' }}>
                  {doc.description.length > 100 ? doc.description.substring(0, 100) + '...' : doc.description}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.8rem', color: '#64748b' }}>
                <User size={12} />
                <span>{doc.uploadedBy}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.8rem', color: '#64748b' }}>
                <Calendar size={12} />
                <span>{formatDate(doc.uploadDate)} at {doc.uploadTime}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  backgroundColor: `${getStatusColor(doc.status)}20`,
                  color: getStatusColor(doc.status),
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  fontWeight: '500'
                }}>
                  {doc.status}
                </span>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  backgroundColor: '#f3f4f6',
                  color: '#6b7280',
                  borderRadius: '4px',
                  fontSize: '0.75rem'
                }}>
                  {doc.category}
                </span>
              </div>

              {doc.tags && doc.tags.length > 0 && (
                <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                  {doc.tags.slice(0, 3).map((tag, index) => (
                    <span key={index} style={{
                      padding: '0.125rem 0.375rem',
                      backgroundColor: '#f9fafb',
                      color: '#6b7280',
                      borderRadius: '3px',
                      fontSize: '0.7rem'
                    }}>
                      #{tag}
                    </span>
                  ))}
                  {doc.tags.length > 3 && (
                    <span style={{
                      padding: '0.125rem 0.375rem',
                      backgroundColor: '#f9fafb',
                      color: '#6b7280',
                      borderRadius: '3px',
                      fontSize: '0.7rem'
                    }}>
                      +{doc.tags.length - 3}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredDocuments.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            color: '#64748b'
          }}>
            <FileText size={48} style={{ margin: '0 auto 1rem', color: '#d1d5db' }} />
            <p>No documents found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            width: '90%',
            maxWidth: '500px'
          }}>
            <h3 style={{ margin: '0 0 1.5rem 0', color: '#1e3c72' }}>Upload Document</h3>
            
            <div style={{
              border: '2px dashed #d1d5db',
              borderRadius: '8px',
              padding: '2rem',
              textAlign: 'center',
              marginBottom: '1.5rem'
            }}>
              <Upload size={48} style={{ margin: '0 auto 1rem', color: '#6b7280' }} />
              <p style={{ margin: '0 0 1rem 0', color: '#4b5563' }}>
                {selectedFile ? selectedFile.name : 'Choose a file or drag it here'}
              </p>
              <input
                type="file"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                style={{
                  display: 'inline-block',
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#1e3c72',
                  color: 'white',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}
              >
                Choose File
              </label>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setSelectedFile(null);
                }}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                className="btn btn-primary"
                disabled={!selectedFile}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Documents Summary */}
      <div className="form-section">
        <h3>Documents Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#16a34a' }}>
              {documents.filter(d => d.status === 'active').length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#15803d' }}>Active</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#fefce8',
            border: '1px solid #fef3c7',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#d97706' }}>
              {documents.filter(d => d.status === 'pending').length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#b45309' }}>Pending</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#eff6ff',
            border: '1px solid #dbeafe',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#2563eb' }}>
              {Math.round(documents.reduce((acc, doc) => acc + parseFloat(doc.size), 0))} MB
            </div>
            <div style={{ fontSize: '0.875rem', color: '#1d4ed8' }}>Total Size</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#64748b' }}>
              {documents.length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#475569' }}>Total Documents</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documents;
