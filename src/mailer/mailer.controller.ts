import { Body, Controller, Post } from '@nestjs/common';
import { MailerService } from './mailer.service';
import { ContactDto } from './dto/contact.dto';

@Controller('mailer')
export class MailerController {
    constructor(private readonly mailerService: MailerService) { }

    @Post()
    async sendContact(@Body() contactDto: ContactDto) {
        const { name, email, subject, message } = contactDto;

        const fullMessage = `Ai primit un mesaj de la ${name} (${email}):${message}`; try {
            await this.mailerService.sendMail('ionutc138@gmail.com', subject, fullMessage);
            return { status: 'success', message: 'Email trimis cu succes' };
        } catch (error) {
            console.error(error);
            return { status: 'error', message: 'Eroare la trimiterea emailului' };
        }
    }
}
