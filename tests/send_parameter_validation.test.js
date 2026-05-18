const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

function loadAppContext({ midiOutput = null, zone = 'zone1', partial = 'partial1', deviceId = '17' } = {}) {
  const html = fs.readFileSync('fantom_controller_app.html', 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const elements = new Map();

  function elementFor(id) {
    if (!elements.has(id)) {
      elements.set(id, {
        id,
        value: '',
        textContent: '',
        innerHTML: '',
        appendChild() {},
        style: {},
        scrollTop: 0,
        scrollHeight: 0
      });
    }
    return elements.get(id);
  }

  elementFor('zoneSelect').value = zone;
  elementFor('partialSelect').value = partial;
  elementFor('deviceId').value = deviceId;
  elementFor('filterCutoffValue').textContent = '64';
  elementFor('debugLog');

  const logs = [];
  const context = {
    require(name) {
      if (name === 'easymidi') return { getOutputs: () => [] };
      return require(name);
    },
    document: {
      addEventListener() {},
      getElementById: elementFor,
      createElement: () => ({ value: '', textContent: '' })
    },
    console: {
      log() {},
      error(message) { logs.push(String(message)); }
    },
    alert() {},
    __midiOutputToInstall: midiOutput,
    __getElement: elementFor,
    __logs: logs
  };
  vm.createContext(context);
  vm.runInContext(script, context);
  vm.runInContext('midiOutput = __midiOutputToInstall', context);
  return context;
}

function testSendParameterRejectsOutOfRangeMidiDataBytesBeforeSending() {
  const fakeOutput = { send(type, message) { this.sent = { type, message }; } };
  const context = loadAppContext({ midiOutput: fakeOutput });

  vm.runInContext("sendParameter('filterCutoff', 128)", context);

  assert.strictEqual(fakeOutput.sent, undefined);
  assert.strictEqual(context.__getElement('filterCutoffValue').textContent, '64');
  assert.match(context.__getElement('debugLog').innerHTML, /Invalid MIDI data value/);
}

function testSendParameterAcceptsValidBoundaryMidiDataBytes() {
  const fakeOutput = { sent: [], send(type, message) { this.sent.push({ type, message }); } };
  const context = loadAppContext({ midiOutput: fakeOutput });

  vm.runInContext("sendParameter('filterCutoff', 127)", context);

  assert.strictEqual(fakeOutput.sent.length, 1);
  assert.strictEqual(fakeOutput.sent[0].type, 'sysex');
  assert.strictEqual(fakeOutput.sent[0].message[fakeOutput.sent[0].message.length - 3], 127);
}

testSendParameterRejectsOutOfRangeMidiDataBytesBeforeSending();
testSendParameterAcceptsValidBoundaryMidiDataBytes();
console.log('send_parameter_validation.test.js passed');
