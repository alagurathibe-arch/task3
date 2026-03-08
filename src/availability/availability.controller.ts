import { Controller, Get, Query } from '@nestjs/common';

@Controller('availability')
export class AvailabilityController {

availability:any[]=[];

@Get()
addAvailability(@Query('start') start:string,@Query('end') end:string){

this.availability.push({start,end})

return{
message:"Availability Added",
data:this.availability
}

}

}