const request = require("supertest");
const server = require("../index"); // Asegúrate de que la ruta al index.js sea correcta

describe("Operaciones CRUD de Cafetería Nanacao", () => {

    it("GET /cafes debería devolver un status 200 ", async () => {
        const response = await request(server).get("/cafes").send();
        const status = response.statusCode;
        const body = response.body;

        expect(status).toBe(200);
        expect(body).toBeInstanceOf(Array);
        expect(body.length).toBeGreaterThan(0);
        expect(body[0]).toBeInstanceOf(Object);
    });

    it("DELETE /cafes/:id debería devolver un status 404 al intentar eliminar un id inexistente", async () => {
        const idInexistente = 999;
        // Se agrega el header Authorization porque el index lo requiere para entrar en la lógica de borrado
        const response = await request(server)
            .delete(`/cafes/${idInexistente}`)
            .set("Authorization", "Bearer token_valido") 
            .send();
        
        expect(response.statusCode).toBe(404);
    });

    it("POST /agregar un nuevo café y devolver un status 201", async () => {
        const nuevoCafe = { id: 5, nombre: "Latte de Vainilla" };
        const response = await request(server)
            .post("/cafes")
            .send(nuevoCafe);
        
        expect(response.statusCode).toBe(201);
        expect(response.body).toContainEqual(nuevoCafe);
    });

    it("PUT /cafes/:id devolver un status 400 ", async () => {
        const idParametro = 1;
        const cafePayload = { id: 2, nombre: "Mocca" }; // IDs diferentes
        
        const response = await request(server)
            .put(`/cafes/${idParametro}`)
            .send(cafePayload);
        
        expect(response.statusCode).toBe(400);
    });

});