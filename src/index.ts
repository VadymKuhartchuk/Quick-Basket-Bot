import { Bot, GrammyError, HttpError, InlineKeyboard } from 'grammy';
import { connectDb } from '@/libs/db';
import { CONFIG } from '@/config/env.config';
import { hydrate } from '@grammyjs/hydrate';
import { MyContext } from '@/types/context.type';
import {
  backToMenu,
  buyProduct,
  menu,
  products,
  profile,
  start,
} from '@/commands';

const bot = new Bot<MyContext>(CONFIG.BOT_TOKEN);
bot.use(hydrate());

bot.command('start', start);

bot.callbackQuery('menu', menu);
bot.callbackQuery('products', products);
bot.callbackQuery(/^buyProduct-\d+$/, buyProduct);
bot.callbackQuery('profile', profile);
bot.callbackQuery('backToMenu', backToMenu);

bot.on('message:text', (ctx) => {
  ctx.reply(ctx.message.text);
});

bot.catch((err) => {
  const ctx = err.ctx;
  console.error(`Error while handling update ${ctx.update.update_id}`);
  const e = err.error;

  if (e instanceof GrammyError) {
    console.error('Error in request:', e.description);
  } else if (e instanceof HttpError) {
    console.error('Could not contact Telegram:', e);
  } else {
    console.error('Unknown error:', e);
  }
});

async function startBot() {
  try {
    await connectDb();
    bot.start();
    console.log('Bot started');
  } catch (error) {
    console.error('Error n startBot:', error);
  }
}

startBot();
