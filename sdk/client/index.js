// Longest address for the backend, in characters: some firewalls and proxies refuse more than 2048 after the "?"
const ADDRESS_SAFE_LENGTH = 2000;

const utf8ToHex = (str) => {
    return Array.from(new TextEncoder().encode(str))
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('');
};

export default async ({
    formula = '1+1',
    decimals = 2,
    notation = 'fixed',
    seed = 1234567890
} = {}) => {
    const params = new URLSearchParams({
        // In hexadecimal, for the web firewalls, and in the body: 1024 bytes would make too long an address for some
        formula: `hex:${utf8ToHex(formula)}`,
        decimals,
        notation,
        seed,
    });
    const api = 'https://ltist.com/api/v1/?';

    let url = api + params;
    let body = undefined;

    // Too long for an address: go to POST
    if (url.length > ADDRESS_SAFE_LENGTH) {
        url = api;
        body = params;
    }

    const headers = new Headers();
    if (typeof process !== 'undefined' && process.versions?.node) {
        // Server-specific
        const existing = headers.get('User-Agent') || 'Unknown';
        headers.set(
            'User-Agent',
            `${existing} LTIST-CLIENT/1.0.5`
        );
    }

    const response = await fetch(url, {
        method: body !== undefined ? 'POST' : 'GET',
        headers,
        body
    });

    if (!response.ok) throw new Error(response);
    return await response.json();
};
