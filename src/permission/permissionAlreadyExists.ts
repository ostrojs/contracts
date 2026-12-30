/**
 * Class PermissionAlreadyExists.
 */
class PermissionAlreadyExists extends Error {
    public statusCode: number = 422;
}

export default PermissionAlreadyExists;
