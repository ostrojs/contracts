/**
 * Class RoleAlreadyExists.
 */
class RoleAlreadyExists extends Error {
    public statusCode: number = 422;
}

export default RoleAlreadyExists;
