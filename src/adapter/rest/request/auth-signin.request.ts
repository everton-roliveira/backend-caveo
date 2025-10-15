import { IsEmail, IsNotEmpty, Length } from 'class-validator';
import { ValidationTips } from '../decorators/validation-tips.decorator';

export class AuthSignInRequest {
    @IsNotEmpty({ message: 'email is required' })
    @IsEmail({}, { message: 'email is invalid' })
    @ValidationTips({ isEmail: 'name@email.com', isNotEmpty: 'name@email.com' })
    email: string;

    @IsNotEmpty({ message: 'name is required' })
    @Length(2, 100, { message: 'name must be between 2 and 100 characters long' })
    @ValidationTips({ isLength: 'Juan Miguel Alencar', isNotEmpty: 'Juan Miguel Alencar' })
    name: string;
}

export default AuthSignInRequest;
