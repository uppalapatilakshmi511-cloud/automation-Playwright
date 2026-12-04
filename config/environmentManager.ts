
import { getEnvironmentUrlVariable, type EnvironmentUrl } from './environments';

export class EnvironmentManager {

    static getBaseUrl(): string {

        return this.requireEnvironmentValue('BASE_URL');

    }

    static getOptionalBaseUrl(): string | undefined {

        const profileVariable = getEnvironmentUrlVariable('BASE_URL');

        return process.env[profileVariable] || process.env.BASE_URL;

    }

    static getApiBaseUrl(): string {

        return this.requireEnvironmentValue('API_BASE_URL');

    }

    static getEnvironment(): string {

        return (process.env.ENVIRONMENT || 'QA').toUpperCase();

    }

    private static requireEnvironmentValue(name: EnvironmentUrl): string {

        const profileVariable = getEnvironmentUrlVariable(name);
        const value = name === 'BASE_URL'
            ? this.getOptionalBaseUrl()
            : process.env[profileVariable] || process.env[name];

        if (!value) {
            throw new Error(
                `${profileVariable} or ${name} is missing in environment configuration`
            );
        }

        return value;

    }

}
