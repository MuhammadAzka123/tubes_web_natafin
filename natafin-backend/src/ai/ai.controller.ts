import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common'
import { ThrottlerGuard } from '@nestjs/throttler'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { AiService } from './ai.service.js'
import { ParseTransactionDto } from './dto/parse-transaction.dto.js'

@UseGuards(JwtAuthGuard, ThrottlerGuard)
@Controller('ai')
export class AiController {
  constructor(
    private readonly aiService: AiService,
  ) {}

  @Post('parse-transaction')
  parseTransaction(@Body() dto: ParseTransactionDto) {
    return this.aiService.parseTransaction(dto.text)
  }
}
