import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DecisionForm from './components/DecisionForm';
import Dashboard from './components/Dashboard';
import AuthDetails from './components/AuthDetails';
import MDReview from './components/MDReview';
import Activities from './components/Activities';
import Notes from './components/Notes';
import Documents from './components/Documents';
import './index.css';

const App = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [activeTab, setActiveTab] = useState('auth-details');

  const tabs = [
    { id: 'auth-details', label: 'Auth Details' },
    { id: 'decisions', label: 'Decisions' },
    { id: 'md-review', label: 'MD Review' },
    { id: 'activities', label: 'Activities' },
    { id: 'notes', label: 'Notes' },
    { id: 'documents', label: 'Documents' }
  ];

  const handleNavigation = (view) => {
    if (view === 'authorization') {
      setActiveView('auth-details');
      setActiveTab('auth-details');
    } else {
      setActiveView(view);
    }
  };

  if (activeView === 'dashboard') {
    return <Dashboard onNavigate={handleNavigation} />;
  }

  return (
    <div className="app">
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Header onNavigate={handleNavigation} />
        <div style={{ display: 'flex', flex: 1 }}>
          <Sidebar />
          <div className="main-content">
            <div className="content-header">
              <div className="auth-info">
                <div className="auth-number">Auth # B75RQGEXY</div>
                <div className="auth-status status-open">Open</div>
              </div>
              <div className="tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="content-area">
              {activeTab === 'auth-details' && <AuthDetails />}
              {activeTab === 'decisions' && (
                <>
                  <div className="decision-header">
                    <div className="decision-title">Decision #1 | Code: A0021</div>
                    <div className="decision-code">
                      Initial authorization request for inpatient hospital stay
                    </div>
                  </div>
                  <DecisionForm />
                </>
              )}
              {activeTab === 'md-review' && <MDReview />}
              {activeTab === 'activities' && <Activities />}
              {activeTab === 'notes' && <Notes />}
              {activeTab === 'documents' && <Documents />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
