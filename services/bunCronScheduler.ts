import { NodeTimeoutScheduler } from 'chz-telegram-bot';

export class BunCronScheduler extends NodeTimeoutScheduler {
    protected override startCron(expression: string, run: () => void) {
        return Bun.cron(expression, run);
    }

    override getNextRun(expression: string, after: number) {
        return Bun.cron.parse(expression, after)?.getTime() ?? null;
    }
}
