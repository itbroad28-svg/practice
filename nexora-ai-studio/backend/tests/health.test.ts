import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../src/app";

describe("health endpoints", () => {
  const app = createApp();

  it("GET /health returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe("ok");
  });
});
