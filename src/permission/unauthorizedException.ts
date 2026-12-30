/**
 * Class UnauthorizedException.
 */
class UnauthorizedException extends Error {
    public statusCode: number = 403;
}

export default UnauthorizedException;
