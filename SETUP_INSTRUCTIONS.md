# Setup Instructions

Complete step-by-step guide to set up and run the Real Estate CRM application.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (>= 22.11.0)
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **npm** (comes with Node.js)
   - Verify: `npm --version`

3. **React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```

### For iOS Development (macOS only)

4. **Xcode** (latest version)
   - Download from Mac App Store
   - Install Command Line Tools:
     ```bash
     xcode-select --install
     ```

5. **CocoaPods**
   ```bash
   sudo gem install cocoapods
   ```

6. **Ruby** (for CocoaPods)
   - macOS comes with Ruby
   - Or install via Homebrew: `brew install ruby`

### For Android Development

7. **Android Studio**
   - Download from: https://developer.android.com/studio
   - Install Android SDK
   - Set up Android Virtual Device (AVD)

8. **Java Development Kit (JDK)**
   - JDK 17 or higher
   - Verify: `java -version`

9. **Environment Variables**
   Add to your `~/.bash_profile` or `~/.zshrc`:
   ```bash
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```

---

## 🚀 Installation Steps

### Step 1: Clone or Download the Project

```bash
cd /path/to/your/projects
# If you have the project, navigate to it
cd DemoProject
```

### Step 2: Install Node Dependencies

```bash
npm install
```

This will install all required packages:
- React Navigation
- AsyncStorage
- React Hook Form
- Yup
- And all other dependencies

**Expected time**: 2-3 minutes

### Step 3: iOS Setup (macOS only)

```bash
# Navigate to iOS directory
cd ios

# Install Ruby dependencies
bundle install

# Install CocoaPods dependencies
bundle exec pod install

# Return to project root
cd ..
```

**Expected time**: 3-5 minutes

**Troubleshooting iOS Setup:**

If you encounter pod install errors:
```bash
cd ios
pod deintegrate
pod install
cd ..
```

If you get Ruby version errors:
```bash
# Install rbenv
brew install rbenv

# Install Ruby 2.7 or higher
rbenv install 2.7.6
rbenv global 2.7.6
```

### Step 4: Android Setup

No additional setup required if Android Studio is properly configured.

**Verify Android Setup:**
```bash
# Check if adb is accessible
adb devices

# Should show your emulator or connected device
```

---

## ▶️ Running the Application

### Start Metro Bundler

Open a terminal and run:
```bash
npm start
```

Keep this terminal running. You should see:
```
Welcome to Metro!
Fast - Scalable - Integrated

To reload the app press "r"
To open developer menu press "d"
```

### Run on iOS

Open a **new terminal** (keep Metro running) and run:
```bash
npm run ios
```

**Options:**
```bash
# Run on specific simulator
npm run ios -- --simulator="iPhone 15 Pro"

# List available simulators
xcrun simctl list devices
```

**Expected time**: 2-3 minutes for first build

### Run on Android

Open a **new terminal** (keep Metro running) and run:
```bash
npm run android
```

**Before running:**
1. Start Android emulator from Android Studio, OR
2. Connect physical device with USB debugging enabled

**Expected time**: 3-5 minutes for first build

---

## 🧪 Verify Installation

Once the app launches:

1. **Login Screen should appear**
   - Email input field
   - OTP input field
   - Login button

2. **Test Login**
   - Email: `test@example.com`
   - OTP: `1234`
   - Click Login

3. **Leads List should appear**
   - 20 leads displayed
   - Search bar at top
   - Filter and sort options
   - + button at bottom right

✅ If you see this, installation is successful!

---

## 🔧 Common Issues and Solutions

### Issue: Metro Bundler Port Already in Use

**Solution:**
```bash
# Kill process on port 8081
npx react-native start --reset-cache

# Or manually kill the process
lsof -ti:8081 | xargs kill
```

### Issue: iOS Build Fails

**Solution 1: Clean Build**
```bash
cd ios
xcodebuild clean
cd ..
npm run ios
```

**Solution 2: Reset Pods**
```bash
cd ios
rm -rf Pods
rm Podfile.lock
pod install
cd ..
```

**Solution 3: Clear Derived Data**
```bash
rm -rf ~/Library/Developer/Xcode/DerivedData
```

### Issue: Android Build Fails

**Solution 1: Clean Gradle**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

**Solution 2: Clear Gradle Cache**
```bash
cd android
./gradlew cleanBuildCache
cd ..
```

**Solution 3: Reset ADB**
```bash
adb kill-server
adb start-server
```

### Issue: Module Not Found

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules
rm package-lock.json
npm install
npm start -- --reset-cache
```

