import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) { }
  @Get('range/:number')
  // 使用参数装饰器 @Param 获取路径参数
  getRange(@Param('number') num: number) {
    return this.userService.getRange(num);
  }
}
