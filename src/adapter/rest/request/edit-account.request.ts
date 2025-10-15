import { IsIn, IsOptional, Length } from 'class-validator';
import { ValidationTips } from '../decorators/validation-tips.decorator';
import { UserRoleEnum } from '../../../core/domain/enums/user-role.enum';

export class EditAccountRequest {
  @IsOptional()
  @Length(2, 255, { message: 'name must be between 2 and 255 characters long' })
  @ValidationTips({ isLength: 'Juan Miguel Alencar' })
  name?: string;

  @IsOptional()
  @IsIn([UserRoleEnum.USER, UserRoleEnum.ADMIN])
  role?: string;
}

export default EditAccountRequest;
