# Roland Fantom-6, Fantom-7, Fantom-8 MIDI SysEx Controller & Editor

Advanced MIDI SysEx controller and editor for Roland Fantom-6, Fantom-7, and Fantom-8 synthesizers with GUI and command-line interfaces for real-time parameter control, sound design, and SysEx message management.

## Overview

The Fantom-6, Fantom-7, and Fantom-8 MIDI SysEx Controller is a comprehensive software tool designed for sound designers, musicians, and electronic music producers who need advanced control over their Roland Fantom synthesizers. This open-source project provides both command-line and graphical user interfaces for real-time parameter adjustment using MIDI SysEx messages, enabling precise sound design and parameter management.

Developed by Raphael Tomas Malikian, this cross-platform tool supports MIDI control for multiple zones and partials, with comprehensive parameter mapping for filters, LFOs, envelopes, pitch, and effects. The software is perfect for live performance, studio production, and sound design workflows.

## Keywords

MIDI, SysEx, Roland, Fantom-6, Fantom-7, Fantom-8, synthesizer, controller, editor, sound design, parameters, LFO, filter, envelope, pitch, effects, MIDI interface, music production, electronic music.

## Features

- **Command-line interface** for quick parameter testing, automation, and batch processing of MIDI SysEx commands
- **Graphical user interface** with real-time controls and visual feedback for intuitive sound design
- **Multiple zone support** (up to 16 zones/voices) for complex multi-timbral arrangements
- **Multi-partial control** with separate controls for each part of a zone, ideal for advanced sound design
- **Comprehensive parameter mapping** for filters, LFOs, envelopes, pitch, and effects - covering all major sound-shaping parameters
- **MIDI device selection** with support for different Panel IDs to work with multiple connected devices
- **Real-time debugging** with hex message logging for advanced MIDI SysEx troubleshooting and analysis
- **Cross-platform compatibility** supporting Windows, macOS, and Linux systems
- **Support for all Fantom-6, Fantom-7, and Fantom-8 operating system versions**
- **Web-based MIDI interface** using Web MIDI API for browser-based control without native installations
- **Parameter automation** and preset management for complex sound programming
- **Professional sound design tools** for electronic music production and live performance

## Files

- `fantom_controller.js`: Command-line MIDI SysEx controller (full parameter set)
- `fantom_controller_cli.js`: Command-line MIDI SysEx controller (minimal parameter set)
- `fantom_controller_app.html`: Electron GUI application (main interface)
- `fantom_controller_gui.html`: Standalone Web MIDI API GUI
- `main.js`: Electron application entry point
- `midi_test.js`: MIDI port discovery utility
- `sysex_lfo.html`: Sample LFO testing interface

## Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Connect your Roland Fantom via USB

## Usage

### Command-line Interface

Run the command-line controller:
```bash
node fantom_controller.js
```

The application will automatically detect your Fantom and provide a command-line interface for parameter control.

### Electron GUI

Run the Electron application:
```bash
npm start
```

This will launch the graphical interface where you can:
1. Select your MIDI output port
2. Choose your device ID (Panel ID setting on the Fantom)
3. Select the zone and partial to control
4. Adjust parameters using the sliders

### Standalone Web GUI

Open `fantom_controller_gui.html` in a compatible browser (Chrome, Edge, or Opera) that supports the Web MIDI API.

## System Requirements

- Node.js 12+ for command-line and Electron GUI interfaces
- Roland Fantom-6, Fantom-7, or Fantom-8 synthesizer with USB-MIDI capability
- USB cable for MIDI connection (or MIDI interface for traditional MIDI connections)
- For the Electron desktop application: Electron runtime environment
- Compatible operating systems: Windows, macOS, or Linux
- Xcode command-line tools for macOS users (for native MIDI library compilation)
- At least 50MB free disk space for application installation
- Modern web browser (Chrome, Edge, or Opera) for HTML-based MIDI interface with Web MIDI API support

## Installation Notes for macOS

On macOS, you may encounter compilation errors when installing the easymidi dependency. If this happens, you'll need to:

1. Install Xcode command-line tools:
   ```bash
   xcode-select --install
   ```

2. If you still have issues, you may need to install additional build tools or use a different MIDI library.

3. For alternative MIDI packages that don't require native compilation, consider using web-based interfaces (fantom_controller_gui.html) which use the Web MIDI API.

## Documentation

