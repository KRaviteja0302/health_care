import React, { useState } from 'react';
import { Search, Bell, User, Settings, ChevronDown, AlertCircle } from 'lucide-react';
import Analytics from './Analytics';

const Dashboard = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const navigationTabs = [
    { name: 'My Members', count: 94, active: true },
    { name: 'Assigned Authorizations', count: 1, active: false, onClick: () => onNavigate && onNavigate('authorization') },
    { name: 'Requests', count: 2, active: false },
    { name: 'My Activities', count: 10, active: false },
    { name: 'Assigned Complaints', count: 5, active: false },
    { name: 'Faxes', count: 8, active: false },
    { name: 'MD Review', count: 3, active: false }
  ];

  const riskFilters = [
    { level: 'all', label: 'All Risk', count: 94 },
    { level: 'high', label: 'High Risk', count: 12 },
    { level: 'medium', label: 'Medium Risk', count: 28 },
    { level: 'low', label: 'Low Risk', count: 34 },
    { level: 'no', label: 'No Risk', count: 20 }
  ];

  const memberData = [
    // High Risk Members (12)
    { id: '10050', name: 'Aaron Allen', enrollment: 'Active', program: 'Complex Care Management, High Risk OB', dob: '12/02/2016', riskLevel: 'High Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: true },
    { id: '10051', name: 'Betty Brown', enrollment: 'Active', program: 'Complex Care Management', dob: '03/15/1985', riskLevel: 'High Risk', lastContact: '01/18/2026', nextContact: '01/25/2026', hasAlert: true },
    { id: '10052', name: 'Charles Clark', enrollment: 'Active', program: 'High Risk OB', dob: '07/22/1990', riskLevel: 'High Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10053', name: 'Diana Davis', enrollment: 'Pending', program: 'SNF', dob: '11/08/1978', riskLevel: 'High Risk', lastContact: '01/16/2026', nextContact: '01/28/2026', hasAlert: true },
    { id: '10054', name: 'Edward Evans', enrollment: 'Active', program: 'Complex Care Management, High Risk OB', dob: '02/14/1965', riskLevel: 'High Risk', lastContact: '01/19/2026', nextContact: '01/26/2026', hasAlert: false },
    { id: '10055', name: 'Florence Foster', enrollment: 'Active', program: 'SNF', dob: '09/30/1992', riskLevel: 'High Risk', lastContact: '01/14/2026', nextContact: '01/29/2026', hasAlert: true },
    { id: '10056', name: 'George Garcia', enrollment: 'N/A', program: 'Complex Care Management', dob: '05/18/1980', riskLevel: 'High Risk', lastContact: '01/18/2026', nextContact: '02/02/2026', hasAlert: false },
    { id: '10057', name: 'Helen Harris', enrollment: 'Active', program: 'High Risk OB, SNF', dob: '12/25/1975', riskLevel: 'High Risk', lastContact: '01/17/2026', nextContact: '01/31/2026', hasAlert: true },
    { id: '10058', name: 'Ivan Ivanov', enrollment: 'Pending', program: 'Complex Care Management', dob: '08/12/1988', riskLevel: 'High Risk', lastContact: '01/16/2026', nextContact: '01/27/2026', hasAlert: false },
    { id: '10059', name: 'Julia Johnson', enrollment: 'Active', program: 'SNF', dob: '04/05/1995', riskLevel: 'High Risk', lastContact: '01/19/2026', nextContact: '02/03/2026', hasAlert: true },
    { id: '10060', name: 'Kevin Kim', enrollment: 'Active', program: 'Complex Care Management', dob: '06/22/1972', riskLevel: 'High Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10061', name: 'Laura Lee', enrollment: 'Pending', program: 'High Risk OB', dob: '01/18/1983', riskLevel: 'High Risk', lastContact: '01/18/2026', nextContact: '02/01/2026', hasAlert: true },
    
    // Medium Risk Members (28)
    { id: '10062', name: 'Michael Miller', enrollment: 'Active', program: 'Complex Care Management', dob: '09/10/1978', riskLevel: 'Medium Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10063', name: 'Nancy Nelson', enrollment: 'Active', program: 'SNF', dob: '03/25/1991', riskLevel: 'Medium Risk', lastContact: '01/16/2026', nextContact: '01/30/2026', hasAlert: true },
    { id: '10064', name: 'Oliver Owens', enrollment: 'N/A', program: 'Complex Care Management', dob: '07/15/1984', riskLevel: 'Medium Risk', lastContact: '01/17/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10065', name: 'Patricia Parker', enrollment: 'Active', program: 'High Risk OB', dob: '11/30/1976', riskLevel: 'Medium Risk', lastContact: '01/15/2026', nextContact: '01/29/2026', hasAlert: true },
    { id: '10066', name: 'Quentin Quinn', enrollment: 'Pending', program: 'SNF', dob: '02/28/1989', riskLevel: 'Medium Risk', lastContact: '01/18/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10067', name: 'Rachel Roberts', enrollment: 'Active', program: 'Complex Care Management', dob: '05/12/1973', riskLevel: 'Medium Risk', lastContact: '01/16/2026', nextContact: '01/30/2026', hasAlert: true },
    { id: '10068', name: 'Steven Smith', enrollment: 'Active', program: 'SNF', dob: '08/20/1987', riskLevel: 'Medium Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10069', name: 'Tina Taylor', enrollment: 'N/A', program: 'High Risk OB', dob: '12/05/1979', riskLevel: 'Medium Risk', lastContact: '01/17/2026', nextContact: '01/31/2026', hasAlert: true },
    { id: '10070', name: 'Victor White', enrollment: 'Active', program: 'Complex Care Management', dob: '04/18/1982', riskLevel: 'Medium Risk', lastContact: '01/15/2026', nextContact: '01/29/2026', hasAlert: false },
    { id: '10071', name: 'Wendy Wilson', enrollment: 'Pending', program: 'SNF', dob: '09/25/1990', riskLevel: 'Medium Risk', lastContact: '01/18/2026', nextContact: '02/01/2026', hasAlert: true },
    { id: '10072', name: 'Xavier Adams', enrollment: 'Active', program: 'Complex Care Management', dob: '06/10/1975', riskLevel: 'Medium Risk', lastContact: '01/16/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10073', name: 'Yolanda Young', enrollment: 'Active', program: 'High Risk OB', dob: '01/30/1988', riskLevel: 'Medium Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: true },
    { id: '10074', name: 'Zachary Zimmer', enrollment: 'N/A', program: 'SNF', dob: '07/22/1981', riskLevel: 'Medium Risk', lastContact: '01/17/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10075', name: 'Amy Anderson', enrollment: 'Active', program: 'Complex Care Management', dob: '03/15/1977', riskLevel: 'Medium Risk', lastContact: '01/15/2026', nextContact: '01/29/2026', hasAlert: true },
    { id: '10076', name: 'Brian Baker', enrollment: 'Pending', program: 'SNF', dob: '10/08/1986', riskLevel: 'Medium Risk', lastContact: '01/18/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10077', name: 'Carol Campbell', enrollment: 'Active', program: 'High Risk OB', dob: '05/20/1974', riskLevel: 'Medium Risk', lastContact: '01/16/2026', nextContact: '01/30/2026', hasAlert: true },
    { id: '10078', name: 'David Davis', enrollment: 'Active', program: 'Complex Care Management', dob: '08/12/1989', riskLevel: 'Medium Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10079', name: 'Eva Edwards', enrollment: 'N/A', program: 'SNF', dob: '12/01/1980', riskLevel: 'Medium Risk', lastContact: '01/17/2026', nextContact: '01/31/2026', hasAlert: true },
    { id: '10080', name: 'Frank Foster', enrollment: 'Active', program: 'High Risk OB', dob: '04/25/1983', riskLevel: 'Medium Risk', lastContact: '01/15/2026', nextContact: '01/29/2026', hasAlert: false },
    { id: '10081', name: 'Grace Green', enrollment: 'Pending', program: 'Complex Care Management', dob: '09/18/1976', riskLevel: 'Medium Risk', lastContact: '01/18/2026', nextContact: '02/01/2026', hasAlert: true },
    { id: '10082', name: 'Henry Hill', enrollment: 'Active', program: 'SNF', dob: '02/14/1985', riskLevel: 'Medium Risk', lastContact: '01/16/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10083', name: 'Iris Jackson', enrollment: 'Active', program: 'Complex Care Management', dob: '06/30/1979', riskLevel: 'Medium Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: true },
    { id: '10084', name: 'Jack King', enrollment: 'N/A', program: 'High Risk OB', dob: '11/22/1982', riskLevel: 'Medium Risk', lastContact: '01/17/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10085', name: 'Karen Kelly', enrollment: 'Active', program: 'SNF', dob: '05/08/1987', riskLevel: 'Medium Risk', lastContact: '01/15/2026', nextContact: '01/29/2026', hasAlert: true },
    { id: '10086', name: 'Leo Lewis', enrollment: 'Pending', program: 'Complex Care Management', dob: '08/16/1978', riskLevel: 'Medium Risk', lastContact: '01/18/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10087', name: 'Mary Martin', enrollment: 'Active', program: 'High Risk OB', dob: '01/25/1984', riskLevel: 'Medium Risk', lastContact: '01/16/2026', nextContact: '01/30/2026', hasAlert: true },
    { id: '10088', name: 'Nathan Moore', enrollment: 'Active', program: 'SNF', dob: '10/12/1971', riskLevel: 'Medium Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10089', name: 'Olivia Perez', enrollment: 'N/A', program: 'Complex Care Management', dob: '03/30/1990', riskLevel: 'Medium Risk', lastContact: '01/17/2026', nextContact: '01/31/2026', hasAlert: true },

    // Low Risk Members (34)
    { id: '10090', name: 'Paul Roberts', enrollment: 'Active', program: 'Complex Care Management', dob: '07/15/1980', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10091', name: 'Susan Scott', enrollment: 'Active', program: 'SNF', dob: '11/20/1975', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10092', name: 'Thomas Turner', enrollment: 'N/A', program: 'High Risk OB', dob: '04/10/1988', riskLevel: 'Low Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10093', name: 'Uma Walker', enrollment: 'Active', program: 'Complex Care Management', dob: '09/05/1982', riskLevel: 'Low Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10094', name: 'Vincent White', enrollment: 'Pending', program: 'SNF', dob: '02/28/1979', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10095', name: 'Wanda Wood', enrollment: 'Active', program: 'High Risk OB', dob: '06/12/1986', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10096', name: 'Xavier Young', enrollment: 'Active', program: 'Complex Care Management', dob: '12/20/1973', riskLevel: 'Low Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10097', name: 'Yvonne Adams', enrollment: 'N/A', program: 'SNF', dob: '05/18/1981', riskLevel: 'Low Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10098', name: 'Zachary Baker', enrollment: 'Active', program: 'High Risk OB', dob: '08/25/1984', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10099', name: 'Alice Clark', enrollment: 'Pending', program: 'Complex Care Management', dob: '01/30/1987', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10100', name: 'Bob Davis', enrollment: 'Active', program: 'SNF', dob: '10/15/1978', riskLevel: 'Low Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10101', name: 'Catherine Evans', enrollment: 'Active', program: 'High Risk OB', dob: '03/22/1983', riskLevel: 'Low Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10102', name: 'Daniel Foster', enrollment: 'N/A', program: 'Complex Care Management', dob: '07/08/1976', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10103', name: 'Emily Gray', enrollment: 'Active', program: 'SNF', dob: '11/30/1985', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10104', name: 'Frank Harris', enrollment: 'Pending', program: 'High Risk OB', dob: '04/18/1980', riskLevel: 'Low Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10105', name: 'Grace Jackson', enrollment: 'Active', program: 'Complex Care Management', dob: '09/12/1974', riskLevel: 'Low Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10106', name: 'Henry Martin', enrollment: 'Active', program: 'SNF', dob: '02/25/1989', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10107', name: 'Isabella Nelson', enrollment: 'N/A', program: 'High Risk OB', dob: '06/20/1977', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10108', name: 'James Robinson', enrollment: 'Active', program: 'Complex Care Management', dob: '12/05/1982', riskLevel: 'Low Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10109', name: 'Karen Smith', enrollment: 'Pending', program: 'SNF', dob: '08/10/1975', riskLevel: 'Low Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10110', name: 'Liam Taylor', enrollment: 'Active', program: 'High Risk OB', dob: '03/15/1988', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10111', name: 'Megan White', enrollment: 'Active', program: 'Complex Care Management', dob: '10/20/1981', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10112', name: 'Nathan Wilson', enrollment: 'N/A', program: 'SNF', dob: '05/28/1979', riskLevel: 'Low Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10113', name: 'Olivia Brown', enrollment: 'Active', program: 'High Risk OB', dob: '09/14/1984', riskLevel: 'Low Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10114', name: 'Peter Davis', enrollment: 'Pending', program: 'Complex Care Management', dob: '01/30/1973', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10115', name: 'Quinn Miller', enrollment: 'Active', program: 'SNF', dob: '07/22/1986', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10116', name: 'Rachel Johnson', enrollment: 'Active', program: 'High Risk OB', dob: '11/08/1978', riskLevel: 'Low Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10117', name: 'Samuel Lee', enrollment: 'N/A', program: 'Complex Care Management', dob: '04/25/1983', riskLevel: 'Low Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10118', name: 'Teresa Martinez', enrollment: 'Active', program: 'SNF', dob: '08/18/1972', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10119', name: 'Victor Garcia', enrollment: 'Pending', program: 'High Risk OB', dob: '12/10/1987', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10120', name: 'Wendy Rodriguez', enrollment: 'Active', program: 'Complex Care Management', dob: '06/15/1980', riskLevel: 'Low Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10121', name: 'Xavier Lopez', enrollment: 'Active', program: 'SNF', dob: '09/30/1975', riskLevel: 'Low Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10122', name: 'Yvonne Hill', enrollment: 'N/A', program: 'High Risk OB', dob: '02/20/1989', riskLevel: 'Low Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10123', name: 'Zachary Wright', enrollment: 'Active', program: 'Complex Care Management', dob: '05/12/1976', riskLevel: 'Low Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },

    // No Risk Members (20)
    { id: '10124', name: 'Alice Cooper', enrollment: 'Active', program: 'Complex Care Management', dob: '08/15/1982', riskLevel: 'No Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10125', name: 'Benjamin Hall', enrollment: 'Active', program: 'SNF', dob: '03/20/1978', riskLevel: 'No Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10126', name: 'Charlotte Allen', enrollment: 'N/A', program: 'High Risk OB', dob: '10/10/1985', riskLevel: 'No Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10127', name: 'David Young', enrollment: 'Active', program: 'Complex Care Management', dob: '06/25/1979', riskLevel: 'No Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10128', name: 'Emma King', enrollment: 'Pending', program: 'SNF', dob: '12/05/1983', riskLevel: 'No Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10129', name: 'Frank Wright', enrollment: 'Active', program: 'High Risk OB', dob: '04/18/1976', riskLevel: 'No Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10130', name: 'Grace Lopez', enrollment: 'Active', program: 'Complex Care Management', dob: '09/12/1981', riskLevel: 'No Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10131', name: 'Henry Scott', enrollment: 'N/A', program: 'SNF', dob: '02/28/1974', riskLevel: 'No Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10132', name: 'Isabella Green', enrollment: 'Active', program: 'High Risk OB', dob: '07/20/1988', riskLevel: 'No Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10133', name: 'Jack Adams', enrollment: 'Pending', program: 'Complex Care Management', dob: '11/30/1977', riskLevel: 'No Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10134', name: 'Karen Baker', enrollment: 'Active', program: 'SNF', dob: '05/15/1980', riskLevel: 'No Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10135', name: 'Liam Nelson', enrollment: 'Active', program: 'High Risk OB', dob: '08/22/1984', riskLevel: 'No Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10136', name: 'Megan Carter', enrollment: 'N/A', program: 'Complex Care Management', dob: '01/25/1973', riskLevel: 'No Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10137', name: 'Noah Mitchell', enrollment: 'Active', program: 'SNF', dob: '10/18/1986', riskLevel: 'No Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10138', name: 'Olivia Perez', enrollment: 'Pending', program: 'High Risk OB', dob: '03/12/1979', riskLevel: 'No Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10139', name: 'Peter Roberts', enrollment: 'Active', program: 'Complex Care Management', dob: '06/30/1975', riskLevel: 'No Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false },
    { id: '10140', name: 'Quinn Turner', enrollment: 'Active', program: 'SNF', dob: '12/08/1982', riskLevel: 'No Risk', lastContact: '01/15/2026', nextContact: '01/30/2026', hasAlert: false },
    { id: '10141', name: 'Rachel Phillips', enrollment: 'N/A', program: 'High Risk OB', dob: '09/25/1987', riskLevel: 'No Risk', lastContact: '01/16/2026', nextContact: '01/31/2026', hasAlert: false },
    { id: '10142', name: 'Samuel Campbell', enrollment: 'Active', program: 'Complex Care Management', dob: '04/20/1971', riskLevel: 'No Risk', lastContact: '01/14/2026', nextContact: '01/28/2026', hasAlert: false },
    { id: '10143', name: 'Teresa Parker', enrollment: 'Pending', program: 'SNF', dob: '08/15/1978', riskLevel: 'No Risk', lastContact: '01/17/2026', nextContact: '02/01/2026', hasAlert: false }
  ];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'High Risk': return '#dc2626';
      case 'Medium Risk': return '#f59e0b';
      case 'Low Risk': return '#10b981';
      case 'No Risk': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const filteredMembers = memberData.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.id.includes(searchTerm);
    const matchesRisk = selectedRisk === 'all' || 
                        (selectedRisk === 'high' && member.riskLevel === 'High Risk') ||
                        (selectedRisk === 'medium' && member.riskLevel === 'Medium Risk') ||
                        (selectedRisk === 'low' && member.riskLevel === 'Low Risk') ||
                        (selectedRisk === 'no' && member.riskLevel === 'No Risk');
    return matchesSearch && matchesRisk;
  });

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentMembers = filteredMembers.slice(startIndex, endIndex);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Header */}
      <div className="header">
        <h1>Care Nirvana</h1>
        <div className="header-actions">
          <div style={{ position: 'relative' }}>
            <Bell size={20} />
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              backgroundColor: '#dc2626',
              color: 'white',
              borderRadius: '50%',
              width: '16px',
              height: '16px',
              fontSize: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>3</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: '#e6f3ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1e3c72'
            }}>
              <User size={16} />
            </div>
            <span>Dr. Sarah Johnson</span>
          </div>
          <Settings size={20} />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #e1e8ed',
        padding: '0 2rem'
      }}>
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
          {navigationTabs.map((tab, index) => (
            <button
              key={index}
              className={`tab ${tab.active ? 'active' : ''}`}
              onClick={tab.onClick || (() => {})}
              style={{
                padding: '1rem 1.5rem',
                border: 'none',
                background: 'none',
                color: tab.active ? '#1e3c72' : '#64748b',
                cursor: tab.onClick ? 'pointer' : 'default',
                fontSize: '0.9rem',
                fontWeight: '500',
                borderBottom: tab.active ? '3px solid #1e3c72' : '3px solid transparent',
                marginBottom: '-1px',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                if (tab.onClick) {
                  e.target.style.backgroundColor = '#f8fafc';
                  e.target.style.color = '#1e3c72';
                }
              }}
              onMouseOut={(e) => {
                if (tab.onClick && !tab.active) {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#64748b';
                }
              }}
            >
              {tab.name} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ 
        flex: 1, 
        backgroundColor: '#f5f7fa', 
        padding: '2rem', 
        overflow: 'auto',
        minHeight: 0
      }}>
        {/* Analytics Section */}
        <Analytics memberData={memberData} />

        {/* Search and Filters */}
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          marginBottom: '1.5rem',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={20} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#6b7280'
              }} />
              <input
                type="text"
                placeholder="Search members..."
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

          {/* Risk Level Filters */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {riskFilters.map((filter) => (
              <button
                key={filter.level}
                onClick={() => setSelectedRisk(filter.level)}
                style={{
                  padding: '0.5rem 1rem',
                  border: `1px solid ${selectedRisk === filter.level ? '#1e3c72' : '#d1d5db'}`,
                  backgroundColor: selectedRisk === filter.level ? '#e6f3ff' : 'white',
                  color: selectedRisk === filter.level ? '#1e3c72' : '#374151',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  transition: 'all 0.2s ease'
                }}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>

        {/* Members Table */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          overflow: 'hidden'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e1e8ed' }}>
                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Member</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Enrollment</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Program</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>DOB</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Risk Level</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Last Contact</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Next Contact</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentMembers.map((member, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background-color 0.2s ease' }}>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {member.hasAlert && (
                        <AlertCircle size={16} style={{ color: '#dc2626' }} />
                      )}
                      <div>
                        <div style={{ fontWeight: '500', color: '#1e3c72' }}>{member.name}</div>
                        <div style={{ fontSize: '0.875rem', color: '#64748b' }}>ID: {member.id}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', color: '#374151' }}>{member.enrollment}</td>
                  <td style={{ padding: '1rem', color: '#374151', maxWidth: '200px' }}>{member.program}</td>
                  <td style={{ padding: '1rem', color: '#374151' }}>{member.dob}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      backgroundColor: `${getRiskColor(member.riskLevel)}20`,
                      color: getRiskColor(member.riskLevel)
                    }}>
                      {member.riskLevel}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: '#374151' }}>{member.lastContact}</td>
                  <td style={{ padding: '1rem', color: '#374151' }}>{member.nextContact}</td>
                  <td style={{ padding: '1rem' }}>
                    <button 
                      onClick={() => onNavigate && onNavigate('authorization')}
                      style={{
                        padding: '0.5rem 1rem',
                        border: '1px solid #1e3c72',
                        backgroundColor: 'white',
                        color: '#1e3c72',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                        fontWeight: '500'
                      }}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 1.5rem',
            borderTop: '1px solid #e1e8ed',
            backgroundColor: '#f8fafc'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
                Items per page:
              </span>
              <select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                style={{
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  fontSize: '0.875rem'
                }}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
                {startIndex + 1}-{Math.min(endIndex, filteredMembers.length)} of {filteredMembers.length}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                style={{
                  padding: '0.5rem 1rem',
                  border: '1px solid #d1d5db',
                  backgroundColor: currentPage === 1 ? '#f9fafb' : 'white',
                  color: currentPage === 1 ? '#9ca3af' : '#374151',
                  borderRadius: '4px',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                style={{
                  padding: '0.5rem 1rem',
                  border: '1px solid #d1d5db',
                  backgroundColor: currentPage === totalPages ? '#f9fafb' : 'white',
                  color: currentPage === totalPages ? '#9ca3af' : '#374151',
                  borderRadius: '4px',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
