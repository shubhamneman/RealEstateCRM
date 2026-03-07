# Real Estate CRM Mobile Application

A cross-platform mobile application for managing real estate leads built with React Native, TypeScript, and modern best practices.

## 📱 Features

- **Authentication**: Email + OTP login with secure token storage
- **Lead Management**: View, search, filter, and sort leads
- **Lead Details**: Complete lead information with status updates and comments
- **Add New Leads**: Form validation with comprehensive input fields
- **Quick Actions**: Call, WhatsApp, and Email integration
- **Pagination**: Efficient data loading with pull-to-refresh
- **Offline Storage**: AsyncStorage for authentication persistence

## 🎯 Screens

### 1. Login Screen
- Email validation
- 4-digit OTP verification (use `1234` for testing)
- Secure token storage
- Loading states and error handling

### 2. Leads List Screen
- Paginated list (20 leads per page)
- Pull-to-refresh functionality
- Search by client name or mobile number
- Filter by status
- Sort by created date (ascending/descending)
- Floating action button to add new leads

### 3. Lead Detail Screen
- Complete lead information display
- Status update dropdown
- Add/view comments
- Quick action buttons (Call, WhatsApp, Email)
- Timeline information

### 4. Add Lead Screen
- Form validation with react-hook-form + yup
- Required fields: Name, Mobile, Project, Source, Assignee
- Optional field: Email
- Success/error feedback

## 🛠️ Tech Stack

- **Framework**: React Native 0.84.1
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **State Management**: Context API with useReducer
- **Form Handling**: React Hook Form + Yup validation
- **Storage**: AsyncStorage
- **UI Components**: Custom components with consistent styling

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── LeadCard.tsx
│   └── Picker.tsx
├── screens/            # Screen components
│   ├── LoginScreen.tsx
│   ├── LeadsListScreen.tsx
│   ├── LeadDetailScreen.tsx
│   └── AddLeadScreen.tsx
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx
├── services/          # API services
│   └── api.ts
├── store/            # State management
│   └── AuthContext.tsx
├── types/            # TypeScript definitions
│   └── index.ts
├── utils/            # Helper functions
│   └── helpers.ts
└── constants/        # App constants

mock/
└── data.json         # Mock data (20 leads)
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 22.11.0
- React Native development environment set up
- For iOS: Xcode and CocoaPods
- For Android: Android Studio and SDK

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd DemoProject
```

2. **Install dependencies**
```bash
npm install
```

3. **iOS Setup** (macOS only)
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### Running the App

#### Android
```bash
npm run android
```

#### iOS
```bash
npm run ios
```

#### Start Metro Bundler
```bash
npm start
```

## 🔐 Test Credentials

- **Email**: Any valid email format (e.g., `test@example.com`)
- **OTP**: `1234`

## 📊 Mock Data

The application uses mock data from `mock/data.json` with:
- 20 sample leads
- 5 projects
- 3 agents
- 5 sources
- 7 status types

## 🏗️ Architecture Decisions

### State Management
- **Context API with useReducer**: Chosen for authentication state management due to simplicity and built-in React support
- Avoids Redux overhead for this application size
- Easy to test and maintain

### Form Handling
- **React Hook Form + Yup**: Industry-standard combination for form validation
- Minimal re-renders
- Declarative validation schema
- TypeScript support

### Navigation
- **React Navigation**: Most popular and well-maintained navigation library
- Native stack navigator for performance
- Type-safe navigation with TypeScript

### API Service
- **Mock API Service**: Simulates real API with delays
- Easy to replace with actual API endpoints
- Centralized data management

### Component Design
- **Atomic Design Principles**: Small, reusable components
- Consistent styling with StyleSheet
- Props interface for type safety

## 🎨 Design Patterns

- **Container/Presentational Pattern**: Screens handle logic, components handle UI
- **Custom Hooks**: Reusable logic extraction (useAuth)
- **Composition**: Building complex UIs from simple components
- **Single Responsibility**: Each component has one clear purpose

## ✅ Features Implemented

- ✅ Authentication with OTP
- ✅ Secure token storage
- ✅ Lead listing with pagination
- ✅ Search functionality
- ✅ Filter by status
- ✅ Sort by date
- ✅ Pull-to-refresh
- ✅ Lead detail view
- ✅ Status updates
- ✅ Comments system
- ✅ Quick actions (Call, WhatsApp, Email)
- ✅ Add new lead with validation
- ✅ TypeScript strict typing
- ✅ Clean architecture
- ✅ Responsive design
- ✅ Loading states
- ✅ Error handling

## 📱 Screenshots

[Add screenshots here after running the app]

## 🧪 Testing

Run tests:
```bash
npm test
```

## 🔧 Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### iOS Build Issues
```bash
cd ios
pod deintegrate
pod install
cd ..
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
```

## 📝 Assumptions Made

1. **Authentication**: Mock OTP system (production would use real OTP service)
2. **API**: All API calls are mocked with simulated delays
3. **Data Persistence**: Leads are stored in memory (production would use backend)
4. **Offline Support**: Basic token storage only (full offline mode not implemented)
5. **Permissions**: Assumes user grants phone/email permissions

## 🚀 Future Enhancements

- Unit and integration tests
- Dark mode support
- Offline data synchronization
- Push notifications
- Lead analytics dashboard
- Export functionality
- Advanced filtering options
- Image upload for leads
- Document attachments

## 📄 License

This project is created for assessment purposes.

## 👨‍💻 Developer Notes

- All TypeScript types are properly defined
- No `any` types used
- Components are fully typed
- Error boundaries can be added for production
- Performance optimizations applied (FlatList, memo where needed)
- Accessibility labels can be added for better a11y support

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ using React Native**
