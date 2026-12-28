// The rules of the Votol messages, used to calculate the examples on the CAN
// pages, so that none of them is typed by hand.

/** XOR of all bytes, the check byte of the serial messages. */
export function xor(bytes: number[]): number {
    return bytes.reduce((sum, byte) => sum ^ byte, 0);
}

/** CRC-16/XMODEM: polynomial 0x1021, start 0, nothing reflected or inverted. */
export function crc16(bytes: number[]): number {
    let crc = 0;

    for (const byte of bytes) {
        crc ^= byte << 8;

        for (let bit = 0; bit < 8; bit += 1) {
            crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
        }
    }

    return crc;
}

export function parseHex(text: string): number[] {
    return text
        .trim()
        .split(/\s+/)
        .map(byte => parseInt(byte, 16));
}

export function toHex(bytes: number[]): string {
    return bytes.map(byte => byte.toString(16).padStart(2, '0')).join(' ');
}

export interface Calibration {
    weakFlux: number;
    voltage: number;
    current: number;
}

/** A request for the normal live data, as a 24-byte serial message. */
export function showRequest({
    weakFlux,
    voltage,
    current,
}: Calibration): number[] {
    const message = [
        ...parseHex('c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00'),
        weakFlux,
        0xaa,
        voltage >> 8,
        voltage & 0xff,
        current >> 8,
        current & 0xff,
    ];

    return [...message, xor(message), 0x0d];
}

/** The 16 bytes that a SHOW request becomes on the CAN bus. */
export function showToCan(serial: number[]): number[] {
    return [...parseHex('09 55 aa aa'), ...serial.slice(11, 23)];
}

/** The serial message that an adapter makes from the 24 bytes of an answer. */
export function answerToSerial(can: number[]): number[] {
    const message = [...parseHex('c0 14 0d 59 42'), ...can.slice(7, 24)];

    return [...message, xor(message), 0x0d];
}

/** Settings bytes, 0 to 118. `isWord`: 16 bits, the other way around on CAN. */
export interface Setting {
    first: number;
    last: number;
    name: string;
    isWord?: boolean;
}

function words(first: number, names: string[]): Setting[] {
    return names.map((name, index) => ({
        first: first + 2 * index,
        last: first + 2 * index + 1,
        name,
        isWord: true,
    }));
}

function bytes(first: number, names: string[]): Setting[] {
    return names.map((name, index) => ({
        first: first + index,
        last: first + index,
        name,
    }));
}

export const settings: Setting[] = [
    ...bytes(0, ['Model', 'Brand and nominal voltage']),
    ...words(2, ['Overvoltage', 'Soft undervoltage']),
    ...bytes(6, ['Undervoltage variation']),
    ...words(7, [
        'Busbar current limit (regenerative current)',
        'Phase current',
        'Undervoltage',
        'Voltage calibration',
        'Current calibration',
        'Current limit of sport mode',
    ]),
    ...bytes(19, ['Low gear RPM', 'Mid gear RPM', 'High gear RPM']),
    ...words(22, [
        'Flux weakening',
        'KP of the motor',
        'Phase current limit when starting',
    ]),
    ...bytes(28, [
        'Flags: speed limiter, default gear and others',
        'Speed limit',
        'Soft start grade',
        'Sport mode timer',
        'Sport mode recovery timer',
        'Flux weakening compensation',
    ]),
    ...words(34, ['Hall shift angle']),
    ...bytes(36, [
        'Motor temperature, first reduction',
        'Motor temperature, second reduction',
        'Motor temperature, stop',
    ]),
    ...words(39, [
        'TC1, controller temperature',
        'TC2, damping',
        'Speed output correction',
    ]),
    ...bytes(45, [
        'Reverse RPM',
        'Flags: hill hold, wires, direction and others',
        'Pole pairs',
        'EBS',
        'Software version',
        'Hardware version',
        'Flags: booster, cruise control and others',
    ]),
    ...words(52, [
        'Moving vehicle booster, speed',
        'Moving vehicle booster, torque',
        'Hill descent control, RPM',
    ]),
    ...bytes(58, [
        'Low gear current',
        'Mid gear current',
        'Overrating speed (KD)',
    ]),
    ...words(61, [
        'Flux weakening (KI)',
        'Upper limit of the phase current',
        'Phase current protection time',
    ]),
    ...bytes(67, ['Unknown when read. Weak flux calibration when written']),
    ...words(68, [
        'Port PD0',
        'Port JTCK',
        'Port SWD',
        'Port PA11',
        'Port PB3',
        'Port PD1',
        'Port PA12',
        'Port PC15',
    ]),
    ...bytes(84, ['Weak flux calibration when read']),
    ...words(85, [
        'Port PA0',
        'Port PB9',
        'Port PB4',
        'Port PA15',
        'Port PB2',
        'Port PC14',
        'Port PB5',
        'Port PD15',
    ]),
    ...bytes(101, [
        'CAN channel and speed',
        'Throttle, begin voltage',
        'Throttle, end voltage',
        'Throttle, low protection',
        'Throttle, high protection',
        'Rate of decline',
        'Rate of acceleration',
    ]),
    ...words(108, ['Starting torque', 'Torque smoothing']),
    {
        first: 112,
        last: 118,
        name: 'Leftovers on serial. In the recorded CAN block, 112 to 115 are the calibration',
    },
];

/** First settings byte of every value that has its two bytes swapped on CAN. */
export const swappedWords = settings
    .filter(setting => setting.isWord)
    .map(setting => setting.first);

/** Changes 119 settings bytes between the serial and the CAN byte order. */
export function swapWords(page: number[]): number[] {
    const result = [...page];

    for (const first of swappedWords) {
        [result[first], result[first + 1]] = [result[first + 1], result[first]];
    }

    return result;
}

// Read from a Metacycle through the USB cable on 2026-12-26.
export const metacycleSettings = parseHex(`
    14 02 03 5c 02 3a 0a 00 78 26 e8 02 26 05 d2 00 51
    00 fa 50 64 64 0b b8 2e e0 17 70 04 25 08 78 1e 0a
    00 78 8c af b4 00 69 24 54 24 d4 0a 70 10 23 e8 71
    04 0c cc 03 e8 04 b0 51 5a 14 01 2c 13 88 00 28 03
    c0 00 c0 00 c8 80 c0 0b c0 25 c3 11 c0 00 58 00 0a
    c0 00 c0 0f c0 8a c2 09 c1 10 c2 07 c0 00 cb 92 20
    3a c7 0f df 52 ff 00 00 00 00 00 00 00 00 00 00 00
`);
