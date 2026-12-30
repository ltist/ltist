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
        formula: `hex:${utf8ToHex(formula)}`,
        decimals,
        notation,
        seed,
    });
    const url = 'https://ltist.com/api/v1/?' + params;
    const response = await fetch(url);
    if (!response.ok) throw new Error(response);
    return await response.json();
};
