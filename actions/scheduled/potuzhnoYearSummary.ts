import { ScheduledActionBuilder } from 'chz-telegram-bot';
import escapeMarkdown from '../../helpers/escapeMarkdown';
import { ChatId } from '../../secrets/chatIds';
import { nameSave } from '../commands/nameSave';
import { potuzhno } from '../commands/potuzhno';

export const potuzhnoYearSummary = new ScheduledActionBuilder(
    'Scheduled.PotuzhnoYearSummary'
)
    .runAt('0 9 * * *')
    .in([
        ChatId.ModernChat,
        ChatId.PioneerChat,
        ChatId.SpellSeeker,
        ChatId.StandardChat,
        ChatId.CbgChat,
        ChatId.LvivChat,
        ChatId.FrankivskChat,
        ChatId.GenshinChat
    ])
    .do(async (ctx) => {
        const today = Temporal.Now.plainDateISO();
        if (today.dayOfYear != 1) {
            return;
        }

        const { idScoreBoard, superCharge } = ctx.loadStateOf(potuzhno);
        const { lastUsername } = ctx.loadStateOf(nameSave);

        const scores = Object.entries(idScoreBoard)
            .map(([strId, score]) => ({
                name: lastUsername[Number.parseInt(strId)] ?? 'Невідомий',
                score
            }))
            .toSorted((a, b) => b.score - a.score);

        if (scores.length == 0) {
            return;
        }

        const total = scores.reduce((sum, x) => sum + x.score, 0);
        const topTen = scores
            .slice(0, 10)
            .map((x, i) => `${i + 1}. ${x.name} - ${x.score} Ватт`)
            .join('\n');

        ctx.send.text(
            escapeMarkdown(
                `🎄 Підсумки потужності за ${today.year - 1} рік 🎄\n\n` +
                    `⚡ Згенеровано: ${total} Ватт\n` +
                    `👥 Потужних учасників: ${scores.length}\n` +
                    `🎉 Суперпотужностей: ${superCharge - 1}\n\n` +
                    `💪 TOП-10 року: 💪\n\n${topTen}\n\n` +
                    `З Новим роком! Залишайтеся потужними!`
            )
        );

        await ctx.updateStateOf(potuzhno, async (state) => {
            state.idScoreBoard = {};
            state.superCharge = 1;
        });
    })
    .build();
