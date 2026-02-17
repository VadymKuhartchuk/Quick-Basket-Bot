import { MyContext } from '@/types/context.type';
import { CallbackQueryContext, InlineKeyboard } from 'grammy';

export function backToMenu(ctx: CallbackQueryContext<MyContext>) {
  ctx.answerCallbackQuery();

  ctx.callbackQuery.message?.editText(
    "You are in shop's main menu. You can visit products or profile:",
    {
      reply_markup: new InlineKeyboard()
        .text('Products', 'products')
        .text('Profile', 'profile'),
    },
  );
}
