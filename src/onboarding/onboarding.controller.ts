import { Controller, Get, Param } from '@nestjs/common';
import { users } from '../users';

@Controller('onboarding')
export class OnboardingController {

@Get('patient/:id')
patient(@Param('id') id:number){

const user = users.find(u => u.id == id);

if(!user){
return {message:"User not found"}
}

user.role="PATIENT";

return user;

}

@Get('doctor/:id')
doctor(@Param('id') id:number){

const user = users.find(u => u.id == id);

if(!user){
return {message:"User not found"}
}

user.role="DOCTOR";

return user;

}

}