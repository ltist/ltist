## LTIST — Scientific calculator

### About

Here is the official API client for LTIST

### Usage

Check `index.test.js` for examples:

```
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
