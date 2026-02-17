import { productRepository } from '@/repositories';
import { MyContext } from '@/types/context.type';
import { CallbackQueryContext, InlineKeyboard } from 'grammy';

export async function products(ctx: CallbackQueryContext<MyContext>) {
  ctx.answerCallbackQuery();

  const products = await productRepository.findAll();

  const productsList = products.reduce((acc, cur) => {
    return (
      acc +
      `- ${cur.name}\nPrice: ${cur.price}$.\nDescription: ${cur.description}\n`
    );
  }, '');

  const message = `All products:\n${productsList}`;

  const keyboardButtonRows = products.map((product) => {
    return InlineKeyboard.text(product.name, `buyProduct-${product.id}`);
  });

  const keyboard = InlineKeyboard.from([
    keyboardButtonRows,
    [InlineKeyboard.text('Back', 'backToMenu')],
  ]);

  ctx.callbackQuery.message?.editText(message, {
    reply_markup: keyboard,
  });
}
