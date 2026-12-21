/**
 * True when the href points to another site (has a scheme like https:// or
 * is protocol-relative), so it should open in a new tab.
 */
export function isExternal(href: string): boolean {
    return /^([a-z][a-z0-9+.-]*:)?\/\//i.test(href);
}

/** Attributes for an anchor tag pointing at href. */
export function linkAttributes(href: string): {
    target: '_blank' | '_self';
    rel: string | undefined;
} {
    const external = isExternal(href);

    return {
        target: external ? '_blank' : '_self',
        rel: external ? 'noopener noreferrer' : undefined,
    };
}
