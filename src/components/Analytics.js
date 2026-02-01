import React from 'react';

const Analytics = ({ memberData }) => {
  // Calculate analytics data
  const totalMembers = memberData.length;
  const highRiskCount = memberData.filter(m => m.riskLevel === 'High Risk').length;
  const mediumRiskCount = memberData.filter(m => m.riskLevel === 'Medium Risk').length;
  const lowRiskCount = memberData.filter(m => m.riskLevel === 'Low Risk').length;
  const noRiskCount = memberData.filter(m => m.riskLevel === 'No Risk').length;
  
  const activeEnrollment = memberData.filter(m => m.enrollment === 'Active').length;
  const pendingEnrollment = memberData.filter(m => m.enrollment === 'Pending').length;
  const notApplicableEnrollment = memberData.filter(m => m.enrollment === 'N/A').length;
  
  const membersWithAlerts = memberData.filter(m => m.hasAlert).length;

  // Simple bar chart component
  const BarChart = ({ data, title, color }) => {
    const maxValue = Math.max(...data.map(item => item.value));
    
    return (
      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ margin: '0 0 1rem 0', color: '#1e3c72', fontSize: '1rem' }}>{title}</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {data.map((item, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ minWidth: '80px', fontSize: '0.875rem', color: '#374151' }}>
                {item.label}
              </div>
              <div style={{ flex: 1, backgroundColor: '#f3f4f6', borderRadius: '4px', height: '24px', position: 'relative' }}>
                <div
                  style={{
                    height: '100%',
                    backgroundColor: color,
                    borderRadius: '4px',
                    width: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%`,
                    transition: 'width 0.3s ease'
                  }}
                />
                <span style={{
                  position: 'absolute',
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Simplified pie chart using CSS
  const SimplePieChart = ({ data, title }) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    
    return (
      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ margin: '0 0 1rem 0', color: '#1e3c72', fontSize: '1rem' }}>{title}</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {data.map((item, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: '16px',
                height: '16px',
                backgroundColor: item.color,
                borderRadius: '2px'
              }} />
              <span style={{ fontSize: '0.875rem', color: '#374151', flex: 1 }}>
                {item.label}
              </span>
              <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>
                {item.value} ({total > 0 ? ((item.value / total) * 100).toFixed(1) : 0}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const riskData = [
    { label: 'High Risk', value: highRiskCount, color: '#dc2626' },
    { label: 'Medium Risk', value: mediumRiskCount, color: '#f59e0b' },
    { label: 'Low Risk', value: lowRiskCount, color: '#10b981' },
    { label: 'No Risk', value: noRiskCount, color: '#6b7280' }
  ];

  const enrollmentData = [
    { label: 'Active', value: activeEnrollment, color: '#10b981' },
    { label: 'Pending', value: pendingEnrollment, color: '#f59e0b' },
    { label: 'N/A', value: notApplicableEnrollment, color: '#6b7280' }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    }}>
      {/* Total Members Card */}
      <div style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        border: '1px solid #e1e8ed'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, color: '#1e3c72', fontSize: '1.1rem' }}>Total Members</h3>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#e6f3ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1e3c72',
            fontSize: '1.2rem',
            fontWeight: '600'
          }}>
            👥
          </div>
        </div>
        <div style={{ fontSize: '2rem', fontWeight: '600', color: '#1e3c72', marginBottom: '0.5rem' }}>
          {totalMembers}
        </div>
        <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
          Registered members
        </div>
      </div>

      {/* High Risk Alert Card */}
      <div style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        border: '1px solid #e1e8ed'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, color: '#1e3c72', fontSize: '1.1rem' }}>High Risk Alert</h3>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#fef2f2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#dc2626',
            fontSize: '1.2rem',
            fontWeight: '600'
          }}>
            ⚠️
          </div>
        </div>
        <div style={{ fontSize: '2rem', fontWeight: '600', color: '#dc2626', marginBottom: '0.5rem' }}>
          {highRiskCount}
        </div>
        <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
          Members require immediate attention
        </div>
      </div>

      {/* Members with Alerts Card */}
      <div style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        border: '1px solid #e1e8ed'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, color: '#1e3c72', fontSize: '1.1rem' }}>Active Alerts</h3>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#fefce8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#f59e0b',
            fontSize: '1.2rem',
            fontWeight: '600'
          }}>
            🔔
          </div>
        </div>
        <div style={{ fontSize: '2rem', fontWeight: '600', color: '#f59e0b', marginBottom: '0.5rem' }}>
          {membersWithAlerts}
        </div>
        <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
          Members with active notifications
        </div>
      </div>

      {/* Risk Level Distribution Chart */}
      <div style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        border: '1px solid #e1e8ed',
        gridColumn: 'span 2'
      }}>
        <h3 style={{ margin: '0 0 1.5rem 0', color: '#1e3c72', fontSize: '1.1rem' }}>Risk Level Distribution</h3>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <div style={{ flex: 1 }}>
            <BarChart data={riskData} title="Members by Risk Level" color="#1e3c72" />
          </div>
          <div style={{ flex: 1 }}>
            <SimplePieChart data={riskData} title="Risk Percentage" />
          </div>
        </div>
      </div>

      {/* Enrollment Status Chart */}
      <div style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        border: '1px solid #e1e8ed',
        gridColumn: 'span 2'
      }}>
        <h3 style={{ margin: '0 0 1.5rem 0', color: '#1e3c72', fontSize: '1.1rem' }}>Enrollment Status</h3>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <div style={{ flex: 1 }}>
            <BarChart data={enrollmentData} title="Members by Enrollment Status" color="#10b981" />
          </div>
          <div style={{ flex: 1 }}>
            <SimplePieChart data={enrollmentData} title="Enrollment Percentage" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        border: '1px solid #e1e8ed',
        gridColumn: 'span 3'
      }}>
        <h3 style={{ margin: '0 0 1.5rem 0', color: '#1e3c72', fontSize: '1.1rem' }}>Quick Statistics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1e3c72' }}>
              {totalMembers > 0 ? ((highRiskCount / totalMembers) * 100).toFixed(1) : 0}%
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>High Risk Rate</div>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#10b981' }}>
              {totalMembers > 0 ? ((activeEnrollment / totalMembers) * 100).toFixed(1) : 0}%
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Active Enrollment</div>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#f59e0b' }}>
              {totalMembers > 0 ? ((membersWithAlerts / totalMembers) * 100).toFixed(1) : 0}%
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Alert Coverage</div>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#6b7280' }}>
              {totalMembers > 0 ? ((noRiskCount / totalMembers) * 100).toFixed(1) : 0}%
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>No Risk Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
