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

  describe('withDefault', () => {
    it('should return default value when current value is null', (t: TestContext) => {
      const defaultValue = { name: 'John', age: 30 };
      const result = new DataWrapper(null).withDefault(defaultValue);
      t.assert.deepEqual(result.value, defaultValue);
    });

    it('should return default value when current value is undefined', (t: TestContext) => {
      const defaultValue = { name: 'John', age: 30 };
      const result = new DataWrapper(undefined).withDefault(defaultValue);
      t.assert.deepEqual(result.value, defaultValue);
    });

    it('should merge default with current object value', (t: TestContext) => {
      const currentValue = { name: 'Jane', city: 'New York' };
      const defaultValue = { name: 'John', age: 30, country: 'USA' };
      const result = new DataWrapper(currentValue).withDefault(defaultValue);
      t.assert.deepEqual(result.value, {
        name: 'Jane', // current value takes precedence
        age: 30,      // from default
        city: 'New York', // from current
        country: 'USA'    // from default
      });
    });

    it('should perform deep merge for nested objects', (t: TestContext) => {
      const currentValue = { user: { name: 'Jane' }, settings: { theme: 'dark' } };
      const defaultValue = { user: { name: 'John', id: 123 }, settings: { theme: 'light', lang: 'en' } };
      const result = new DataWrapper(currentValue).withDefault(defaultValue);
      t.assert.deepEqual(result.value, {
        user: { name: 'Jane', id: 123 },
        settings: { theme: 'dark', lang: 'en' }
      });
    });

    it('should throw TypeError when current value is not an object', (t: TestContext) => {
      const defaultValue = { name: 'John' };
      t.assert.throws(() => {
        new DataWrapper('string').withDefault(defaultValue);
      }, TypeError, 'Expected object to apply default, got string');
    });

    it('should throw TypeError when current value is an array', (t: TestContext) => {
      const defaultValue = { name: 'John' };
      t.assert.throws(() => {
        new DataWrapper([1, 2, 3]).withDefault(defaultValue);
      }, TypeError, 'Expected object to apply default, got array');
    });

    it('should throw TypeError when current value is a number', (t: TestContext) => {
      const defaultValue = { name: 'John' };
      t.assert.throws(() => {
        new DataWrapper(42).withDefault(defaultValue);
      }, TypeError, 'Expected object to apply default, got number');
    });
  });

  describe('parseZod', () => {
    it('should return null when value is null', (t: TestContext) => {
      const mockSchema = { parse: () => 'should not be called' };
      const result = new DataWrapper(null).parseZod(mockSchema);
      t.assert.equal(result, null);
    });

    it('should return undefined when value is undefined', (t: TestContext) => {
      const mockSchema = { parse: () => 'should not be called' };
      const result = new DataWrapper(undefined).parseZod(mockSchema);
      t.assert.equal(result, undefined);
    });

    it('should call schema.parse with the current value', (t: TestContext) => {
      const inputValue = { name: 'John', age: 30 };
      let parseCalled = false;
      let parseArgument: unknown;
      
      const mockSchema = {
        parse: (data: unknown) => {
          parseCalled = true;
          parseArgument = data;
          const typedData = data as { name: string; age: number };
          return { name: typedData.name.toUpperCase(), age: typedData.age };
        }
      };

      const result = new DataWrapper(inputValue).parseZod(mockSchema);
      
      t.assert.equal(parseCalled, true);
      t.assert.deepEqual(parseArgument, inputValue);
      t.assert.deepEqual(result, { name: 'JOHN', age: 30 });
    });

    it('should return the parsed result from schema', (t: TestContext) => {
      const inputValue = 'hello world';
      const mockSchema = {
        parse: (data: unknown) => (data as string).toUpperCase()
      };

      const result = new DataWrapper(inputValue).parseZod(mockSchema);
      t.assert.equal(result, 'HELLO WORLD');
    });

    it('should propagate parsing errors from schema', (t: TestContext) => {
      const inputValue = { invalid: 'data' };
      const mockSchema = {
        parse: () => {
          throw new Error('Validation failed');
        }
      };

      t.assert.throws(() => {
        new DataWrapper(inputValue).parseZod(mockSchema);
      }, Error, 'Validation failed');
    });

    it('should work with complex schema transformations', (t: TestContext) => {
      const inputValue = { name: '  john doe  ', age: '25', active: 'true' };
      const mockSchema = {
        parse: (data: any) => ({
          name: data.name.trim(),
          age: parseInt(data.age, 10),
          active: data.active === 'true',
          processed: true
        })
      };

      const result = new DataWrapper(inputValue).parseZod(mockSchema);
      t.assert.deepEqual(result, {
        name: 'john doe',
        age: 25,
        active: true,
        processed: true
      });
    });

    it('should work with array data', (t: TestContext) => {
      const inputValue = [1, 2, 3, 4, 5];
      const mockSchema = {
        parse: (data: unknown) => (data as number[]).filter(n => n % 2 === 0)
      };

      const result = new DataWrapper(inputValue).parseZod(mockSchema);
      t.assert.deepEqual(result, [2, 4]);
    });
  });
});

describe('StrictDataWrapper', () => {});
