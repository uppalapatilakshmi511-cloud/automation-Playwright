
import { APIRequestContext } from '@playwright/test';

export class APIClient {

    constructor(private request: APIRequestContext) {}

    // GET request
    async get(endpoint: string, headers = {}) {

        return await this.request.get(endpoint, {
            headers
        });

    }

    // POST request
    async post(endpoint: string, payload: any, headers = {}) {

        return await this.request.post(endpoint, {
            data: payload,
            headers
        });

    }

    // PUT request
    async put(endpoint: string, payload: any, headers = {}) {

        return await this.request.put(endpoint, {
            data: payload,
            headers
        });

    }

    // DELETE request
    async delete(endpoint: string, headers = {}) {

        return await this.request.delete(endpoint, {
            headers
        });

    }

}
