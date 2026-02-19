import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenAI } from 'openai';
import { Env } from 'src/env.model';

@Injectable()
export class OpenaiService {
  private openai: OpenAI;

  constructor(configservice: ConfigService<Env>) {
    const apiKey = configservice.get('OPENAI_API_KEY', { infer: true });
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not set in environment variables');
    }

    this.openai = new OpenAI({ apiKey });
  }

  async generateSumary(content: string) {
    const response = await this.openai.responses.create({
      model: 'gpt-3.5-turbo',
      instructions:
        'You are a helpful assistant that summarizes text for blog post. You should generate a sumary with 200 characters or less.',
      input: content,
    });

    return response.output_text;
  }

  async generateImage(text: string) {
    const prompt = `Create an image that represents the following text: ${text}`;
    const response = await this.openai.images.generate({
      model: 'dall-e-3',
      prompt,
      size: '1024x1024',
    });
    if (!response.data || response.data.length === 0) {
      throw new Error('No image generated');
    }
    return response.data[0].url;
  }
}
