import { IsEmail, IsNotEmpty, Length } from 'class-validator';
import { ValidationTips } from '../decorators/validation-tips.decorator';

export class AuthSignInRequest {
    @IsNotEmpty({ message: 'email é obrigatório' })
    @IsEmail({}, { message: 'email inválido' })
    @ValidationTips({ isEmail: 'name@email.com', isNotEmpty: 'name@email.com' })
    email: string;

    @IsNotEmpty({ message: 'name é obrigatório' })
    @Length(2, 100, { message: 'name deve ter entre 2 e 255 caracteres' })
    @ValidationTips({ isLength: 'Juan Miguel Alencar', isNotEmpty: 'Juan Miguel Alencar' })
    name: string;
}

export default AuthSignInRequest;
