const easymidi = require('easymidi');

console.log('MIDI Input ports:');
console.log(easymidi.getInputs());

console.log('\nMIDI Output ports:');
console.log(easymidi.getOutputs());

console.log('\nSearching for Roland devices...');
const outputs = easymidi.getOutputs();
const rolandOutputs = outputs.filter(port => 
    port.toLowerCase().includes('roland') || 
    port.toLowerCase().includes('fantom') ||
    port.toLowerCase().includes('f6') ||
    port.toLowerCase().includes('f7') ||
    port.toLowerCase().includes('f8')
);

console.log('\nFound possible Roland outputs:');
console.log(rolandOutputs);

// Also search for inputs that might be Roland devices
console.log('\nSearching for Roland inputs...');
const inputs = easymidi.getInputs();
const rolandInputs = inputs.filter(port => 
    port.toLowerCase().includes('roland') || 
    port.toLowerCase().includes('fantom') ||
    port.toLowerCase().includes('f6') ||
    port.toLowerCase().includes('f7') ||
    port.toLowerCase().includes('f8')
);

console.log('\nFound possible Roland inputs:');
console.log(rolandInputs);