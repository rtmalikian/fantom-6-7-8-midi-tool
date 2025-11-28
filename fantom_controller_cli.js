// --- IMPORT REQUIRED LIBRARIES ---
const easymidi = require('easymidi');
const readline = require('readline');

// --- CONSTANTS ---
const ROLAND_MANUFACTURER_ID = 0x41;
const FANTOM_MODEL_ID = [0x00, 0x00, 0x00, 0x5B];
const COMMAND_DT1 = 0x12;

// Common Fantom device IDs based on panel ID settings
const FANTOM_DEVICE_ID = {
    'ID16': 0x10,  // Panel ID 16
    'ID17': 0x11,  // Panel ID 17 
    'ID18': 0x12,  // Panel ID 18
    'ID19': 0x13,  // Panel ID 19
    'ID20': 0x14,  // Panel ID 20
    'ID21': 0x15,  // Panel ID 21
    'ID22': 0x16,  // Panel ID 22
    'ID23': 0x17,  // Panel ID 23
};

// Common parameter addresses for Fantom
const FANTOM_PARAMETERS = {
    // Zone 1 - Partial 1 Filter Cutoff
    ZONE1_PART1_FILTER_CUTOFF: [0x02, 0x10, 0x20, 0x01],
    // Zone 1 - Partial 1 Resonance
    ZONE1_PART1_FILTER_RES: [0x02, 0x10, 0x20, 0x02],
    // Zone 1 - Partial 1 LFO1 Rate
    ZONE1_PART1_LFO1_RATE: [0x02, 0x10, 0x24, 0x00],
    // Zone 1 - Partial 1 LFO1 Depth
    ZONE1_PART1_LFO1_DEPTH: [0x02, 0x10, 0x24, 0x01],
    // Zone 1 - Partial 1 LFO2 Rate
    ZONE1_PART1_LFO2_RATE: [0x02, 0x10, 0x24, 0x04],
    // Zone 1 - Partial 1 LFO2 Depth
    ZONE1_PART1_LFO2_DEPTH: [0x02, 0x10, 0x24, 0x05],
    // Master Volume
    MASTER_VOLUME: [0x00, 0x00, 0x04, 0x00],
    // System Master Tuning
    MASTER_TUNING: [0x40, 0x00, 0x00, 0x00],
};

// --- GLOBAL VARIABLES ---
let output;
let currentDeviceId = FANTOM_DEVICE_ID.ID16;  // Default device ID
let currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_FILTER_CUTOFF;  // Default parameter

// --- UTILITY FUNCTIONS ---

/**
 * Calculates the Roland checksum for the SysEx message.
 * The checksum is (128 - (sum of address bytes + data bytes) MOD 128) MOD 128.
 * @param {number[]} addressBytes - The 4-byte SysEx address.
 * @param {number[]} dataBytes - The data bytes to be sent.
 * @returns {number} The 7-bit checksum byte (0-127).
 */
function calculateChecksum(addressBytes, dataBytes) {
    let sum = 0;
    [...addressBytes, ...dataBytes].forEach(byte => {
        sum += byte;
    });
    // The result is the value that, when added to the sum, makes the total a multiple of 128.
    let checksum = (0x80 - (sum % 0x80)) % 0x80;
    return checksum;
}

/**
 * Constructs and sends the complete SysEx DT1 message.
 * @param {number} deviceId - The Fantom's SysEx Device ID.
 * @param {number[]} addressBytes - The 4-byte parameter address.
 * @param {number} dataValue - The 7-bit data value (0-127).
 */
