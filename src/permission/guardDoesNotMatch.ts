/**
 * Class GuardDoesNotMatch.
 */
class GuardDoesNotMatch extends Error {
    public statusCode: number = 422;
}

export default GuardDoesNotMatch;
