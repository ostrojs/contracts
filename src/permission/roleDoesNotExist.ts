/**
 * Class RoleDoesNotExist.
 */
class RoleDoesNotExist extends Error {
    public statusCode: number = 404;
}

export default RoleDoesNotExist;
