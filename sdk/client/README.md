## LTIST — Scientific calculator API client

A lightweight and easy-to-use JavaScript client for performing scientific calculations through the simple and intuitive LTIST's API.

Supports basic arithmetic, advanced mathematical operations, trigonometry, logarithms, powers, and more.

### Features

- Basic arithmetic operations
- Scientific calculations
- Trigonometric functions
- Logarithmic calculations
- Exponential and power functions
- Square roots and other roots
- Mathematical constants
- Simple and intuitive API
- Lightweight and easy integration

### Playground

- [LTIST website](https://ltist.com/)
- [LTIST documentation](https://ltist.com/doc/)
- [LTIST API](https://ltist.com/#api)

### Installation

Install the package using npm:

```shell
npm install --save @ltist/client
```

### Quick Start

#### Node.js

In a module Node.js package:

```javascript
import ltistClient from '@ltist/client';

const response = await ltistClient({ formula: '4+2' });

console.log(response.result); // "6.00\n"
```

#### Browser

In an HTML file:

```html
<script src="dist/client.min.js"></script>

<script>
ltistClient({
    formula: '4+2'
}).then((response) => {
    console.log(response.result); // "6.00\n"
});
</script>
```

### Examples

From the @ltist/client's test file:

```javascript
const assertSuccessResponse = async (params, expectedResult) => {
    const response = await ltistClient(params);

    assert.equal(typeof response, 'object');

    assert.equal(typeof response.error, 'undefined');

    assert.equal(typeof response.result, 'string');
    assert.equal(response.result.length > 0, true);
    assert.equal(response.result, expectedResult);

    assert.equal(typeof response.warning, 'string');

    assert.equal(typeof response.duration, 'number');
};

await assertSuccessResponse({}, "2.00\n");
await assertSuccessResponse({
    formula: "2\n+ 2 # Comment\n+ 2"
}, "6.00\n");
await assertSuccessResponse({
    decimals: 4
}, "2.0000\n");
await assertSuccessResponse({
    notation: 'scientific'
}, "2.00e+0\n");
await assertSuccessResponse({
    formula: 'rand()',
    seed: 456456
}, "0.05\n");
```
