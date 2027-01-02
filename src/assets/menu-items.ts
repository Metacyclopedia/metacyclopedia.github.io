import { component, css, html } from 'fudgel';

component(
    'menu-items',
    {
        style: css`
            .top-image {
                max-width: 260px;
                width: 100%;
                padding: 1rem;
                box-sizing: border-box;
            }

            .site-name {
                font-size: 1.5rem;
                font-weight: bold;
                margin: 0.5rem 0;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .links {
                flex-direction: column;
                display: flex;
                gap: 0.5rem;
            }

            .item {
                flex-direction: column;
                display: flex;
                gap: 0.5rem;
            }

            .links a {
                color: #ddd;
                text-decoration: none;
            }

            .group-label {
                color: #fff;
                font-weight: bold;
            }

            .child {
                padding-left: 1rem;
            }

            .site-name a {
                color: white;
                text-decoration: none;
            }

            .bottom-wrapper {
                display: flex;
                justify-content: center;
            }

            .bottom-image {
                width: 60%;
                max-width: 140px;
                padding: 1rem;
                box-sizing: border-box;
            }
        `,
        template: html`
            <a href="/"
                ><img
                    class="top-image"
                    src="/Images/metacycle-dark-background.webp"
                    alt="Metacycle"
            /></a>

            <div class="site-name"><a href="/">Metacyclopedia</a></div>

            <div class="links">
                <div class="item" *for="item of links">
                    <a *if="!item.children" href="{{item.href}}"
                        >{{item.text}}</a
                    >
                    <a
                        *if="item.children && item.href"
                        class="group-label"
                        href="{{item.href}}"
                        >{{item.text}}</a
                    >
                    <span *if="item.children && !item.href" class="group-label"
                        >{{item.text}}</span
                    >
                    <a
                        *for="child of item.children"
                        class="child"
                        href="{{child.href}}"
                        >{{child.text}}</a
                    >
                </div>
            </div>

            <div class="bottom-wrapper">
                <img
                    class="bottom-image"
                    src="/Images/tron.jpg"
                    alt="Tron Effect"
                />
            </div>
        `,
    },
    class {
        // Each entry is either a plain link, or a group with a `text` heading
        // (optionally a link via `href`) and indented `children`.
        links = [
            { href: '/', text: 'Home' },
            { href: '/accessories/', text: 'Accessories' },
            { href: '/battery/', text: 'Battery' },
            { href: '/battery-activator/', text: 'Battery Activator' },
            { href: '/charger/', text: 'Charger' },
            { href: '/community/', text: 'Community' },
            {
                href: '/connect-through-usb-port/',
                text: 'Connect through USB Port',
            },
            { href: '/connect-via-bluetooth/', text: 'Connect via Bluetooth' },
            {
                href: '/connect-with-20-pin-cable/',
                text: 'Connect with 20-pin Cable',
            },
            { href: '/controller/', text: 'Controller' },
            { href: '/display-unit/', text: 'Display Unit' },
            { href: '/files/', text: 'Files' },
            {
                text: 'Hardware',
                children: [
                    { href: '/metahack/', text: 'MetaHack' },
                    { href: '/programming-cable/', text: 'Programming Cable' },
                    {
                        href: '/connect-through-usb-port/#can-bridge',
                        text: 'Revvia CAN Bridge',
                    },
                ],
            },
            { href: '/limp-home/', text: 'Limp Home' },
            { href: '/motor/', text: 'Motor' },
            { href: '/parts/', text: 'Parts' },
            { href: '/problems/', text: 'Problems' },
            { href: '/programming/', text: 'Programming' },
            {
                href: '/protocol/',
                text: 'Protocol',
                children: [
                    {
                        href: 'https://revvia.github.io/docs/en/protocol/serial/',
                        text: 'Serial Protocol',
                    },
                    {
                        href: 'https://revvia.github.io/docs/en/protocol/can/',
                        text: 'CAN Protocol',
                    },
                    {
                        href: 'https://revvia.github.io/docs/en/can-messages/',
                        text: 'CAN Messages',
                    },
                    {
                        href: 'https://revvia.github.io/docs/en/settings/',
                        text: 'Settings',
                    },
                    {
                        href: 'https://revvia.github.io/docs/en/faults/',
                        text: 'Faults',
                    },
                ],
            },
            { href: '/registration/', text: 'Registration & VIN' },
            { href: '/removing-alarm-system/', text: 'Removing Alarm System' },
            {
                href: '/software/',
                text: 'Software',
                children: [
                    { href: '/revvia/', text: 'Revvia' },
                    { href: '/windows-software/', text: 'EM-v3' },
                ],
            },
            { href: '/tools/', text: 'Tools' },
            { href: '/tutorials/', text: 'Tutorials' },
        ];
    },
);