### Issue: TypeScript Errors

**Solution:**
```bash
# Restart TypeScript server in your IDE
# Or run type check
npx tsc --noEmit
```

### Issue: Simulator Not Opening

**iOS:**
```bash
# Open simulator manually
open -a Simulator

# Then run
npm run ios
```

**Android:**
```bash
# List emulators
emulator -list-avds

# Start specific emulator
emulator -avd Pixel_5_API_33
```

---

## 🔄 Reset Everything

If nothing works, nuclear option:

```bash
# Clean everything
rm -rf node_modules
rm -rf ios/Pods
rm -rf ios/build
rm -rf android/build
rm -rf android/app/build
rm package-lock.json
rm ios/Podfile.lock

# Reinstall
npm install
cd ios && pod install && cd ..

# Clear caches
npm start -- --reset-cache

# In new terminal
npm run ios
# or
npm run android
```

---

## 📱 Running on Physical Device

### iOS Physical Device

1. Open `ios/DemoProject.xcworkspace` in Xcode
2. Select your device from device list
3. Update Bundle Identifier if needed
4. Click Run button

### Android Physical Device

1. Enable Developer Options on device
2. Enable USB Debugging
3. Connect device via USB
4. Verify connection: `adb devices`
5. Run: `npm run android`

---

## 🎯 Development Workflow

### Recommended Setup

1. **Terminal 1**: Metro Bundler
   ```bash
   npm start
   ```

2. **Terminal 2**: iOS or Android
   ```bash
   npm run ios
   # or
   npm run android
   ```

3. **IDE**: VS Code or your preferred editor
   - Open project folder
   - Edit files
   - Save to see changes (Fast Refresh)

### Hot Reload

- **Fast Refresh**: Automatic on file save
- **Manual Reload**: 
  - iOS: Press `R` in simulator
  - Android: Press `R` twice or shake device

### Developer Menu

- **iOS**: Cmd + D
- **Android**: Cmd + M (Mac) or Ctrl + M (Windows/Linux)

Options:
- Reload
- Debug
- Show Inspector
- Show Perf Monitor

---

## 📊 Verify Dependencies

Check if all dependencies are installed correctly:

```bash
npm list --depth=0
```

Should show:
- @react-navigation/native
- @react-navigation/native-stack
- @react-native-async-storage/async-storage
- react-hook-form
- yup
- @hookform/resolvers
- react-native-gesture-handler
- react-native-screens
- react-native-safe-area-context

---

## 🧹 Maintenance Commands

### Update Dependencies
```bash
npm update
```

### Check for Outdated Packages
```bash
npm outdated
```

### Run Linter
```bash
npm run lint
```

### Run Tests
```bash
npm test
```

### Format Code
```bash
npx prettier --write "src/**/*.{ts,tsx}"
```

---

## 📞 Getting Help

If you encounter issues:

1. Check this guide first
2. Review error messages carefully
3. Search for error on Google/Stack Overflow
4. Check React Native documentation
5. Check package-specific documentation

### Useful Resources

- React Native Docs: https://reactnative.dev/
- React Navigation: https://reactnavigation.org/
- React Hook Form: https://react-hook-form.com/
- TypeScript: https://www.typescriptlang.org/

---

## ✅ Setup Complete!

You should now have:
- ✅ All dependencies installed
- ✅ iOS/Android environment configured
- ✅ App running on simulator/emulator
- ✅ Hot reload working
- ✅ Ready to develop

**Next Steps:**
1. Read [QUICKSTART.md](./QUICKSTART.md) for feature overview
2. Read [DEMO_GUIDE.md](./DEMO_GUIDE.md) for testing guide
3. Read [README.md](./README.md) for architecture details

---

**Happy Coding! 🚀**