function sendSysEx(deviceId, addressBytes, dataValue) {
    if (!output) {
        console.error("MIDI output not connected. Please ensure the Fantom is plugged in.");
        return;
    }

    const dataBytes = [dataValue];
    const checksum = calculateChecksum(addressBytes, dataBytes);

    // SysEx Format for easymidi: array without F0 and F7 (they get added automatically)
    const sysexMessageArray = [
        ROLAND_MANUFACTURER_ID,
        deviceId,
        ...FANTOM_MODEL_ID,
        COMMAND_DT1,
        ...addressBytes,
        dataBytes[0],
        checksum
    ];

    try {
        // easymidi sends SysEx with the send method using 'sysex' type
        const fullMessage = [0xF0, ...sysexMessageArray, 0xF7];
        output.send('sysex', fullMessage);
        const hexString = fullMessage.map(b => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
        console.log(`[OK] Device: 0x${deviceId.toString(16).toUpperCase()} | Value: ${dataValue} | Checksum: 0x${checksum.toString(16).toUpperCase()} | Sent: ${hexString}`);
    } catch (e) {
        console.error("Error sending MIDI message:", e);
    }
}

/**
 * Lists available MIDI ports to help identify the correct one.
 */
function listMidiPorts() {
    console.log("Available MIDI Outputs:");
    const outputs = easymidi.getOutputs();
    outputs.forEach((port, index) => {
        console.log(`  [${index}] ${port}`);
    });
}

/**
 * Initializes MIDI connection.
 */
function initMidi() {
    // List all ports first for debugging
    console.log("Searching for Fantom connection...");
    listMidiPorts();

    // Find the Fantom's MIDI port (more flexible matching)
    const outputs = easymidi.getOutputs();
    let fantomPort = null;

    for (const port of outputs) {
        if (port.toLowerCase().includes("fantom") ||
            port.toLowerCase().includes("f6") ||
            port.toLowerCase().includes("f7") ||
            port.toLowerCase().includes("f8")) {
            fantomPort = port;
            break;
        }
    }

    if (fantomPort) {
        output = new easymidi.Output(fantomPort);
        console.log(`\n✓ Successfully connected to: ${fantomPort}`);
        console.log("\nCurrent settings:");
        console.log("- Parameter: Filter Cutoff (Zone 1, Partial 1)");
        console.log("- Device ID: 0x" + currentDeviceId.toString(16).toUpperCase() + " (Panel ID " + (currentDeviceId - 0x10 + 16) + ")");
        startCommandLine();
    } else {
        console.error(`\n❌ ERROR: No Fantom port found.`);
        console.error("Please ensure the Fantom is connected via USB and the USB-MIDI driver is installed.");
        console.error("Try checking the correct port name in your system's MIDI setup.");
        process.exit(1);
    }
}

/**
 * Creates a command-line interface for testing the parameters.
 */
function startCommandLine() {
    console.log("\n--- Fantom SysEx Control ---");
    console.log("Commands:");
    console.log("  [0-127]     : Send value to current parameter");
    console.log("  'lfo'       : Switch to LFO depth control");
    console.log("  'filter'    : Switch to filter cutoff control");
    console.log("  'res'       : Switch to filter resonance control");
    console.log("  'device X'  : Change device ID (X=16-23)");
    console.log("  'list'      : List available MIDI ports");
    console.log("  'exit'      : Quit program");
    
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.on('line', (input) => {
        const command = input.trim();
        
        if (command === 'exit') {
            console.log('Closing MIDI port and exiting.');
            if (output) {
                output.close();
            }
            rl.close();
            return;
        }
        
        if (command === 'list') {
            listMidiPorts();
            return;
        }
        
        // Change device ID command
        const deviceMatch = command.match(/^device\s+(\d+)$/i);
        if (deviceMatch) {
            const id = parseInt(deviceMatch[1]);
            if (id >= 16 && id <= 23) {
                currentDeviceId = FANTOM_DEVICE_ID[`ID${id}`];
                console.log(`Device ID changed to Panel ID ${id} (0x${currentDeviceId.toString(16).toUpperCase()})`);
            } else {
                console.log('Invalid device ID. Use 16-23.');
            }
            return;
        }
        
        // Parameter selection commands
        if (command === 'filter') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_FILTER_CUTOFF;
            console.log('Switched to Filter Cutoff control');
            return;
        }
        
        if (command === 'res') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_FILTER_RES;
            console.log('Switched to Filter Resonance control');
            return;
        }
        
        if (command === 'lfo') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_LFO1_DEPTH;
            console.log('Switched to LFO1 Depth control');
            return;
        }
        
        // Parse number
        const value = parseInt(command, 10);
        
        if (isNaN(value) || value < 0 || value > 127) {
            console.log('Invalid input. Enter 0-127, "list", "filter", "res", "lfo", "device X", or "exit".');
        } else {
            sendSysEx(currentDeviceId, currentAddress, value);
        }
    });

    rl.on('close', () => {
        process.exit(0);
    });
}

// Start the application
initMidi();