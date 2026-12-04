export type EnvironmentName = 'DEV' | 'QA' | 'UAT' | 'PROD';
export type EnvironmentUrl = 'BASE_URL' | 'API_BASE_URL';

type EnvironmentProfile = {
    baseUrlVariable: string;
    apiBaseUrlVariable: string;
};

const profiles: Record<EnvironmentName, EnvironmentProfile> = {
    DEV: {
        baseUrlVariable: 'DEV_BASE_URL',
        apiBaseUrlVariable: 'DEV_API_BASE_URL'
    },
    QA: {
        baseUrlVariable: 'QA_BASE_URL',
        apiBaseUrlVariable: 'QA_API_BASE_URL'
    },
    UAT: {
        baseUrlVariable: 'UAT_BASE_URL',
        apiBaseUrlVariable: 'UAT_API_BASE_URL'
    },
    PROD: {
        baseUrlVariable: 'PROD_BASE_URL',
        apiBaseUrlVariable: 'PROD_API_BASE_URL'
    }
};

function isEnvironmentName(name: string): name is EnvironmentName {
    return Object.hasOwn(profiles, name);
}

function getEnvironmentProfile(): EnvironmentProfile {
    const name = (process.env.ENVIRONMENT || 'QA').toUpperCase();

    if (!isEnvironmentName(name)) {
        throw new Error(
            `Unsupported ENVIRONMENT "${name}". Choose DEV, QA, UAT, or PROD.`
        );
    }

    return profiles[name];
}

export function getEnvironmentUrlVariable(url: EnvironmentUrl): string {
    const profile = getEnvironmentProfile();

    return url === 'BASE_URL'
        ? profile.baseUrlVariable
        : profile.apiBaseUrlVariable;
}
