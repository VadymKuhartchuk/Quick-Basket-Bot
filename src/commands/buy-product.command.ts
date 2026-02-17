import { productRepository } from '@/repositories';
import { MyContext } from '@/types/context.type';
import { CallbackQueryContext } from 'grammy';

export async function buyProduct(ctx: CallbackQueryContext<MyContext>) {
  ctx.answerCallbackQuery();

  const productId = +ctx.callbackQuery.data.split('-')[1];

  const product = await productRepository.findById(productId);

  if (!product)
    return ctx.callbackQuery.message?.editText('Something went wrong');

  ctx.callbackQuery.message?.editText(`You choose product: ${product.name}`);
}
