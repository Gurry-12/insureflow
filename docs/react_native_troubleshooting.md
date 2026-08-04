# React Native: From Creation to Troubleshooting

This document outlines the workflow from creating a React Native application to resolving common Metro bundler port conflicts on a physical Android device (specifically when running alongside a Spring Boot backend).

---

## 1. App Creation

To initialize a new React Native project without using an Expo template, you typically use the React Native Community CLI:

```bash
npx @react-native-community/cli@latest init InsureFlow
```
*This command creates the boilerplate structure, installs dependencies, and prepares the iOS and Android native projects.*

## 2. The Port Conflict Issue

### The Setup
1. A **Spring Boot** application was started, which by default runs its Tomcat server on **port 8081**.
2. The React Native application was launched via `npx react-native run-android`. 

### The Error
Because React Native's Metro Bundler also attempts to run on **port 8081** by default, it either failed to start or the Android app failed to connect to it. This resulted in the app displaying a red error screen on the device:

> **Unable to load script.**
> Make sure you're running Metro or that your bundle 'index.android.bundle' is packaged correctly for release.
> The device must either be USB connected (with bundler set to "localhost:8081")...

## 3. Resolving the Issue (Step-by-Step)

Since port 8081 was taken by the Spring app, the solution is to run the Metro bundler on a different port (e.g., **8082**) and tell the physical device to look there.

### Step 3.1: Check Connected Devices
First, ensure your Android device (e.g., Oppo A16) is connected with USB Debugging enabled.
```bash
adb devices
```
*You should see a device ID followed by `device`. If it says `unauthorized`, you must accept the USB debugging prompt on the phone screen.*

### Step 3.2: Forward the New Port over USB
You need to tell the Android device to forward requests on port 8082 over the USB cable to your computer's localhost.
```bash
adb reverse tcp:8082 tcp:8082
```

### Step 3.3: Start Metro on the New Port
Start the React Native packager explicitly on port 8082 so it doesn't conflict with Spring Boot.
```bash
npx react-native start --port 8082
```

### Step 3.4: Rebuild the App
In a separate terminal, trigger the Android build. This step might take a long time (sometimes 3-10 minutes) especially during the `:react-native-reanimated:buildCMakeDebug` phase.
```bash
npx react-native run-android
```

### Step 3.5: Configure the App to Use Port 8082
Even though Metro is running on 8082, the app on your phone is hardcoded to look for `localhost:8081` in development mode. You must change this manually in the Developer Menu.

1. **Open the Developer Menu:** Normally, you shake the device. If shaking doesn't work (common on Oppo devices), run this command from your computer:
   ```bash
   adb shell input keyevent 82
   ```
2. **Change the Port:** 
   - In the menu that appears on your phone, tap **Settings**.
   - Tap **Debug server host & port for device**.
   - Type exactly `localhost:8082` (or your computer's local IP address like `192.168.x.x:8082`).
   - Press **OK**.
3. **Reload:** Go back to the red error screen and press **Reload** (or press `r` in the Metro terminal). The app will now successfully connect to port 8082, fetch the JavaScript bundle, and render properly!

## 4. Troubleshooting API Calls: Emulator vs. Physical Device

When your React Native app makes requests to your backend (e.g., Spring Boot running on `localhost:8081`), the behavior is entirely different depending on whether you are using an Android Emulator or a Physical Device.

### For Android Emulators
When running on an emulator, the emulator has its own isolated network.
- **The Problem:** `localhost` inside the emulator refers to the emulator itself, not your computer.
- **The Solution:** Use the special IP address `10.0.2.2`. This is a built-in alias that the Android Emulator uses to point back to your computer's `localhost`.
- **Example:** Set your API base URL to `http://10.0.2.2:8081/api`

### For Physical Devices (e.g., Oppo A16)
When running on a physical phone, it is completely separate from your computer's network. `10.0.2.2` will **NOT** work, and `localhost` refers to the phone itself.

**Solution A: ADB Reverse (USB Only)**
If you are plugged in via USB, you can forward the API port just like you did for the Metro bundler:
```bash
adb reverse tcp:8081 tcp:8081
```
After running this command, you can safely use `http://localhost:8081/api` in your app code, because the phone will forward that request over the USB cable to your computer's Spring Boot server.

**Solution B: Use Your Computer's Local IP (Wireless/Standalone)**
If you want to use the app over Wi-Fi without a cable, you must use your computer's actual local IPv4 address (found via `ipconfig` on Windows).
Example:
```javascript
// Change this:
const API_URL = "http://localhost:8081/api";

// To this:
const API_URL = "http://192.168.1.5:8081/api"; 
```
