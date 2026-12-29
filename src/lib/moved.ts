// Where the pages of the old serial and CAN bus sections went. Other sites link to
// them and to their anchors, so don't remove anything from here.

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

export const moved = {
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
            ...same(faults, 'faults hall-fault hall-fault-light disputed-faults'),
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
} satisfies Record<string, MovedPage>;
