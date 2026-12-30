## LTIST — Scientific calculator API client

A lightweight and easy-to-use JavaScript client for performing scientific calculations through the simple and intuitive LTIST's API.

Supports basic arithmetic, advanced mathematical operations, trigonometry, logarithms, powers, and more.

### Installation

Install the package using npm:

```bash
npm install --save @ltist/client
```

### Quick Start

In a module Node.js package:

```JavaScript
import ltistClient from '@ltist/client';

const response = await ltistClient({ formula: '4+2' });

console.log(response.result); // Print "6.00\n"
```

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

### Examples

Check @ltist/client's `index.test.js` for examples:

```javascript
import {
    strict as assert
} from 'node:assert';

import ltistClient from './index.js';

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

const assertFailureResponse = async (params) => {
    try {
        await ltistClient(params);

        assert.equal(true, false);
    } catch {}
};

// Success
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

// Failure
await assertFailureResponse({
    formula: ''
});
```
