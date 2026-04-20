import { IsString } from "class-validator";

export class CreateMessageBody{
    
    @IsString()
    message: string;
}