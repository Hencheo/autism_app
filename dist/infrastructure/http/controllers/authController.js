"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
class AuthController {
    constructor(registerUser, loginUser) {
        this.registerUser = registerUser;
        this.loginUser = loginUser;
        this.register = async (req, res, next) => {
            try {
                const user = await this.registerUser.execute(req.body);
                // Remove password from response
                const { password, ...userWithoutPassword } = user;
                res.status(201).json(userWithoutPassword);
            }
            catch (error) {
                next(error);
            }
        };
        this.login = async (req, res, next) => {
            try {
                const { accessToken, user } = await this.loginUser.execute(req.body);
                res.status(200).json({ accessToken, user });
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.AuthController = AuthController;
