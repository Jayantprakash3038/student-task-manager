const request = require("supertest");

const API = "http://localhost:5000";

describe("Student Task Manager API", () => {
  let taskId;

  test("Create a new task", async () => {
    const res = await request(API)
      .post("/api/tasks")
      .send({
        title: "Automated Test Task",
        description: "Testing CRUD operations",
        dueDate: "2027-01-10"
      });

    expect(res.statusCode).toBe(201);
    taskId = res.body._id;
  });

  test("Get all tasks", async () => {
    const res = await request(API).get("/api/tasks");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("Update task", async () => {
    const res = await request(API)
      .put(`/api/tasks/${taskId}`)
      .send({ title: "Updated Test Task" });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated Test Task");
  });

  test("Mark task as completed", async () => {
    const res = await request(API)
      .put(`/api/tasks/${taskId}`)
      .send({ status: "Completed" });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("Completed");
  });

  test("Reject empty title", async () => {
    const res = await request(API)
      .post("/api/tasks")
      .send({
        title: "",
        dueDate: "2027-01-10"
      });

    expect(res.statusCode).toBe(400);
  });

  test("Delete task", async () => {
    const res = await request(API)
      .delete(`/api/tasks/${taskId}`);

    expect(res.statusCode).toBe(200);
  });

  test("Return 404 for deleted task", async () => {
    const res = await request(API)
      .delete(`/api/tasks/${taskId}`);

    expect(res.statusCode).toBe(404);
  });
});