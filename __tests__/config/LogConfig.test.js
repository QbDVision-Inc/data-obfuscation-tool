import { execFileSync } from "node:child_process";
import { serializeError } from "../../src/config/LogConfig.js";

const databaseError = () => {
  const original = Object.assign(new Error("Data too long for column 'name' at row 1"), {
    code: "ER_DATA_TOO_LONG",
    sql: "INSERT secret value",
  });
  return Object.assign(new Error(original.message), { original, parent: original, sql: original.sql });
};

describe("LogConfig", () => {
  test("logs the reason of a database error, but not its SQL", () => {
    const logged = serializeError(databaseError());
    expect(logged.message).toContain("Data too long");
    expect(logged.code).toBe("ER_DATA_TOO_LONG");
    expect(JSON.stringify(logged)).not.toContain("secret");
  });

  test("writes everything before the process exits", () => {
    const script = `
      const { default: logger } = await import("./src/config/LogConfig.js");
      for (let i = 0; i < 2000; i++) logger.info("line " + i);
      logger.error(new Error("the reason"), "Failed");
      process.exit(0);`;
    const output = execFileSync(process.execPath, ["--input-type=module", "-e", script], {
      encoding: "utf8",
    });
    expect(output).toContain("line 1999");
    expect(output).toContain("the reason");
  });
});
