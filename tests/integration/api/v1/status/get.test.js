import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna o status atual da aplicação e do banco de dados", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    expect(response.status).toBe(200);

    const body = await response.json();

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);

    expect(body.dependencies.database.version).toBe("19.0");
    expect(body.dependencies.database.max_connections).toBe(100);
    expect(body.dependencies.database.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status (sem expect)", () => {
  test("responde a requisição", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
