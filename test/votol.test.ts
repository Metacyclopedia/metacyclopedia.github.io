import { describe, expect, test } from 'bun:test';
import {
    answerToCan,
    answerToSerial,
    crc16,
    faultBytes,
    faults,
    metacycleSettings,
    parseHex,
    settings,
    settingsToCan,
    showRequest,
    showToCan,
    swapWords,
    swappedWords,
    throttleByte,
    throttleVolts,
    toHex,
    xor,
} from '../src/lib/votol';

describe('checksums', () => {
    test('XOR matches a captured LDGET request', () => {
        const message = parseHex(
            'c9 14 02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00 81 0d',
        );
        expect(xor(message.slice(0, 22))).toBe(message[22]);
    });

    test('CRC matches the published check value of CRC-16/XMODEM', () => {
        expect(crc16([...'123456789'].map(c => c.charCodeAt(0)))).toBe(0x31c3);
    });
});

describe('live data', () => {
    test('the request of a Metacycle is the captured one', () => {
        const serial = showRequest({
            weakFlux: 10,
            voltage: 1490,
            current: 81,
        });
        expect(toHex(serial)).toBe(
            'c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51 50 0d',
        );
    });

    test('the request on CAN is the one recorded with an EM260', () => {
        const serial = showRequest({
            weakFlux: 24,
            voltage: 1500,
            current: 26,
        });
        expect(toHex(showToCan(serial))).toBe(
            '09 55 aa aa 00 aa 00 00 00 18 aa 05 dc 00 1a 07',
        );
    });

    test('an answer becomes the message that the cable gave', () => {
        const can = parseHex(
            '09 55 aa aa 00 00 00 03 03 00 00 00 00 00 00 00 00 00 32 32 00 00 49 00',
        );
        expect(toHex(answerToSerial(can))).toBe(
            'c0 14 0d 59 42 03 03 00 00 00 00 00 00 00 00 00 32 32 00 00 49 00 8b 0d',
        );
        expect(answerToCan(answerToSerial(can))).toEqual(can);
    });
});

describe('settings', () => {
    test('the list has every byte exactly once', () => {
        const all = settings.flatMap(({ first, last }) =>
            Array.from({ length: last - first + 1 }, (_, i) => first + i),
        );
        expect(all).toEqual(Array.from({ length: 119 }, (_, i) => i));
        expect(metacycleSettings).toHaveLength(119);
    });

    // Written by hand, so that a mistake in the list of settings is found.
    test('exactly these values have two bytes, swapped on CAN', () => {
        expect(swappedWords).toEqual([
            2, 4, 7, 9, 11, 13, 15, 17, 22, 24, 26, 34, 39, 41, 43, 52, 54, 56,
            61, 63, 65, 68, 70, 72, 74, 76, 78, 80, 82, 85, 87, 89, 91, 93, 95,
            97, 99, 108, 110,
        ]);
    });

    test('swapping changes only those, and twice changes nothing', () => {
        const numbers = Array.from({ length: 119 }, (_, i) => i);
        const swapped = swapWords(numbers);
        expect(swapped.slice(0, 10)).toEqual([0, 1, 3, 2, 5, 4, 6, 8, 7, 10]);
        expect(numbers.filter(i => swapped[i] !== i)).toEqual(
            swappedWords.flatMap(first => [first, first + 1]),
        );
        expect(swapWords(swapped)).toEqual(numbers);
    });

    test.each([
        [13, 'Voltage calibration'],
        [15, 'Current calibration'],
        [34, 'Hall shift angle'],
        [46, 'direction'],
        [67, 'Weak flux calibration when written'],
        [84, 'Weak flux calibration when read'],
        [101, 'CAN channel and speed'],
        [108, 'Starting torque'],
    ])('byte %i is %s', (first, name) => {
        expect(settings.find(s => s.first === first)?.name).toContain(name);
    });

    test('the ports are in the order of the messages', () => {
        const ports = settings.filter(({ name }) => name.startsWith('Port '));
        expect(ports.map(({ name }) => name.slice(5)).join(' ')).toBe(
            'PD0 JTCK SWD PA11 PB3 PD1 PA12 PC15 PA0 PB9 PB4 PA15 PB2 PC14 PB5 PD15',
        );
    });

    // The bytes that were recorded on the bus of a Metacycle.
    test('on CAN, some bytes are at other places or empty', () => {
        const can = settingsToCan(metacycleSettings);
        expect(can).toHaveLength(119);
        expect(can[0]).toBe(0);
        expect(toHex(can.slice(2, 4))).toBe('5c 03');
        expect(toHex(can.slice(13, 17))).toBe('00 00 00 00');
        expect(toHex(can.slice(49, 51))).toBe('00 00');
        expect([can[67], can[84], can[101]]).toEqual([10, 0, 0]);
        expect(toHex(can.slice(112))).toBe('51 00 d2 05 00 00 00');
    });

    test('the settings of a Metacycle are the captured ones', () => {
        expect(crc16(swapWords(metacycleSettings))).toBe(0xe483);
    });
});

describe('throttle voltages', () => {
    test.each([
        [15, 0.34],
        [58, 1.27],
        [199, 4.31],
        [223, 4.82],
    ])('%i is shown as %d V, as on the screenshot', (byte, volts) => {
        expect(throttleVolts(byte)).toBe(volts);
        expect(throttleByte(volts)).toBe(byte);
    });

    test('a shown voltage is always saved as the same byte', () => {
        const bytes = Array.from({ length: 256 }, (_, i) => i);
        expect(bytes.map(byte => throttleByte(throttleVolts(byte)))).toEqual(bytes);
    });

    test('1.26 V is saved like 1.27 V', () => {
        expect(throttleByte(1.26)).toBe(58);
    });
});

describe('faults', () => {
    test('every fault is another single bit', () => {
        const bits = faults.map(({ mask }) => Math.log2(mask));
        expect(bits).toEqual([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19,
            20, 21, 22, 23, 24, 27, 31,
        ]);
    });

    test.each([
        [0x4, 'Undervoltage'],
        [0x10, 'Overvoltage'],
        [0x80, 'Throttle error'],
        [0x1000, 'Controller too hot'],
        [0x8000000, 'Motor too hot'],
    ])('bit %i is %s', (mask, name) => {
        expect(faults.find(fault => fault.mask === mask)?.name).toBe(name);
    });

    test('a mask is shown like in the message', () => {
        expect(faults.map(faultBytes)).toContain('00 00 02 00');
        expect(faultBytes(faults[faults.length - 1])).toBe('80 00 00 00');
    });
});
