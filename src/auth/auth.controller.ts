import { Controller, Get } from '@nestjs/common';

@Controller('auth')
export class AuthController {

  @Get()
  login(){
    return {
      message: "Google OAuth Login Simulation",
      userId: 1
    }
  }

}