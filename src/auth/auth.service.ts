import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/users.model';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ValidationException } from '../exceptions/validation.exception';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(userDto: CreateUserDto) {
    const user = await this.validateUser(userDto);
    return this.generateToken(user);
  }

  async registration(userDto: CreateUserDto) {
    const candidate = await this.userService.getUserByEmail(userDto.email);
    if (candidate) {
      throw new ValidationException({
        email: 'Пользователь с таким email существует',
      });
    }
    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(userDto.password, salt);
    const user = await this.userService.createUser({
      ...userDto,
      password: hashPassword,
    });
    return this.generateToken(user);
  }

  async refreshToken(dto: RefreshTokenDto) {
    try {
      const payload = this.jwtService.verify(dto.refresh);
      const user = await this.userService.getUserByEmail(payload.email);

      if (!user) {
        throw new UnauthorizedException({ message: 'Пользователь не найден' });
      }

      return this.generateToken(user);
    } catch (e) {
      throw new UnauthorizedException({ message: 'Неверный refresh token' });
    }
  }

  private generateToken(user: User) {
    const payload = { email: user.email, id: user.id, roles: user.roles };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '30m',
    });

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '30d',
    });

    return {
      access: accessToken,
      refresh: refreshToken,
    };
  }
  //private функция используется только внутри сервиса
  private async validateUser(userDto: CreateUserDto) {
    const user = await this.userService.getUserByEmail(userDto.email);

    if (!user) {
      throw new UnauthorizedException({
        message: 'Некорректный емайл или пароль',
      });
    }

    const passwordEquals = await bcrypt.compare(
      userDto.password,
      user.password,
    );

    if (!passwordEquals) {
      throw new UnauthorizedException({
        message: 'Некорректный емайл или пароль',
      });
    }

    return user;
  }
}
