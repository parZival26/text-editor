import {
  createParamDecorator,
  ExecutionContext,
  InternalServerErrorException,
} from '@nestjs/common';

export const GetUser = (data: string, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  const user = request.user;

  if (!user) {
    throw new InternalServerErrorException(
      'User not found in request (AuthGuard called?)',
    );
  }

  return data ? user[data] : user;
};

export const getUser = createParamDecorator(GetUser);
