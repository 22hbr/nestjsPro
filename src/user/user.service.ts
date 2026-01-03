import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  getRange(number: number) {
    if (number == 5) {
      return {
        code: 0,
        msg: '请求成功！',
        data: ['1', '2', '3', '4', '5']
      }
    } else {
      return {
        code: 1,
        msg: '请求失败！',
        data: []
      }
    }

  }
}
