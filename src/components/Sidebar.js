import React from 'react';
import { 
  UserCheck, 
  AlertTriangle, 
  Phone, 
  Users, 
  MessageSquare, 
  Settings,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    {
      section: 'Enrollment',
      icon: UserCheck,
      items: ['Member Information', 'Eligibility', 'Coverage Details']
    },
    {
      section: 'Risk Level',
      icon: AlertTriangle,
      items: ['Risk Assessment', 'Risk Factors', 'Care Plans']
    },
    {
      section: 'Contact Information',
      icon: Phone,
      items: ['Primary Contact', 'Emergency Contacts', 'Address Information']
    },
    {
      section: 'Care Team',
      icon: Users,
      items: ['Primary Care Physician', 'Specialists', 'Care Coordinators']
    },
    {
      section: 'Communication',
      icon: MessageSquare,
      items: ['Messages', 'Notifications', 'Appointment Reminders']
    },
    {
      section: 'Preferences',
      icon: Settings,
      items: ['Language Preferences', 'Communication Settings', 'Privacy Settings']
    }
  ];

  return (
    <div className="sidebar">
      {menuItems.map((section, index) => (
        <div key={index} className="sidebar-section">
          <h3>
            <section.icon size={16} />
            {section.section}
          </h3>
          {section.items.map((item, itemIndex) => (
            <div key={itemIndex} className="sidebar-item">
              <ChevronRight size={14} />
              {item}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
