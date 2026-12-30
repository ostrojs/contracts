/**
 * Class PermissionDoesNotExist.
 */
class PermissionDoesNotExist extends Error {
    public statusCode: number = 404;
}

export default PermissionDoesNotExist;
