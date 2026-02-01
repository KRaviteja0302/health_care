import React, { useState } from 'react';
import { FileText, Plus, User, Calendar, Clock, Edit, Trash2, Save, X, Search, Filter } from 'lucide-react';

const Notes = () => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      type: 'clinical',
      title: 'Initial Assessment',
      content: 'Patient presents with acute lower back pain radiating to left leg. Pain rated 7/10 on numeric scale. No previous history of similar symptoms. Physical examination reveals limited range of motion in lumbar spine. Positive straight leg raise test at 45 degrees on left side. Neurological examination intact. Plan: MRI lumbar spine, physical therapy referral, pain management with NSAIDs.',
      author: 'Dr. Sarah Johnson',
      date: '2026-01-22',
      time: '10:30 AM',
      category: 'assessment',
      priority: 'high',
      tags: ['back pain', 'initial assessment', 'neurological']
    },
    {
      id: 2,
      type: 'progress',
      title: 'Follow-up Visit - Week 2',
      content: 'Patient reports improvement in pain symptoms, now rated 4/10. Physical therapy initiated and patient is compliant with home exercise program. Range of motion improved by 30%. Still experiencing some numbness in left foot. Continue current treatment plan, add neuropathic pain medication if symptoms persist.',
      author: 'Dr. Michael Chen',
      date: '2026-01-20',
      time: '2:15 PM',
      category: 'follow-up',
      priority: 'medium',
      tags: ['follow-up', 'improvement', 'physical therapy']
    },
    {
      id: 3,
      type: 'consultation',
      title: 'Neurology Consultation',
      content: 'Neurology consultation completed. MRI results show L4-L5 disc herniation with mild nerve root compression. Neurologist recommends conservative treatment for 6 weeks before considering surgical intervention. Patient educated on signs and symptoms requiring immediate medical attention.',
      author: 'Dr. Emily Davis',
      date: '2026-01-18',
      time: '11:45 AM',
      category: 'consultation',
      priority: 'high',
      tags: ['neurology', 'MRI', 'disc herniation']
    },
    {
      id: 4,
      type: 'treatment',
      title: 'Treatment Plan Update',
      content: 'Treatment plan modified based on neurology recommendations. Added gabapentin for neuropathic pain. Increased physical therapy frequency to 3 times per week. Patient counseled on proper body mechanics and lifting techniques. Follow-up scheduled in 2 weeks.',
      author: 'Dr. Sarah Johnson',
      date: '2026-01-16',
      time: '9:00 AM',
      category: 'treatment',
      priority: 'medium',
      tags: ['treatment plan', 'medication', 'physical therapy']
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [newNote, setNewNote] = useState({
    type: 'clinical',
    title: '',
    content: '',
    category: 'assessment',
    priority: 'medium',
    tags: []
  });

  const noteTypes = [
    { value: 'clinical', label: 'Clinical Note' },
    { value: 'progress', label: 'Progress Note' },
    { value: 'consultation', label: 'Consultation' },
    { value: 'treatment', label: 'Treatment Plan' },
    { value: 'administrative', label: 'Administrative' }
  ];

  const categories = [
    { value: 'assessment', label: 'Assessment' },
    { value: 'follow-up', label: 'Follow-up' },
    { value: 'consultation', label: 'Consultation' },
    { value: 'treatment', label: 'Treatment' },
    { value: 'discharge', label: 'Discharge' }
  ];

  const priorities = [
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#dc2626';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getTypeIcon = (type) => {
    return <FileText size={16} style={{ color: '#6b7280' }} />;
  };

  const handleAddNote = () => {
    if (newNote.title && newNote.content) {
      const note = {
        id: notes.length + 1,
        ...newNote,
        author: 'Dr. Sarah Johnson',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      };
      setNotes([note, ...notes]);
      setNewNote({
        type: 'clinical',
        title: '',
        content: '',
        category: 'assessment',
        priority: 'medium',
        tags: []
      });
      setShowAddForm(false);
    }
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
  };

  const handleSaveEdit = () => {
    setNotes(notes.map(note => 
      note.id === editingNote.id ? editingNote : note
    ));
    setEditingNote(null);
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const filteredNotes = notes.filter(note => {
    const matchesFilter = filter === 'all' || note.category === filter;
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <div className="form-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>Clinical Notes</h3>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn btn-primary"
          >
            <Plus size={16} />
            Add Note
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
                placeholder="Search notes..."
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
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={{
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '0.9rem'
              }}
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Add Note Form */}
        {showAddForm && (
          <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e1e8ed' }}>
            <h4 style={{ margin: '0 0 1rem 0', color: '#1e3c72' }}>Add New Note</h4>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Note Type</label>
                <select
                  value={newNote.type}
                  onChange={(e) => setNewNote(prev => ({ ...prev, type: e.target.value }))}
                  className="form-select"
                >
                  {noteTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  value={newNote.category}
                  onChange={(e) => setNewNote(prev => ({ ...prev, category: e.target.value }))}
                  className="form-select"
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  value={newNote.priority}
                  onChange={(e) => setNewNote(prev => ({ ...prev, priority: e.target.value }))}
                  className="form-select"
                >
                  {priorities.map(pri => (
                    <option key={pri.value} value={pri.value}>{pri.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: 'span 3' }}>
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={newNote.title}
                  onChange={(e) => setNewNote(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter note title"
                />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 3' }}>
                <label className="form-label">Content</label>
                <textarea
                  className="form-textarea"
                  value={newNote.content}
                  onChange={(e) => setNewNote(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Enter note content..."
                  rows={6}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button onClick={handleAddNote} className="btn btn-primary">
                <Save size={16} />
                Save Note
              </button>
              <button onClick={() => setShowAddForm(false)} className="btn btn-secondary">
                <X size={16} />
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Notes List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredNotes.map((note) => (
            <div key={note.id} style={{
              padding: '1.5rem',
              backgroundColor: 'white',
              border: '1px solid #e1e8ed',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}>
              {editingNote && editingNote.id === note.id ? (
                // Edit Mode
                <div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Title</label>
                      <input
                        type="text"
                        className="form-input"
                        value={editingNote.title}
                        onChange={(e) => setEditingNote(prev => ({ ...prev, title: e.target.value }))}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <select
                        value={editingNote.category}
                        onChange={(e) => setEditingNote(prev => ({ ...prev, category: e.target.value }))}
                        className="form-select"
                      >
                        {categories.map(cat => (
                          <option key={cat.value} value={cat.value}>{cat.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Priority</label>
                      <select
                        value={editingNote.priority}
                        onChange={(e) => setEditingNote(prev => ({ ...prev, priority: e.target.value }))}
                        className="form-select"
                      >
                        {priorities.map(pri => (
                          <option key={pri.value} value={pri.value}>{pri.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group" style={{ gridColumn: 'span 3' }}>
                      <label className="form-label">Content</label>
                      <textarea
                        className="form-textarea"
                        value={editingNote.content}
                        onChange={(e) => setEditingNote(prev => ({ ...prev, content: e.target.value }))}
                        rows={6}
                      />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button onClick={handleSaveEdit} className="btn btn-primary">
                      <Save size={16} />
                      Save
                    </button>
                    <button onClick={() => setEditingNote(null)} className="btn btn-secondary">
                      <X size={16} />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // View Mode
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                        {getTypeIcon(note.type)}
                        <h4 style={{ margin: 0, color: '#1e3c72', fontSize: '1.1rem' }}>
                          {note.title}
                        </h4>
                        <span style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: '20px',
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          backgroundColor: `${getPriorityColor(note.priority)}20`,
                          color: getPriorityColor(note.priority)
                        }}>
                          {note.priority}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748b', fontSize: '0.875rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <User size={14} />
                          {note.author}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Calendar size={14} />
                          {note.date}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Clock size={14} />
                          {note.time}
                        </span>
                        <span style={{
                          padding: '0.25rem 0.5rem',
                          backgroundColor: '#e6f3ff',
                          color: '#1e3c72',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: '500'
                        }}>
                          {note.category}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => handleEditNote(note)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#1e3c72',
                          cursor: 'pointer',
                          padding: '0.5rem',
                          borderRadius: '4px',
                          transition: 'background-color 0.2s ease'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#e6f3ff'}
                        onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#dc2626',
                          cursor: 'pointer',
                          padding: '0.5rem',
                          borderRadius: '4px',
                          transition: 'background-color 0.2s ease'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#fef2f2'}
                        onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem' }}>
                    {note.content}
                  </div>

                  {note.tags && note.tags.length > 0 && (
                    <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {note.tags.map((tag, index) => (
                        <span key={index} style={{
                          padding: '0.25rem 0.5rem',
                          backgroundColor: '#f3f4f6',
                          color: '#6b7280',
                          borderRadius: '4px',
                          fontSize: '0.75rem'
                        }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            color: '#64748b'
          }}>
            <FileText size={48} style={{ margin: '0 auto 1rem', color: '#d1d5db' }} />
            <p>No notes found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Notes Summary */}
      <div className="form-section">
        <h3>Notes Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#16a34a' }}>
              {notes.filter(n => n.priority === 'high').length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#15803d' }}>High Priority</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#fefce8',
            border: '1px solid #fef3c7',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#d97706' }}>
              {notes.filter(n => n.priority === 'medium').length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#b45309' }}>Medium Priority</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#16a34a' }}>
              {notes.filter(n => n.priority === 'low').length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#15803d' }}>Low Priority</div>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#64748b' }}>
              {notes.length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#475569' }}>Total Notes</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notes;
