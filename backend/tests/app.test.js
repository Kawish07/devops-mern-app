process.env.NODE_ENV = "test";
const request = require("supertest");
const app = require("../src/app");

describe("API basics", () => {
  test("GET /health returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("GET /ready returns 503 when database is not connected", async () => {
    const res = await request(app).get("/ready");
    expect(res.status).toBe(503);
  });

  test("POST /api/tasks rejects empty title", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "   " });
    expect(res.status).toBe(400);
  });

  test("PATCH /api/tasks/:id rejects invalid id", async () => {
    const res = await request(app).patch("/api/tasks/not-an-id").send({ done: true });
    expect(res.status).toBe(400);
  });

  test("unknown route returns 404", async () => {
    const res = await request(app).get("/nope");
    expect(res.status).toBe(404);
  });
});
