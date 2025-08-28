import { describe, it, TestContext } from 'node:test';
import { DataWrapper } from '../lib';

describe('DataWrapper', () => {
  describe('isNil', () => {
    [null, undefined].forEach((value) => {
      it(`should return true when value is ${value}`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).isNil(), true);
      });
    });

    ['', {}, [], true, false, 0, 1].forEach((value) => {
      it(`should return false when value is ${value}`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).isNil(), false);
      });
    });
  });

  describe('isArray', () => {
    it(`should return true when value is an empty array`, (t: TestContext) => {
      t.assert.equal(new DataWrapper([]).isArray(), true);
    });

    it(`should return true when value is an array with elements`, (t: TestContext) => {
      t.assert.equal(new DataWrapper([0, 'a']).isArray(), true);
    });

    [null, undefined, {}, true, false, 0, 1, '', 'a'].forEach((value) => {
      it(`should return false when value is ${value}`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).isArray(), false);
      });
    });
  });

  describe('isObject', () => {
    it(`should return true when value is an empty object`, (t: TestContext) => {
      t.assert.equal(new DataWrapper({}).isObject(), true);
    });

    it(`should return true when value is an instance of a class`, (t: TestContext) => {
      t.assert.equal(new DataWrapper(new (class A {})()).isObject(), true);
    });

    [null, undefined, [], true, false, 0, 1, '', 'a'].forEach((value) => {
      it(`should return false when value is ${value}`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).isObject(), false);
      });
    });
  });

  describe('asBoolean', () => {
    [null, undefined].forEach((value) => {
      it(`should return the value when ${value}`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).asBoolean(), value);
      });
    });

    [true, 't', 'T', 'true', 'TRUE', '1', 1].forEach((value) => {
      it(`should return true when value is ${value}`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).asBoolean(), true);
      });
    });

    [false, 'f', 'false', 'tru', 0, -1, {}, []].forEach((value) => {
      it(`should return false when value is ${value}`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).asBoolean(), false);
      });
    });
  });

  describe('asString', () => {
    [null, undefined].forEach((value) => {
      it(`should return the value when ${value}`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).asString(), value);
      });
    });

    ['test', 'any other string'].forEach((value) => {
      it(`should return the value when "${value}"`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).asString(), value);
      });
    });

    [
      {
        value: new Date('2025-08-28T12:00:12.345Z'),
        expected: /Thu Aug 28 2025 \d{2}:\d{2}:\d{2} GMT.*/,
      },
      {
        value: new (class Test {
          toString() {
            return 'abc';
          }
        })(),
        expected: /^abc$/,
      },
    ].forEach(({ value, expected }) => {
      it(`should return result of .toString()`, (t: TestContext) => {
        t.assert.match(new DataWrapper(value).asString()!, expected);
      });
    });

    [
      {
        value: true,
        expected: 'true',
      },
      {
        value: false,
        expected: 'false',
      },
      {
        value: {},
        expected: '[object Object]',
      },
    ].forEach(({ value, expected }) => {
      it(`should return result of String(value)`, (t: TestContext) => {
        t.assert.equal(new DataWrapper(value).asString()!, expected);
      });
    });
  });
});

describe('StrictDataWrapper', () => {});
