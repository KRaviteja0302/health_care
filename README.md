# Healthcare Dashboard Application

A comprehensive healthcare management dashboard built with React 18, featuring member management, analytics, and multi-screen navigation.

## 🚀 Features

### 📊 Analytics Dashboard
- **Real-time Analytics**: Member statistics with interactive charts
- **Risk Level Distribution**: Visual representation of member risk categories
- **Enrollment Status Tracking**: Monitor active, pending, and N/A enrollments
- **Quick Statistics**: High-level KPIs and performance metrics

### 👥 Member Management
- **94 Dummy Members**: Realistic healthcare data with proper risk distribution
  - High Risk: 12 members
  - Medium Risk: 28 members  
  - Low Risk: 34 members
  - No Risk: 20 members
- **Advanced Filtering**: Filter by risk level, search functionality
- **Member Details**: Complete member profiles with enrollment status

### 🏥 Multi-Screen Navigation
- **Dashboard**: Main analytics and member overview
- **Auth Details**: Authorization information and service details
- **MD Review**: Medical director review functionality
- **Activities**: Activity timeline and audit trail
- **Notes**: Clinical documentation management
- **Documents**: Medical records and file management

### 🎨 Professional UI/UX
- **Blue & White Theme**: Professional healthcare color scheme
- **Responsive Design**: Works on all screen sizes
- **Interactive Components**: Hover effects, smooth transitions
- **Header Notifications**: Functional notification and settings dropdowns

## 🛠️ Technology Stack

- **React 18**: Modern React with functional components and hooks
- **Lucide React**: Professional icon library
- **CSS Grid & Flexbox**: Modern responsive layouts
- **Inline Styling**: Component-based styling approach

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd healthcare-dashboard

# Install dependencies
npm install

# Start the development server
npm start
```

## 🌐 Usage

The application runs on `http://localhost:3000` by default.

### Navigation
- Use the sidebar to navigate between different screens
- Click on member names to view detailed information
- Use the search and filter functionality to find specific members
- Access notifications and settings from the header

### Key Features
1. **Dashboard**: View analytics and member overview
2. **Risk Filtering**: Click risk level buttons to filter members
3. **Member Search**: Use the search bar to find members by name or ID
4. **Multi-Screen**: Navigate between 6 different functional screens

## 📁 Project Structure

```
src/
├── components/
│   ├── Analytics.js      # Analytics dashboard with charts
│   ├── Dashboard.js      # Main member management dashboard
│   ├── AuthDetails.js    # Authorization details screen
│   ├── MDReview.js       # Medical director review
│   ├── Activities.js     # Activity timeline
│   ├── Notes.js          # Clinical notes management
│   ├── Documents.js      # Document management
│   ├── Header.js         # Application header
│   ├── Sidebar.js        # Navigation sidebar
│   ├── Dropdown.js       # Custom dropdown component
│   └── DecisionForm.js   # Decision form component
├── App.js                # Main application component
├── index.js              # Application entry point
└── index.css             # Global styles
```

## 🎯 Key Components

### Analytics Component
- Real-time data visualization
- Bar charts and percentage breakdowns
- Responsive grid layout
- Color-coded metrics

### Dashboard Component
- Member table with pagination
- Risk level filtering
- Search functionality
- Navigation to detailed views

### Header Component
- Notification system with dropdown
- Settings menu
- User profile section
- Responsive design

## 🔧 Configuration

The application uses:
- **Port**: 3000 (default React port)
- **Theme**: Blue and white healthcare theme
- **Data**: 94 dummy members with realistic healthcare data

## 📝 Development Notes

- Built with React 18 functional components
- Uses useState for state management
- Implements responsive design patterns
- Includes comprehensive error handling
- Features smooth animations and transitions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please open an issue in the GitHub repository.

---

**Built with ❤️ for healthcare management**
