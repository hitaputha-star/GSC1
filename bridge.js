// Bundled by esbuild into www/native-bridge.js (see "npm run bundle").
// Exposes the native BLE client and the USB serial plugin to the dashboard page.
import { registerPlugin } from '@capacitor/core';
import { BleClient } from '@capacitor-community/bluetooth-le';

window.BleClient = BleClient;
window.UsbSerial = registerPlugin('UsbSerial');
