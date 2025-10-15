import { IsUUID } from 'class-validator';
import { ValidationTips } from '../decorators/validation-tips.decorator';

export class IdParamRequest {
  @IsUUID('4', { message: 'id must be a valid UUID' })
  @ValidationTips({ isUuid: 'example: 6da502ba-44ac-43a6-bf28-d63a93988973', })
  id!: string;
}

export default IdParamRequest;
