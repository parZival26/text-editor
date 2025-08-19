import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UserService,
  ) {}

  async validateUser(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user) {
      return null;
    }

    if (!user.password) {
      return null;
    }
    const match = bcrypt.compareSync(loginDto.password, user.password);

    if (!match) {
      return null;
    }

    const { password, ...result } = user;

    return result;
  }

  async login(userId: string, email: string, name: string) {
    const payload = { email: email, sub: userId, name: name };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
