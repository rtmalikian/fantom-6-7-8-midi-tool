# Installation Guide

## Standard Installation

For most systems:

```bash
npm install
npm start
```

## Installation on macOS/Linux with Build Issues

If you encounter build errors (especially on macOS with Apple Silicon):

```bash
# Install with flags to bypass compilation errors
npm install --legacy-peer-deps --ignore-scripts

# Run the Electron app (GUI) - this might work even if MIDI doesn't
npm start

# For testing MIDI connection only
node midi_test.js
```

## Alternative Usage Without Node.js Dependencies

The following files can be used without Node.js dependencies:

- `fantom_controller_gui.html` - Open directly in Chrome/Edge/Opera that support Web MIDI API
- These HTML files work without installing any dependencies

## Prerequisites

- Node.js 12+ (if using Node.js features)
- Xcode command-line tools on macOS (for native build): `xcode-select --install`
- Roland Fantom synthesizer connected via USB
- USB-MIDI drivers installed on your system

## Common Solutions for Build Issues

1. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

2. **Remove node_modules and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install --legacy-peer-deps --ignore-scripts
   ```

3. **For Apple Silicon Macs, try installing with:**
   ```bash
   npm install --legacy-peer-deps --ignore-scripts --build-from-source
   ```

4. **If you just want to use the GUI without MIDI functionality:**
   - You can run `npm start` to launch the Electron app
   - The app will start but may show a MIDI error
   - The HTML GUI (`fantom_controller_gui.html`) is often more reliable

## Verification

After installation, you can test the system by running:

```bash
npm run test
```

If you see MIDI ports listed, the system is working. If you see errors about missing dependencies, this is expected on some systems and you can still use the HTML interface.