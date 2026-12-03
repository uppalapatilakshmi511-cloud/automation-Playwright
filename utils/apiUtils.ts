import { APIRequestContext, APIResponse } from '@playwright/test';

export class APIUtils {

    constructor(private request: APIRequestContext) {}

    // GET request
    async get(endpoint: string): Promise<APIResponse> {

        return await this.request.get(endpoint);
    }

    // POST request
    async post(endpoint: string, data: any): Promise<APIResponse> {

        return await this.request.post(endpoint, {
            data: data,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }

    // PUT request
    async put(
        endpoint: string,
        data: any,
        token: string
    ): Promise<APIResponse> {

        return await this.request.put(endpoint, {

            data: data,

            headers: {
                'Content-Type': 'application/json',
                Cookie: `token=${token}`
            }

        });
    }

    // PATCH request
    async patch(
        endpoint: string,
        data: any,
        token: string
    ): Promise<APIResponse> {

        return await this.request.patch(endpoint, {

            data: data,

            headers: {
                'Content-Type': 'application/json',
                Cookie: `token=${token}`
            }

        });
    }

    // DELETE request
    async delete(
        endpoint: string,
        token: string
    ): Promise<APIResponse> {

        return await this.request.delete(endpoint, {

            headers: {
                Cookie: `token=${token}`
            }

        });
    }

}