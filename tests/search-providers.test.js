import test from "node:test";
import assert from "node:assert/strict";
import { hasSearchProvider, runSearch } from "../lib/search-providers.js";

function isolateEnv(fn) {
  const names = [
    "SERPER_API_KEY",
    "KEENABLE_API_KEY",
    "KEENABLE_KEYLESS",
    "SEARCH_PROVIDER",
    "GOOGLE_API_KEY",
    "GOOGLE_CSE_ID",
  ];
  const previous = Object.fromEntries(names.map((name) => [name, process.env[name]]));
  for (const name of names) delete process.env[name];
  return fn().finally(() => {
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
}

test("hasSearchProvider is false without keys and true for Serper or Keenable", async () => {
  await isolateEnv(async () => {
    assert.equal(hasSearchProvider(), false);
    process.env.SERPER_API_KEY = "s";
    assert.equal(hasSearchProvider(), true);
    delete process.env.SERPER_API_KEY;
    process.env.KEENABLE_API_KEY = "k";
    assert.equal(hasSearchProvider(), true);
    delete process.env.KEENABLE_API_KEY;
    process.env.KEENABLE_KEYLESS = "1";
    assert.equal(hasSearchProvider(), true);
  });
});

test("runSearch keeps Serper when both keys are set", async () => {
  await isolateEnv(async () => {
    process.env.SERPER_API_KEY = "serper-key";
    process.env.KEENABLE_API_KEY = "keenable-key";
    const originalFetch = globalThis.fetch;
    const calls = [];
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => ({ organic: [{ title: "Job", link: "https://jobs.example", snippet: "Role" }] }),
      };
    };
    try {
      const results = await runSearch("site:boards.greenhouse.io engineer");
      assert.equal(calls.length, 1);
      assert.equal(calls[0].url, "https://google.serper.dev/search");
      assert.deepEqual(results, [{ title: "Job", url: "https://jobs.example", snippet: "Role" }]);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

test("runSearch uses Keenable when only KEENABLE_API_KEY is set", async () => {
  await isolateEnv(async () => {
    process.env.KEENABLE_API_KEY = "keenable-key";
    const originalFetch = globalThis.fetch;
    const calls = [];
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => ({ results: [{ title: "Job", url: "https://jobs.example", snippet: "Role" }] }),
      };
    };
    try {
      const results = await runSearch("site:boards.greenhouse.io engineer");
      assert.equal(calls.length, 1);
      assert.equal(calls[0].url, "https://api.keenable.ai/v1/search");
      assert.equal(calls[0].options.headers["X-API-Key"], "keenable-key");
      assert.deepEqual(results, [{ title: "Job", url: "https://jobs.example", snippet: "Role" }]);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

test("SEARCH_PROVIDER=keenable wins over a Serper key", async () => {
  await isolateEnv(async () => {
    process.env.SERPER_API_KEY = "serper-key";
    process.env.KEENABLE_API_KEY = "keenable-key";
    process.env.SEARCH_PROVIDER = "keenable";
    const originalFetch = globalThis.fetch;
    const calls = [];
    globalThis.fetch = async (url) => {
      calls.push(url);
      return { ok: true, json: async () => ({ results: [] }) };
    };
    try {
      await runSearch("engineer");
      assert.deepEqual(calls, ["https://api.keenable.ai/v1/search"]);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
