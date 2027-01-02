// Where the pages about the protocol went. Other sites link to them and to their
// anchors, so don't remove anything from here.

/** The documentation of Revvia has everything about the protocol now. */
export const docs = 'https://revvia.github.io/docs/en/';

export interface MovedPage {
    title: string;
    to: string; // For the page itself, and for anchors that aren't in the list.
    anchors: Record<string, string>; // Old anchor to new address.
}

const commands = '/protocol/commands/';
const settings = '/protocol/settings/';
const faults = '/protocol/faults/';
const firmware = '/protocol/firmware/';
const messages = '/protocol/can-messages/';
const controller = '/protocol/controller/';
const battery = '/protocol/battery/';
const display = '/protocol/display/';
const recording = '/protocol/recording/';
const sources = '/protocol/sources/';

/** Anchors that kept their name on a new page. */
function same(page: string, anchors: string): Record<string, string> {
    return Object.fromEntries(
        anchors.split(' ').map(anchor => [anchor, `${page}#${anchor}`]),
    );
}

// These moved on January 1, 2027.
const protocolPages: Record<string, MovedPage> = {
    'protocol/commands/': {
        title: 'Commands',
        to: `${docs}protocol/commands/`,
        anchors: {
            overview: `${docs}protocol/commands/#all-commands`,
            format: `${docs}protocol/`,
            'serial-format': `${docs}protocol/serial/#message`,
            'can-format': `${docs}protocol/can/#first-byte`,
            ids: `${docs}protocol/can/#channels`,
            show: `${docs}protocol/live-data/`,
            'show-request': `${docs}protocol/live-data/#request`,
            'show-response': `${docs}protocol/live-data/#answer`,
            'show-examples': `${docs}protocol/live-data/#examples`,
            others: `${docs}protocol/commands/#other-commands`,
            ...same(`${docs}protocol/can/`, 'type-01 one-at-a-time receiving'),
            ...same(
                `${docs}protocol/live-data/`,
                'remote-control save-calibration gear-flags start-temperature axis-values',
            ),
            ...same(
                `${docs}protocol/commands/`,
                'reset clerr restt init rsfse',
            ),
        },
    },
    'protocol/settings/': {
        title: 'Settings',
        to: `${docs}settings/`,
        anchors: {
            read: `${docs}protocol/read-and-write/#reading`,
            write: `${docs}protocol/read-and-write/#writing`,
            'write-can': `${docs}protocol/read-and-write/#writing-with-your-own-can-adapter`,
            table: `${docs}settings/#all-settings`,
            ports: `${docs}settings/ports/#bytes-of-a-port`,
            'port-functions': `${docs}settings/ports/#all-functions`,
            'can-id': `${docs}settings/ports/#function-121`,
            leftovers: `${docs}files/settings/#random-numbers`,
            calibration: `${docs}settings/calibration/`,
            dangers: `${docs}settings/#dangerous-settings`,
            limits: `${docs}settings/locked/#hidden-limits`,
            ...same(
                `${docs}protocol/read-and-write/`,
                'danger-first-byte danger-riding pn danger-lost-frame danger-swap write-changes block crc differences',
            ),
            ...same(
                `${docs}settings/`,
                'flags can-setting throttle-volts danger-self-learning danger-encoder byte-0 byte-1 byte-2 byte-4 byte-6 byte-7 byte-9 byte-11 byte-13 byte-15 byte-17 byte-19 byte-20 byte-21 byte-22 byte-24 byte-26 byte-28 byte-29 byte-30 byte-31 byte-32 byte-33 byte-34 byte-36 byte-37 byte-38 byte-39 byte-41 byte-43 byte-45 byte-46 byte-47 byte-48 byte-49 byte-50 byte-51 byte-52 byte-54 byte-56 byte-58 byte-59 byte-60 byte-61 byte-63 byte-65 byte-67 byte-68 byte-70 byte-72 byte-74 byte-76 byte-78 byte-80 byte-82 byte-84 byte-85 byte-87 byte-89 byte-91 byte-93 byte-95 byte-97 byte-99 byte-101 byte-102 byte-103 byte-104 byte-105 byte-106 byte-107 byte-108 byte-110 byte-112',
            ),
            ...same(`${docs}settings/calibration/`, 'weak-flux'),
            ...same(`${docs}files/settings/`, 'rotation'),
        },
    },
    'protocol/faults/': {
        title: 'Faults',
        to: `${docs}faults/`,
        anchors: {
            faults: `${docs}faults/#all-faults`,
            'hall-fault-light': `${docs}faults/#throttle`,
            'hall-fault': `${docs}faults/#motor-hall`,
            'disputed-faults': `${docs}faults/#disputed-names`,
            ...same(`${docs}faults/`, 'main-relay'),
        },
    },
    'protocol/firmware/': {
        title: 'Firmware',
        to: `${docs}firmware/update/`,
        anchors: {
            serial: `${docs}firmware/update/#program-to-adapter`,
            can: `${docs}firmware/update/#adapter-to-controller`,
            'boot-program': `${docs}firmware/update/#in-the-controller`,
            'own-connector': `${docs}firmware/update/#controllers-with-a-serial-connector`,
        },
    },
    'protocol/can-messages/': {
        title: 'CAN Messages',
        to: `${docs}can-messages/`,
        anchors: {
            ids: `${docs}can-messages/#all-ids`,
            metacycle: `${docs}can-messages/#on-a-metacycle`,
            'accepted-controller': `${docs}can-messages/#accepted`,
            ...same(
                `${docs}can-messages/`,
                '10262001 accepted accepted-others',
            ),
        },
    },
    'protocol/controller/': {
        title: 'CAN Messages: Controller',
        to: `${docs}can-messages/controller/`,
        anchors: {
            'family-1026': `${docs}can-messages/controller/`,
            '100955A0': `${docs}can-messages/controller/#100955a0`,
            '100855A0': `${docs}can-messages/controller/#100855a0`,
            fox: `${docs}can-messages/other-vehicles/#fox-controller`,
            ...same(
                `${docs}can-messages/controller/`,
                '10261022 10261023 gear',
            ),
            ...same(`${docs}can-messages/other-vehicles/`, 'fox-controller'),
        },
    },
    'protocol/battery/': {
        title: 'CAN Messages: Battery and Charger',
        to: `${docs}can-messages/battery/`,
        anchors: {
            'turning-on': `${docs}can-messages/battery/#turning-it-on`,
            metacycle: `${docs}can-messages/battery/#10261051`,
            greenway: `${docs}can-messages/battery/#asking-for-current`,
            ...same(`${docs}can-messages/battery/`, 'charger after-charging'),
            ...same(`${docs}can-messages/other-vehicles/`, 'fox-battery'),
        },
    },
    'protocol/display/': {
        title: 'CAN Messages: Display',
        to: `${docs}can-messages/display/`,
        anchors: {},
    },
    'protocol/recording/': {
        title: 'Recording the CAN Bus',
        to: `${docs}guides/recording/`,
        anchors: {
            bus: `${docs}protocol/can/#speed`,
            adapters: `${docs}adapters/can/#comparison`,
            'danger-normal-mode': `${docs}adapters/can/#silent-mode`,
            prepare: `${docs}guides/recording/#connect-it`,
            need: `${docs}guides/recording/#what-you-need`,
            steps: `${docs}guides/recording/#what-to-record`,
            share: `${docs}guides/recording/#sharing`,
            tips: `${docs}guides/recording/#recording-votols-program`,
            ...same(`${docs}adapters/can/`, 'termination esp32'),
            ...same(`${docs}guides/connecting/`, 'wiring ground'),
            ...same(
                `${docs}guides/recording/`,
                'step-1 step-2 step-3 step-4 step-5 step-6 step-7 step-8',
            ),
        },
    },
    'protocol/sources/': {
        title: 'Open Questions and Sources',
        to: `${docs}sources/`,
        anchors: {
            questions: `${docs}open-questions/#battery-and-charger`,
            sources: `${docs}sources/#everybodys-sources`,
            forums: `${docs}sources/#forum-can`,
            'src-es': `${docs}sources/#forum-main`,
            'src-nak': `${docs}sources/#votol-monitor`,
            'src-meta': `${docs}sources/#metahack`,
            'src-ban': `${docs}sources/#bananu7`,
            'src-lib': `${docs}sources/#librescoot`,
            'src-sco': `${docs}sources/#scootie`,
            'src-zex': `${docs}sources/#fox-esp32`,
            'src-fox1': `${docs}sources/#fox-jam`,
            'src-tal': `${docs}sources/#talaria`,
            'src-far': `${docs}sources/#em100-files`,
            'src-ever': `${docs}sources/#manuals`,
            'src-hack': `${docs}sources/#votol-configurator`,
            'src-aio': `${docs}sources/#votol-aio`,
            'src-studio': `${docs}sources/#votol-studio`,
            'src-lau': `${docs}sources/#elead-dash`,
            'src-bak': `${docs}sources/#bako`,
            'src-his': `${docs}sources/#f103-bms`,
            'src-canable': `${docs}sources/#canable2`,
            'src-votol': `${docs}sources/#votol-software`,
            ...same(`${docs}open-questions/`, 'contradictions'),
        },
    },
};

