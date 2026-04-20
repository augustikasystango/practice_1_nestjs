import { Body } from "@nestjs/common";
import { CreateMessageBody } from "./dtos/create-message.dto";
import { readFile, writeFile } from 'fs/promises';

export class MessagesRepository{
  async createMessages(@Body() body : CreateMessageBody ) {
  try{  const data = await readFile('messages.json','utf-8');
    const messages = data ? JSON.parse(data):{};
    const id = Math.floor(Math.random() * 1000000).toString();
    messages[id]={id,body};
    await writeFile('messages.json',JSON.stringify(messages),'utf-8');}catch(err){
        throw new Error("Error while creating message")
    }

 }

}