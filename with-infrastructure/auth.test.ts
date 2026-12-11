import { expect, test } from "vitest";
import { isLoginCorrect } from "./auth.js";

test("принимает верную почту и пароль", () => {
  expect(isLoginCorrect("angel@example.com", "Oblako123")).toBe(true);
});

test("отклоняет неверный пароль", () => {
  expect(isLoginCorrect("angel@example.com", "Oblako124")).toBe(false);
});
