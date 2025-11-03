# Florakart 🌸

Florakart is a modern, feature-rich mobile e-commerce application built with React Native and Expo, specifically designed for selling plants and flora-related products. The application provides a seamless shopping experience with a beautiful user interface and robust functionality.


## Features

- 🔐 **Authentication System**
  - User registration and login
  - Password recovery functionality
  - Secure authentication flow

- 🏠 **Home Screen**
  - Featured products showcase
  - Product categories
  - Search functionality
  - Product recommendations

- 🌿 **Product Management**
  - Detailed product views
  - Product categorization
  - High-quality product images
  - Product ratings and reviews
  - Product pricing and availability

- 🛒 **Shopping Cart**
  - Add/remove items
  - Quantity adjustment
  - Cart summary
  - Price calculations

- 💳 **Checkout Process**
  - Multiple payment options
  - Order summary
  - Shipping information
  - Order confirmation

- 👤 **User Features**
  - User profile management
  - Order history
  - Saved items
  - Delivery tracking

## Project Architecture

The project follows a clean and modular architecture:

\`\`\`
src/
├── assets/          # Images and static resources
├── components/      # Reusable UI components
│   ├── cart/       # Cart-related components
│   ├── common/     # Shared/common components
│   └── product/    # Product-related components
├── constants/      # Application constants and theme
├── hooks/         # Custom React hooks
├── navigation/    # Navigation configuration
├── screens/       # Main application screens
│   ├── auth/     # Authentication screens
│   ├── cart/     # Cart management screens
│   ├── checkout/ # Checkout process screens
│   ├── Home/     # Home and main screens
│   └── product/  # Product-related screens
├── store/        # State management (Zustand)
└── utils/        # Utility functions
\`\`\`

## Technology Stack

- **Framework**: React Native
- **Development Platform**: Expo
- **Navigation**: React Navigation
- **State Management**: Zustand
- **UI Components**: Native components + Custom components
- **Icons**: Expo Vector Icons
- **Animations**: React Native Reanimated
- **Gesture Handling**: React Native Gesture Handler

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or pnpm
- Expo CLI
- iOS Simulator (Mac only) or Android Studio (for Android emulator)

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/Navaneethp007/Florakart.git
cd Florakart
\`\`\`

2. Install dependencies:
\`\`\`bash
pnpm install
\`\`\`

### Running the App

- **Start the development server**:
\`\`\`bash
pnpm start
\`\`\`


## Development

- The app uses React Navigation for routing and navigation
- State management is handled by Zustand
- Consistent styling is maintained through the theme configuration in \`src/constants/theme.js\`
- Reusable components are stored in the \`src/components\` directory
- Screen components are organized in the \`src/screens\` directory

## Build and Deployment

### Building for Production

1. **For Android**:
   ```bash
   eas build -p android --profile production
   ```

2. **For iOS**:
   ```bash
   eas build -p ios --profile production
   ```