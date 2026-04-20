import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Req,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import { CartService } from './cart.service';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getCart(@Req() req) {
    const userId = req.user.id;
    return this.cartService.getCart(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  addToCart(@Req() req, @Body() dto: CreateCartDto) {
    const userId = req.user.id as number;
    return this.cartService.addToCart(userId, dto.deviceId, dto.quantity);
  }

  @UseGuards(JwtAuthGuard)
  @Patch()
  updateItem(@Req() req, @Body() dto: UpdateCartDto) {
    const userId = req.user.id as number;
    return this.cartService.updateItem(userId, dto.deviceId, dto.quantity);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('item/:deviceId')
  removeItem(@Req() req, @Param('deviceId', ParseIntPipe) deviceId: number) {
    const userId = req.user.id;
    return this.cartService.removeItem(userId, deviceId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete()
  clearCart(@Req() req) {
    const userId = req.user.id;
    return this.cartService.clearCart(userId);
  }
}
