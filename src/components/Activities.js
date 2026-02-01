import React, { useState } from 'react';
import { Clock, User, FileText, MessageSquare, CheckCircle, AlertCircle, XCircle, Calendar, Filter, Search } from 'lucide-react';

const Activities = () => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      timestamp: '2026-01-22 10:30:00',
      type: 'note_added',
      user: 'Dr. Sarah Johnson',
      description: 'Added clinical note regarding patient progress',
      details: 'Patient showing improvement in mobility. Continue current treatment plan.',
      status: 'completed',
      category: 'clinical'
    },
    {
      id: 2,
      timestamp: '2026-01-22 09:15:00',
      type: 'decision_made',
      user: 'Dr. Michael Chen',
      description: 'Authorization decision completed',
      details: 'Approved request for additional physical therapy sessions (10 visits)',
      status: 'completed',
      category: 'authorization'
    },
    {
      id: 3,
      timestamp: '2026-01-21 16:45:00',
      type: 'document_uploaded',
      user: 'Nurse Jennifer Smith',
      description: 'Uploaded medical records',
      details: 'Lab results and specialist consultation report added to patient file',
      status: 'completed',
      category: 'documentation'
    },
    {
      id: 4,
      timestamp: '2026-01-21 14:20:00',
      type: 'message_sent',
      user: 'Care Manager Robert Davis',
      description: 'Sent message to primary care physician',
      details: 'Requesting updated treatment plan and medication reconciliation',
      status: 'pending',
      category: 'communication'
    },
    {
      id: 5,
      timestamp: '2026-01-21 11:30:00',
      type: 'review_started',
      user: 'Dr. Sarah Williams',
      description: 'Started medical director review',
      details: 'Reviewing authorization request for skilled nursing facility stay',
      status: 'in_progress',
      category: 'review'
    },
    {
      id: 6,
      timestamp: '2026-01-20 15:00:00',
      type: 'alert_triggered',
      user: 'System',
      description: 'High risk alert generated',
      details: 'Patient flagged for high readmission risk based on clinical indicators',
      status: 'completed',
      category: 'alert'
    },
    {
      id: 7,
      timestamp: '2026-01-20 13:15:00',
      type: 'appointment_scheduled',
      user: 'Scheduler Lisa Anderson',
      description: 'Scheduled follow-up appointment',
      details: 'Patient appointment scheduled with specialist for 2026-01-25',
      status: 'completed',
      category: 'scheduling'
    },
    {
      id: 8,
      timestamp: '2026-01-20 10:45:00',
      type: 'claim_submitted',
      user: 'Billing Department',
      description: 'Insurance claim submitted',
      details: 'Claim #12345 submitted to insurance provider for processing',
      status: 'pending',
      category: 'billing'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const categories = [
    { value: 'all', label: 'All Activities', icon: Clock },
    { value: 'clinical', label: 'Clinical', icon: FileText },
    { value: 'authorization', label: 'Authorization', icon: CheckCircle },
    { value: 'documentation', label: 'Documentation', icon: FileText },
    { value: 'communication', label: 'Communication', icon: MessageSquare },
    { value: 'review', label: 'Review', icon: User },
    { value: 'alert', label: 'Alerts', icon: AlertCircle },
    { value: 'scheduling', label: 'Scheduling', icon: Calendar },
    { value: 'billing', label: 'Billing', icon: FileText }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} style={{ color: '#10b981' }} />;
      case 'pending':
        return <Clock size={16} style={{ color: '#f59e0b' }} />;
      case 'in_progress':
        return <AlertCircle size={16} style={{ color: '#3b82f6' }} />;
      default:
        return <Clock size={16} style={{ color: '#6b7280' }} />;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'note_added':
        return <FileText size={16} style={{ color: '#6b7280' }} />;
      case 'decision_made':
        return <CheckCircle size={16} style={{ color: '#10b981' }} />;
      case 'document_uploaded':
        return <FileText size={16} style={{ color: '#8b5cf6' }} />;
      case 'message_sent':
        return <MessageSquare size={16} style={{ color: '#3b82f6' }} />;
      case 'review_started':
        return <User size={16} style={{ color: '#f59e0b' }} />;
      case 'alert_triggered':
        return <AlertCircle size={16} style={{ color: '#dc2626' }} />;
      case 'appointment_scheduled':
        return <Calendar size={16} style={{ color: '#10b981' }} />;
      case 'claim_submitted':
        return <FileText size={16} style={{ color: '#6366f1' }} />;
      default:
        return <Clock size={16} style={{ color: '#6b7280' }} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'pending':
        return '#f59e0b';
      case 'in_progress':
        return '#3b82f6';
      default:
        return '#6b7280';
    }
  };

  const filteredActivities = activities.filter(activity => {
    const matchesFilter = filter === 'all' || activity.category === filter;
    const matchesSearch = activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.details.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div>
      <div className="form-section">
        <h3>Activity Timeline</h3>
        
        {/* Filters and Search */}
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
                placeholder="Search activities..."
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
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="date"
                placeholder="Start date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                style={{
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '0.9rem'
                }}
              />
              <input
                type="date"
                placeholder="End date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                style={{
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '0.9rem'
                }}
              />
            </div>
          </div>

          {/* Category Filters */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map((category) => {
              const Icon = category.icon;
              const count = category.value === 'all' 
                ? activities.length 
                : activities.filter(a => a.category === category.value).length;
              
              return (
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
                  <Icon size={14} />
                  {category.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Activity List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredActivities.map((activity) => (
            <div key={activity.id} style={{
              display: 'flex',
              gap: '1rem',
              padding: '1rem',
              backgroundColor: 'white',
              border: '1px solid #e1e8ed',
              borderRadius: '8px',
              transition: 'all 0.2s ease'
            }}>
              {/* Timeline */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#f8fafc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #e1e8ed'
                }}>
                  {getTypeIcon(activity.type)}
                </div>
                <div style={{
                  width: '2px',
                  height: '40px',
                  backgroundColor: '#e1e8ed',
                  marginTop: '0.5rem'
                }} />
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1e3c72', fontSize: '1rem' }}>
                      {activity.description}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748b', fontSize: '0.875rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <User size={14} />
                        {activity.user}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={14} />
                        {formatDate(activity.timestamp)}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        {getStatusIcon(activity.status)}
                        <span style={{ color: getStatusColor(activity.status) }}>
                          {activity.status.replace('_', ' ')}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div style={{ color: '#4b5563', lineHeight: '1.5', fontSize: '0.9rem' }}>
                  {activity.details}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            color: '#64748b'
          }}>
            <Clock size={48} style={{ margin: '0 auto 1rem', color: '#d1d5db' }} />
            <p>No activities found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Activity Summary */}
      <div className="form-section">
        <h3>Activity Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#16a34a' }}>
              {activities.filter(a => a.status === 'completed').length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#15803d' }}>Completed</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#fefce8',
            border: '1px solid #fef3c7',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#d97706' }}>
              {activities.filter(a => a.status === 'pending').length}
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
              {activities.filter(a => a.status === 'in_progress').length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#1d4ed8' }}>In Progress</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#64748b' }}>
              {activities.length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#475569' }}>Total Activities</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activities;
