
export class EnvironmentManager {

    static getBaseUrl(): string {

        const url = process.env.BASE_URL;

        if (!url) {
            throw new Error('BASE_URL is missing in environment configuration');
        }

        return url;

    }

    static getEnvironment(): string {

        return process.env.ENVIRONMENT || 'QA';

    }

}