For the official Roland Fantom MIDI Implementation document, please refer to the original source:
[ROLAND FANTOM-6/7/8 MIDI IMPLEMENTATION](https://www.roland.com/us/support/by_product/fantom_8/owners_manuals/558de106-54c3-4b47-a4c2-c96b61603a93/)

## Dependencies

- `easymidi`: MIDI interface library (may require native compilation)
- `electron`: For the desktop application

## Alternative MIDI Libraries

If you encounter issues with easymidi, you may consider alternative MIDI libraries such as:
- `web-midi-api` for browser-based applications
- `midi` package (though this also requires native compilation)
- `@julusian/midi` as a more recent alternative

The HTML-based interfaces in this project use the Web MIDI API which doesn't require Node.js packages for MIDI access.

## Supported Parameters

Comprehensive MIDI SysEx control over all major sound design parameters including:
- **Filter controls**: Cutoff frequency, resonance, keyboard tracking, velocity sensitivity
- **LFO controls**: Multiple LFO depths, rates, and waveforms for modulation
- **Envelope controls**: Pitch, TVF (Time Variant Filter), and TVA (Time Variant Amplifier) envelope parameters
- **Pitch controls**: Coarse and fine tuning, pitch bend range, portamento
- **Partial and zone management**: Individual partial levels, panning, and mixing
- **Effects processing**: Chorus and reverb send levels, MFX parameters
- **Vibrato and pitch modulation**: Rate, depth, and sensitivity controls
- **Advanced sound shaping**: TVF cutoff, resonance, key follow, velocity sensitivity
- **Envelope timing**: All ADSR and multi-stage envelope parameters
- **Real-time performance controls**: Vibrato, auto-pan, and other performance parameters

## Use Cases & Applications

This MIDI SysEx controller is ideal for:
- **Sound design**: Deep editing of individual patches and creating new sounds
- **Live performance**: Real-time parameter manipulation during performances
- **Studio production**: Precise control over synthesizer parameters for recording
- **Education**: Teaching synthesis concepts and parameter relationships
- **Patch management**: Organizing and editing large collections of sounds
- **Automation**: Creating parameter changes over time for evolving textures
- **Troubleshooting**: Direct access to all parameters for technical analysis

## Device IDs

The application supports different Panel ID settings on your Fantom:
- Panel ID 16 = Device ID 0x10
- Panel ID 17 = Device ID 0x11
- Panel ID 18 = Device ID 0x12
- Panel ID 19 = Device ID 0x13
- Panel ID 20 = Device ID 0x14
- Panel ID 21 = Device ID 0x15
- Panel ID 22 = Device ID 0x16
- Panel ID 23 = Device ID 0x17

Make sure to select the same Device ID in the application as configured on your Fantom.

## Troubleshooting

- If your Fantom isn't detected, make sure the USB-MIDI driver is properly installed
- Check that no other application is using the MIDI ports
- For Electron app, ensure your security settings allow MIDI access
- In the Web version, make sure your browser supports the Web MIDI API
- On macOS and some Linux systems, you may encounter compilation errors with the `easymidi` package. This is due to native compilation requirements. If this occurs, you can still use the HTML-based interfaces that use the Web MIDI API without Node.js dependencies.
- If npm install fails on native dependencies, try installing with `npm install --legacy-peer-deps --ignore-scripts`

## Installation Guide

For detailed installation instructions including troubleshooting for macOS and Linux systems, see [INSTALL.md](INSTALL.md).

## License

MIT License - see the LICENSE file for details.

## Author

Originally created by Raphael Tomas Malikian (rtmalikian@gmail.com) from Palmdale, California.

Created with the help of Qwen Code using coder-model.

## Disclaimer

This software is provided as-is without warranty. Use at your own risk. Always ensure your Fantom synthesizer settings are backed up before using SysEx controllers.

## Related Roland Devices & Compatibility

While specifically designed for the Roland Fantom-6, Fantom-7, and Fantom-8, this SysEx controller may be adaptable for use with other Roland synthesizers that use similar MIDI SysEx implementations, including:
- Roland Fantom-X series
- Roland JD series
- Roland JUPITER series
- Other Roland devices supporting SysEx DT1 messages

## Compatibility with Other Synthesizers

The underlying architecture of this software could potentially be adapted for:
- Yamaha synthesizers with SysEx support
- Korg synthesizers with SysEx implementation
- Other MIDI-capable synthesizers requiring parameter control

## Contributing

Feel free to fork this repository and submit pull requests for improvements. Bug reports and feature requests are also welcome via GitHub issues.

## Future Improvements

Check out our [TODO.md](TODO.md) file for planned improvements and features you could contribute to.

## About the Developer

Created by Raphael Tomas Malikian from Palmdale, California. Specializing in MIDI applications, sound design tools, and electronic music software development. For questions, support, or custom development, contact: rtmalikian@gmail.com

Developed with the help of Qwen Code using coder-model.

## Tags

#MIDI #SysEx #Roland #Fantom #Synthesizer #SoundDesign #MusicProduction #ElectronicMusic #MIDISoftware #SynthController #Fantom6 #Fantom7 #Fantom8 #MusicTech #AudioSoftware