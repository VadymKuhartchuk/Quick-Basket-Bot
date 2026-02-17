import { userRepository } from '@/repositories';
import { MyContext } from '@/types/context.type';
import { InlineKeyboard } from 'grammy';

export async function start(ctx: MyContext) {
  if (!ctx.from) return ctx.reply('User info is not available');

  const { id, first_name, username } = ctx.from;

  try {
    const keyboard = new InlineKeyboard().text('Menu', 'menu');
    const isExists = await userRepository.findById(id);

    if (isExists)
      return ctx.reply('You are already registered', {
        reply_markup: keyboard,
      });

    await userRepository.create({
      telegramId: id,
      firstName: first_name,
      username,
    });

    return ctx.reply('Registered successfully', {
      reply_markup: keyboard,
    });
  } catch (error) {
    console.error('Failed register', error);
    ctx.reply('Failed register');
  }

  ctx.reply('Hello! Send random text');
}
