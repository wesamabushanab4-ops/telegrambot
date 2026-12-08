import { Bot } from 'grammy'

const token = process.env.BOT_TOKEN

if (!token) {
  throw new Error('BOT_TOKEN is missing. Set it in .env before starting the bot.')
}

const bot = new Bot(token)

bot.on('message:text', async (ctx, next) => {
  console.log(ctx.message)
  console.log(ctx.message.from)
  await next()
})

bot.command('start', async (ctx) => {
  const response = 'שלום! אני הבוט הראשון שלי 👋'
  await ctx.reply(response)
  console.log(`[bot] ${response}`)
})

bot.on('message:text', async (ctx) => {
  const response = `קיבלתי את ההודעה: ${ctx.message.text}`
  await ctx.reply(response)
  console.log(`[bot] ${response}`)
})

bot.catch((error) => {
  console.error('Error while handling a bot update:', error)
})

console.log('הבוט רץ...')
bot.start().catch((error) => {
  console.error('Failed to start the bot:', error)
  process.exitCode = 1
})
