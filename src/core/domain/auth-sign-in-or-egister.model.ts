import { Auth } from "./auth.model";
import { User } from "./user.model";

export class AuthSignInOrRegister {
    user: User;
    auth: Auth;

    constructor(user: User, auth: Auth) {
        this.user = user;
        this.auth = auth;
    }
}
