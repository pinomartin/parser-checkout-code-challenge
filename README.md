# 💳 Checkout Challenge

A React Native payment application integrating with Checkout.com API for secure credit card processing with 3D Secure authentication.

## ✨ Features

- Real-time card input masking and validation (Luhn algorithm)
- Auto card type detection (Visa, Mastercard, Amex)
- 3D Secure authentication via WebView
- Deep linking for payment results
- Light/dark theme support
- Cross-platform (iOS, Android, Web)
- Comprehensive unit tests

## 🛠️ Tech Stack

- **React Native** 0.81.4 + **Expo** 54.0.1
- **TypeScript** 5.9.2
- **React Navigation** 7.x (Native Stack)
- **Zod** - Schema validation
- **react-native-advanced-input-mask** - Masked inputs
- **react-native-reanimated** - Animations
- **react-native-webview** - 3DS rendering
- **Jest** + **Testing Library** - Unit testing

## 🚀 Setup

### Prerequisites
- Node.js 18+
- Bun installed
- iOS Simulator or Android Emulator

### Installation

```bash
# Install dependencies
bun install

# Create .env file with your Checkout.com API keys
echo "EXPO_PUBLIC_CHECKOUT_SANDBOX_PUBLIC_KEY=your_public_key" > .env
echo "EXPO_PUBLIC_CHECKOUT_SANDBOX_PRIVATE_KEY=your_private_key" >> .env

# Generate native projects
bunx expo prebuild

# Start development server
bun start

# Run on platform
bun run ios     # iOS
bun run android # Android
```

## 🧪 Testing

```bash
bun test              # Run all tests
bun test:watch        # Watch mode
bun test:coverage     # Coverage report
```

**Test Coverage:**
- TextInputMask (26 tests)
- ThemedText (13 tests)
- ThemedView (9 tests)
- Utils (8 tests)

## 📂 Project Structure

```
src/
├── api/              # Checkout.com API integration
├── components/       # Reusable UI components + tests
├── constants/        # Colors, payment configs
├── hooks/            # useThemeColor, useColorScheme
├── navigation/       # Routes and screens
│   └── screens/      # Home, SecureWebView, ResultPayment
├── schemas/          # Zod validation schemas
└── utils/            # Card type detection
```

## 🔒 Security & Validation

- **Tokenization**: Cards tokenized before processing
- **3D Secure**: All payments require 3DS auth
- **No Storage**: Card data never persisted
- **Luhn Algorithm**: Card number checksum validation
- **Real-time Validation**: Instant error feedback

### Card Detection

| Brand | First Digit | Color |
|-------|-------------|-------|
| Visa | 4 | Blue |
| Mastercard | 5 | Orange |
| Amex | 3 | Red |

## 🧪 Test Cards (Sandbox)

| Card Number | Brand | CVV | Expiration | 3DS Password |
|------------|-------|-----|------------|--------------|
| 4242 4242 4242 4242 | Visa | 100 | 06/2030 | Checkout1! |
| 5555 5555 5555 4444 | Mastercard | 100 | 06/2030 | Checkout1! |
| 3782 8224 6310 005 | Amex | 100 | 06/2030 | Checkout1! |

💡 Use **"Preload Data"** button in app for quick testing

## 🔧 Configuration

### Change Payment Amount
Edit `src/api/index.ts`:
```typescript
amount: 6540,  // Pence (£65.40)
currency: "GBP"
```

### Deep Linking URLs
- Success: `checkoutchallenge://resultpayment/success`
- Failure: `checkoutchallenge://resultpayment/failure`

## 🐛 Troubleshooting

```bash
# Clear cache
bunx expo start --clear

# iOS pod install
cd ios && pod install && cd ..

# Clean Android
cd android && ./gradlew clean && cd ..
```

## 📚 Resources

- [Checkout.com API Docs](https://www.checkout.com/docs)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)

---

**Built with React Native + Expo + Checkout.com**
