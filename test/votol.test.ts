import { describe, expect, test } from 'bun:test';
import {
    answerToSerial,
    crc16,
    metacycleSettings,
    parseHex,
    settings,
    showRequest,
    showToCan,
    swapWords,
    swappedWords,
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

    test('swapping changes only the 16-bit values, and twice changes nothing', () => {
        const numbers = Array.from({ length: 119 }, (_, i) => i);
        const swapped = swapWords(numbers);
        expect(numbers.filter(i => swapped[i] !== i)).toEqual(
            swappedWords.flatMap(first => [first, first + 1]),
        );
        expect(swapWords(swapped)).toEqual(numbers);
    });
});
