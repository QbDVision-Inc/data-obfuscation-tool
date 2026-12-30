import { DictionaryObfuscatorStrategy } from "../../src/classes/obfuscators/DictionaryObfuscatorStrategy.js";

describe("DictionaryObfuscatorStrategy", () => {
  test("replaces a word of any length with one of the same length", () => {
    for (let length = 2; length <= 300; length++) {
      const word = "x".repeat(length);
      const result = new DictionaryObfuscatorStrategy().obfuscateString(word);
      expect(result).toHaveLength(length);
      expect(result).not.toBe(word);
    }
  });

  test("keeps the length of a text that fills its column", () => {
    const text = `PN-${"A1b2C3d4E5".repeat(9)} ${"z".repeat(161)}`;
    expect(text).toHaveLength(255);
    expect(new DictionaryObfuscatorStrategy().obfuscateString(text)).toHaveLength(255);
  });
});
