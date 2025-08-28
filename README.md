# Data Wrapper

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/rtpaulino/data-wrapper/blob/main/LICENSE)
[![npm version](https://img.shields.io/npm/v/@rtpaulino/data-wrapper.svg)](https://www.npmjs.com/package/@rtpaulino/data-wrapper)

---

## 📦 Description

`@rtpaulino/data-wrapper` is a lightweight TypeScript utility library that provides type-safe access and manipulation of unknown or loosely typed data structures (e.g., objects, arrays, maps). It helps you avoid runtime errors by enforcing type checks and providing safe accessors.

---

## 🚀 Features

- **Type-safe access** to nested properties
- **Runtime validation** of data types
- **Fallback values** for missing or invalid data
- **Extensible API** for custom type handling

---

## 📦 Installation

```bash
npm install @rtpaulino/data-wrapper
```

---

## 📌 Usage

```typescript
import { DataWrapper } from "@rtpaulino/data-wrapper";

// Example 1: Wrap an object
const data = new DataWrapper({ user: { name: "Alice", age: 30 } });

// Access nested properties safely
const name = data.get("user.name").asString(); // Returns 'Alice'
const age = data.get("user.age").asNumber(); // Returns 30

// Example 2: Handle missing data
const missing = new DataWrapper({});
const email = data.get("user.email").asString() ?? "default@example.com"; // Returns 'default@example.com'

// Example 3: Type validation
const invalid = new DataWrapper({ user: "not an object" });
const isValid = invalid.get("user").isObject(); // Returns false
```

---

## 🧪 Testing

This library uses [Jest](https://jestjs.io/) for testing. Run tests with:

```bash
npm test
```

---

## 📁 API Reference

### `DataWrapper(data: unknown)`

Constructor that wraps the input data.

#### Methods

- `get(path: string): DataWrapper`
  - Access a nested property by path (e.g., `'user.name'`).
- `asString(defaultValue?: string): string`
  - Casts value to string, returns `defaultValue` if invalid.
- `asNumber(defaultValue?: number): number`
  - Casts value to number, returns `defaultValue` if invalid.
- `isObject(): boolean`
  - Checks if the wrapped value is an object.
- `isArray(): boolean`
  - Checks if the wrapped value is an array.

---

## 🛠️ Contributing

Pull requests and issues are welcome! For major changes, please open an issue first to discuss what you'd like to add.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/rtpaulino/data-wrapper/blob/main/LICENSE) file for details.

---

## 📌 Author

[Rafael Paulino](https://github.com/rtpaulino)

---

## 📦 Version

[v0.0.1](https://www.npmjs.com/package/@rtpaulino/data-wrapper/v/0.0.1)
