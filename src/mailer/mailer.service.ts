import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'ionutc138@gmail.com',
        pass: 'fjql itpl ujip nocu',
      },
    });
  }

  async sendMail(to: string, subject: string, message: string) {
    const mailOptions = {
      from: 'ionutc138@gmail.com',
      to,
      subject,
      text: message,
    };

    return await this.transporter.sendMail(mailOptions);
  }
}
