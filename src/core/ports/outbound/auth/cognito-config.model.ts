interface CognitoConfig {
    region: string;
    userPoolId: string;
    clientId: string;
    clientSecret: string;
    defaultPassword: string;
};

export default CognitoConfig;