// These moved to /protocol/ before that. Their addresses are still the ones from
// that time.
const olderPages: Record<string, MovedPage> = {
    'serial-protocol/': {
        title: 'Serial Protocol',
        to: '/protocol/',
        anchors: {
            contents: '/protocol/#contents',
            format: `${commands}#format`,
            envelope: `${commands}#serial-format`,
            'ldget-request': `${settings}#read`,
            'ldget-response': `${settings}#read`,
            'p-request': `${settings}#write`,
            'p-response': `${settings}#pn`,
            'init-response': `${commands}#init`,
            'reset-request': `${commands}#reset`,
            'clerr-request': `${commands}#clerr`,
            'restt-request': `${commands}#restt`,
            'restt-responses': `${commands}#restt`,
            ...same(
                commands,
                'show-request show-response axis-values start-temperature gear-flags rsfse',
            ),
            'other-commands': `${commands}#others`,
            ...same(
                faults,
                'faults hall-fault hall-fault-light disputed-faults',
            ),
            firmware,
            settings,
            'config-settings-1': `${settings}#byte-0`,
            'config-settings-2': `${settings}#byte-17`,
            'config-settings-3': `${settings}#byte-34`,
            'config-settings-4': `${settings}#byte-51`,
            'config-settings-5': `${settings}#byte-68`,
            'config-settings-6': `${settings}#byte-85`,
            'config-settings-7': `${settings}#byte-102`,
            'port-settings': `${settings}#ports`,
            'read-write': `${settings}#differences`,
            ...same(settings, 'rotation weak-flux can-id'),
            hazards: '/protocol/#safety',
        },
    },
    'can-bus/': {
        title: 'CAN Bus',
        to: '/protocol/',
        anchors: {
            ...same('/protocol/', 'contents safety evidence numbers'),
            bus: `${recording}#bus`,
            wiring: `${recording}#wiring`,
            ids: `${commands}#ids`,
            'two-protocols': '/protocol/#serial-and-can',
            devices: `${messages}#ids`,
            battery,
            charger: `${battery}#charger`,
            display,
            hazards: '/protocol/#safety',
            'hazard-1': `${commands}#show-request`,
            'hazard-2': `${commands}#show-request`,
            'hazard-3': `${commands}#remote-control`,
            'hazard-4': `${commands}#save-calibration`,
            'hazard-5': `${settings}#danger-first-byte`,
            'hazard-6': `${settings}#danger-lost-frame`,
            'hazard-7': `${settings}#danger-swap`,
            'hazard-8': `${settings}#write`,
            'hazard-9': `${commands}#one-at-a-time`,
            'hazard-10': '/protocol/#safety',
            'hazard-11': `${recording}#danger-normal-mode`,
            'hazard-12': `${settings}#can-id`,
            'hazard-13': `${settings}#danger-riding`,
            'hazard-14': `${recording}#ground`,
            tips: `${commands}#receiving`,
        },
    },
    'can-bus/listening/': {
        title: 'Listening to the CAN Bus',
        to: recording,
        anchors: {
            contents: recording,
            ...same(
                recording,
                'need adapters esp32 prepare steps step-1 step-2 step-3 step-4 step-5 step-6 step-7 step-8 share tips',
            ),
        },
    },
    'can-bus/commands/': {
        title: 'CAN Bus Commands',
        to: commands,
        anchors: {
            contents: commands,
            overview: `${commands}#overview`,
            rules: `${commands}#can-format`,
            'first-byte': `${commands}#can-format`,
            checksums: `${commands}#format`,
            ...same(commands, 'show show-request receiving others'),
            'show-answer': `${commands}#show-response`,
            ...same(
                settings,
                'read block calibration weak-flux crc write write-changes',
            ),
            'other-bytes': `${settings}#differences`,
            positions: `${settings}#table`,
        },
    },
    'can-bus/broadcasts/': {
        title: 'CAN Bus Broadcasts',
        to: messages,
        anchors: {
            contents: messages,
            ...same(messages, 'ids metacycle'),
            'battery-metacycle': `${battery}#metacycle`,
            ...same(
                controller,
                'family-1026 100955A0 10261022 10261023 100855A0 fox fox-controller gear',
            ),
            display,
            others: `${messages}#10262001`,
            'fox-battery': `${battery}#fox-battery`,
            'fox-charger': `${battery}#charger`,
        },
    },
    'can-bus/sources/': {
        title: 'CAN Bus: Open Questions and Sources',
        to: sources,
        anchors: {
            contents: sources,
            ...same(
                sources,
                'questions contradictions sources forums src-votol src-nak src-meta src-ban src-lib src-sco src-zex src-fox1 src-tal src-far src-ever src-hack src-aio src-lau src-studio src-bak src-his src-canable src-es',
            ),
        },
    },
};

/** Follows an address of this site that moved once more, so nobody waits twice. */
function newest(address: string): string {
    const [path, anchor] = address.split('#');
    const page = protocolPages[path.slice(1)];

    if (!page) {
        return address;
    }

    const target = anchor ? page.anchors[anchor] : page.to;

    if (!target) {
        throw new Error(`${path} has no anchor "${anchor}"`);
    }

    return target;
}

export const moved: Record<string, MovedPage> = {
    ...protocolPages,
    ...Object.fromEntries(
        Object.entries(olderPages).map(([path, { title, to, anchors }]) => [
            path,
            {
                title,
                to: newest(to),
                anchors: Object.fromEntries(
                    Object.entries(anchors).map(([old, address]) => [
                        old,
                        newest(address),
                    ]),
                ),
            },
        ]),
    ),
};
