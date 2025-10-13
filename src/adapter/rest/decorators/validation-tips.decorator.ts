import 'reflect-metadata';

export function ValidationTips(tips: Record<string, string>) {
  return function (target: any, propertyKey: string) {
    // armazenar um mapa de constraintKey -> tip
    Reflect.defineMetadata('validation:tips', tips, target.constructor, propertyKey);
  };
}

export function getValidationTips(target: any, propertyKey: string): Record<string, string> | undefined {
  return Reflect.getMetadata('validation:tips', target.constructor ? target.constructor : target, propertyKey);
}
