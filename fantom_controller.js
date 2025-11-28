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

    // Pitch Envelope Parameters
    ZONE1_PART1_PITCH_ENV_DEPTH: [0x02, 0x10, 0x28, 0x01],
    ZONE1_PART1_PITCH_ENV_TIME1: [0x02, 0x10, 0x28, 0x0B],
    ZONE1_PART1_PITCH_ENV_TIME2: [0x02, 0x10, 0x28, 0x0F],
    ZONE1_PART1_PITCH_ENV_TIME3: [0x02, 0x10, 0x28, 0x13],
    ZONE1_PART1_PITCH_ENV_TIME4: [0x02, 0x10, 0x28, 0x17],

    // TVF (Filter) Envelope Parameters
    ZONE1_PART1_TVF_ENV_DEPTH: [0x02, 0x10, 0x2C, 0x00],
    ZONE1_PART1_TVF_ENV_TIME1: [0x02, 0x10, 0x2C, 0x0B],
    ZONE1_PART1_TVF_ENV_TIME2: [0x02, 0x10, 0x2C, 0x0F],
    ZONE1_PART1_TVF_ENV_TIME3: [0x02, 0x10, 0x2C, 0x13],
    ZONE1_PART1_TVF_ENV_TIME4: [0x02, 0x10, 0x2C, 0x17],

    // TVA (Amp) Envelope Parameters
    ZONE1_PART1_TVA_ENV_TIME1: [0x02, 0x10, 0x30, 0x07],
    ZONE1_PART1_TVA_ENV_TIME2: [0x02, 0x10, 0x30, 0x0B],
    ZONE1_PART1_TVA_ENV_TIME3: [0x02, 0x10, 0x30, 0x0F],
    ZONE1_PART1_TVA_ENV_TIME4: [0x02, 0x10, 0x30, 0x13],

    // Partial Level and Pan
    ZONE1_PART1_LEVEL: [0x02, 0x10, 0x30, 0x00],
    ZONE1_PART1_PAN: [0x02, 0x10, 0x30, 0x07],

    // Coarse and Fine Tune
    ZONE1_PART1_COARSE_TUNE: [0x02, 0x10, 0x30, 0x01],
    ZONE1_PART1_FINE_TUNE: [0x02, 0x10, 0x30, 0x02],

    // Random Pitch and Pan
    ZONE1_PART1_RANDOM_PITCH: [0x02, 0x10, 0x30, 0x06],
    ZONE1_PART1_RANDOM_PAN: [0x02, 0x10, 0x30, 0x0A],

    // Alternate Pan Depth
    ZONE1_PART1_ALT_PAN_DEPTH: [0x02, 0x10, 0x30, 0x0B],

    // Delay Time
    ZONE1_PART1_DELAY_TIME: [0x02, 0x10, 0x30, 0x13],

    // Chorus and Reverb Send
    ZONE1_PART1_CHORUS_SEND: [0x02, 0x10, 0x30, 0x14],
    ZONE1_PART1_REVERB_SEND: [0x02, 0x10, 0x30, 0x15],

    // TVF Parameters
    ZONE1_PART1_TVF_CUTOFF: [0x02, 0x10, 0x30, 0x35],
    ZONE1_PART1_TVF_RESONANCE: [0x02, 0x10, 0x30, 0x40],

    // Vibrato Parameters
    ZONE1_PART1_VIB_RATE: [0x02, 0x10, 0x30, 0x51],
    ZONE1_PART1_VIB_DEPTH: [0x02, 0x10, 0x30, 0x53],

    // Pitch Keyfollow
    ZONE1_PART1_PITCH_KEYFOLLOW: [0x02, 0x10, 0x30, 0x2F],

    // TVF Keyfollow
    ZONE1_PART1_TVF_KEYFOLLOW: [0x02, 0x10, 0x30, 0x39],

    // TVF Velocity Sensitivity
    ZONE1_PART1_TVF_VEL_SENS: [0x02, 0x10, 0x30, 0x3C],

    // TVA Level Velocity Sensitivity
    ZONE1_PART1_TVA_VEL_SENS: [0x02, 0x10, 0x30, 0x49],

    // Wave Group and Number (for changing waveforms)
    ZONE1_PART1_WAVE_GRP_ID: [0x02, 0x10, 0x30, 0x1F],
    ZONE1_PART1_WAVE_NUM_L: [0x02, 0x10, 0x30, 0x23],
    ZONE1_PART1_WAVE_NUM_R: [0x02, 0x10, 0x30, 0x27],

    // Other partial parameters
    ZONE1_PART2_FILTER_CUTOFF: [0x02, 0x11, 0x20, 0x01],
    ZONE1_PART2_FILTER_RES: [0x02, 0x11, 0x20, 0x02],
    ZONE1_PART2_LFO1_DEPTH: [0x02, 0x11, 0x24, 0x01],
    ZONE1_PART2_LFO2_DEPTH: [0x02, 0x11, 0x24, 0x05],

    // Zone-level parameters
    ZONE1_LEVEL: [0x02, 0x10, 0x07, 0x07],
    ZONE1_PAN: [0x02, 0x10, 0x07, 0x08],
    ZONE1_COARSE_TUNE: [0x02, 0x10, 0x07, 0x09],
    ZONE1_FINE_TUNE: [0x02, 0x10, 0x07, 0x0A],
    ZONE1_CUTOFF_OFFSET: [0x02, 0x10, 0x07, 0x11],
    ZONE1_RESONANCE_OFFSET: [0x02, 0x10, 0x07, 0x12],
    ZONE1_CHORUS_SEND: [0x02, 0x10, 0x07, 0x23],
    ZONE1_REVERB_SEND: [0x02, 0x10, 0x07, 0x24],

    // Scene-level parameters
    SCENE_LEVEL: [0x02, 0x00, 0x00, 0x10],
    SCENE_TEMPO: [0x02, 0x00, 0x00, 0x3B],

    // Master parameters in System settings
    MASTER_LEVEL: [0x00, 0x00, 0x00, 0x05],
    MASTER_TUNE: [0x00, 0x00, 0x00, 0x03],

    // MFX Parameters
    MFX_TYPE: [0x02, 0x10, 0x01, 0x00],
    MFX_SWITCH: [0x02, 0x10, 0x01, 0x01],
    MFX_CHORUS_SEND: [0x02, 0x10, 0x01, 0x02],
    MFX_REVERB_SEND: [0x02, 0x10, 0x01, 0x03],

    // Chorus parameters
    CHORUS_SWITCH: [0x02, 0x00, 0x02, 0x00],
    CHORUS_TYPE: [0x02, 0x00, 0x02, 0x01],
    CHORUS_LEVEL: [0x02, 0x00, 0x02, 0x02],

    // Reverb parameters
    REVERB_SWITCH: [0x02, 0x00, 0x03, 0x00],
    REVERB_TYPE: [0x02, 0x00, 0x03, 0x01],
    REVERB_LEVEL: [0x02, 0x00, 0x03, 0x02],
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
    console.log("  'filter'    : Switch to filter cutoff control");
    console.log("  'cutoff'    : Switch to filter cutoff control");
    console.log("  'res'       : Switch to filter resonance control");
    console.log("  'resonance' : Switch to filter resonance control");
    console.log("  'lfo'       : Switch to LFO1 depth control");
    console.log("  'lfo1depth' : Switch to LFO1 depth control");
    console.log("  'lfo2depth' : Switch to LFO2 depth control");
    console.log("  'lfo1rate'  : Switch to LFO1 rate control");
    console.log("  'lfo2rate'  : Switch to LFO2 rate control");
    console.log("  'pan'       : Switch to pan control");
    console.log("  'level'     : Switch to partial level control");
    console.log("  'volume'    : Switch to partial level control");
    console.log("  'coarse'    : Switch to coarse tune control");
    console.log("  'fine'      : Switch to fine tune control");
    console.log("  'pitchenv'  : Switch to pitch env depth control");
    console.log("  'pitchenv1' : Switch to pitch env time 1 control");
    console.log("  'pitchenv2' : Switch to pitch env time 2 control");
    console.log("  'tvfenv'    : Switch to TVF env depth control");
    console.log("  'tvaenv1'   : Switch to TVA env time 1 control");
    console.log("  'tvaenv2'   : Switch to TVA env time 2 control");
    console.log("  'tvfcutoff' : Switch to TVF cutoff control");
    console.log("  'tvfres'    : Switch to TVF resonance control");
    console.log("  'vibrate'   : Switch to vibrato rate control");
    console.log("  'vibdepth'  : Switch to vibrato depth control");
    console.log("  'chorus'    : Switch to chorus send control");
    console.log("  'reverb'    : Switch to reverb send control");
    console.log("  'zlevel'    : Switch to zone level control");
    console.log("  'zpan'      : Switch to zone pan control");
    console.log("  'zcutoff'   : Switch to zone cutoff offset control");
    console.log("  'zres'      : Switch to zone resonance offset control");
    console.log("  'scenelvl'  : Switch to scene level control");
    console.log("  'part2cutoff': Switch to Part 2 filter cutoff control");
    console.log("  'part2lfo1' : Switch to Part 2 LFO1 depth control");
    console.log("  'mfx'       : Switch to MFX chorus send control");
    console.log("  'mfxrev'    : Switch to MFX reverb send control");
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
        if (command === 'filter' || command === 'cutoff') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_FILTER_CUTOFF;
            console.log('Switched to Filter Cutoff control');
            return;
        }

        if (command === 'res' || command === 'resonance') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_FILTER_RES;
            console.log('Switched to Filter Resonance control');
            return;
        }

        if (command === 'lfo' || command === 'lfo1depth') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_LFO1_DEPTH;
            console.log('Switched to LFO1 Depth control');
            return;
        }

        if (command === 'lfo2depth') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_LFO2_DEPTH;
            console.log('Switched to LFO2 Depth control');
            return;
        }

        if (command === 'lfo1rate') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_LFO1_RATE;
            console.log('Switched to LFO1 Rate control');
            return;
        }

        if (command === 'lfo2rate') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_LFO2_RATE;
            console.log('Switched to LFO2 Rate control');
            return;
        }

        if (command === 'pan') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_PAN;
            console.log('Switched to Pan control');
            return;
        }

        if (command === 'level' || command === 'volume') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_LEVEL;
            console.log('Switched to Partial Level control');
            return;
        }

        if (command === 'coarse') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_COARSE_TUNE;
            console.log('Switched to Coarse Tune control');
            return;
        }

        if (command === 'fine') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_FINE_TUNE;
            console.log('Switched to Fine Tune control');
            return;
        }

        if (command === 'pitchenv') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_PITCH_ENV_DEPTH;
            console.log('Switched to Pitch Envelope Depth control');
            return;
        }

        if (command === 'pitchenv1') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_PITCH_ENV_TIME1;
            console.log('Switched to Pitch Envelope Time 1 control');
            return;
        }

        if (command === 'pitchenv2') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_PITCH_ENV_TIME2;
            console.log('Switched to Pitch Envelope Time 2 control');
            return;
        }

        if (command === 'tvfenv') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_TVF_ENV_DEPTH;
            console.log('Switched to TVF Envelope Depth control');
            return;
        }

        if (command === 'tvaenv1') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_TVA_ENV_TIME1;
            console.log('Switched to TVA Envelope Time 1 control');
            return;
        }

        if (command === 'tvaenv2') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_TVA_ENV_TIME2;
            console.log('Switched to TVA Envelope Time 2 control');
            return;
        }

        if (command === 'tvfcutoff') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_TVF_CUTOFF;
            console.log('Switched to TVF Cutoff control');
            return;
        }

        if (command === 'tvfres') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_TVF_RESONANCE;
            console.log('Switched to TVF Resonance control');
            return;
        }

        if (command === 'vibrate') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_VIB_RATE;
            console.log('Switched to Vibrato Rate control');
            return;
        }

        if (command === 'vibdepth') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_VIB_DEPTH;
            console.log('Switched to Vibrato Depth control');
            return;
        }

        if (command === 'chorus') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_CHORUS_SEND;
            console.log('Switched to Chorus Send control');
            return;
        }

        if (command === 'reverb') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART1_REVERB_SEND;
            console.log('Switched to Reverb Send control');
            return;
        }

        if (command === 'zlevel') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_LEVEL;
            console.log('Switched to Zone Level control');
            return;
        }

        if (command === 'zpan') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PAN;
            console.log('Switched to Zone Pan control');
            return;
        }

        if (command === 'zcutoff') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_CUTOFF_OFFSET;
            console.log('Switched to Zone Cutoff Offset control');
            return;
        }

        if (command === 'zres') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_RESONANCE_OFFSET;
            console.log('Switched to Zone Resonance Offset control');
            return;
        }

        if (command === 'scenelvl') {
            currentAddress = FANTOM_PARAMETERS.SCENE_LEVEL;
            console.log('Switched to Scene Level control');
            return;
        }

        if (command === 'part2cutoff') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART2_FILTER_CUTOFF;
            console.log('Switched to Zone 1 Part 2 Filter Cutoff control');
            return;
        }

        if (command === 'part2lfo1') {
            currentAddress = FANTOM_PARAMETERS.ZONE1_PART2_LFO1_DEPTH;
            console.log('Switched to Zone 1 Part 2 LFO1 Depth control');
            return;
        }

        if (command === 'mfx') {
            currentAddress = FANTOM_PARAMETERS.MFX_CHORUS_SEND;
            console.log('Switched to MFX Chorus Send control');
            return;
        }

        if (command === 'mfxrev') {
            currentAddress = FANTOM_PARAMETERS.MFX_REVERB_SEND;
            console.log('Switched to MFX Reverb Send control');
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