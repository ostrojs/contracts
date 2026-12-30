import type { IAuthorizationResponse } from './response';

/**
 * Interface defining an AuthorizationException contract.
 */
export interface IAuthorizationException extends Error {
    statusCode: number;
    code?: number | string | null;
    response(): IAuthorizationResponse | null;
    withStatus(status: number): IAuthorizationException;
    asNotFound(): IAuthorizationException;
}

/**
 * Class AuthorizationException.
 */
class AuthorizationException extends Error {
    public statusCode: number = 403;
}

export default AuthorizationException;
