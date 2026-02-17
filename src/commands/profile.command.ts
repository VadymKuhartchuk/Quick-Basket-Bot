import { userRepository } from '@/repositories';
import { MyContext } from '@/types/context.type';
import { CallbackQueryContext, InlineKeyboard } from 'grammy';

export async function profile(ctx: CallbackQueryContext<MyContext>) {
  ctx.answerCallbackQuery();

  const user = await userRepository.findById(ctx.from.id);

  if (!user)
    return ctx.callbackQuery.message?.editText(
      'You should authorize to get access to profile',
    );

  const registrationData = user.createdAt.toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  ctx.callbackQuery.message?.editText(
    `Hello, ${user.firstName}! \nRegistration date: ${registrationData}`,
    {
      reply_markup: new InlineKeyboard().text('Back', 'backToMenu'),
    },
  );
}
