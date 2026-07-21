export class ApiHelper {

    constructor(request) {
        this.request = request;
        this.baseURL = "https://fakestoreapi.com";
    }

    async get(endpoint) {
        return await this.request.get(`${this.baseURL}${endpoint}`);
    }

    async post(endpoint, body) {
        return await this.request.post(`${this.baseURL}${endpoint}`, {
            data: body
        });
    }

    async put(endpoint, body) {
        return await this.request.put(`${this.baseURL}${endpoint}`, {
            data: body
        });
    }

    async delete(endpoint) {
        return await this.request.delete(`${this.baseURL}${endpoint}`);
    }
}