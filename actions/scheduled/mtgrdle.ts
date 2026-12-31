import { ChatId } from '../../secrets/chatIds';
import { ScheduledActionBuilder } from 'chz-telegram-bot';
import { Day } from '../../types/daysOfTheWeek';
import { mtgrdleService } from '../../services/mtgrdleService';

export const mtgrdle = new ScheduledActionBuilder('Scheduled.Mtgrdle')
    .runAt('0 0 * * *')
    .in([ChatId.PioneerChat, ChatId.LvivChat, ChatId.PauperChat])
    .do(async (ctx) => {
        const date = Temporal.Now.plainDateISO();
        if (date.dayOfYear == 1) {
            return;
        }

        const today = date.dayOfWeek;
        const isWeekend = today == Day.Sunday || today == Day.Saturday;
        if (ctx.chatInfo.id == ChatId.LvivChat && !isWeekend) {
            return;
        }

        await mtgrdleService.startGame(ctx);
    })
    .build();
