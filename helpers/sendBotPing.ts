import { createSocket } from 'node:dgram';
import { networkInterfaces } from 'node:os';
import { setTimeout } from 'node:timers/promises';
import { EventType } from '../types/customEvents';
import { ObservabilityHelper } from '../types/observabilityHelper';
import { SpecificUsers } from '../secrets/userIds';
import { emitError } from './emitError';

const RETRY_DELAYS_SECONDS = [1, 3, 5, 30];

async function getActiveInterfaceName(): Promise<string> {
    const localAddress = await new Promise<string>((resolve, reject) => {
        const socket = createSocket('udp4');
        socket.once('error', (error) => {
            socket.close();
            reject(error);
        });
        socket.connect(53, '1.1.1.1', () => {
            resolve(socket.address().address);
            socket.close();
        });
    });

    for (const [name, addresses] of Object.entries(networkInterfaces()))
        if (addresses?.some((a) => a.address === localAddress)) return name;

    return localAddress;
}

export async function sendBotPing(
    tokenProvider: () => Promise<string>,
    observability: ObservabilityHelper,
    data: {
        botName: string;
        event:
            | 'bot.starting'
            | 'bot.stopping'
            | typeof EventType.botReconnecting;
        timestamp: number;
    }
) {
    const endpoint = 'telegram-bot/sendMessage';
    observability.emitter.emit(EventType.requestStart, {
        traceId: observability.traceId,
        endpoint
    });

    try {
        const token = (await tokenProvider()).trim();

        for (let attempt = 0; ; attempt++) {
            try {
                const networkInterface = await getActiveInterfaceName().catch(
                    () => 'unknown'
                );
                const response = await fetch(
                    `https://api.telegram.org/bot${token}/sendMessage`,
                    {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            chat_id: SpecificUsers.chz,
                            text: `${data.event.split('.').at(-1)}, now on ${networkInterface}`
                        }),
                        keepalive: false,
                        signal: AbortSignal.timeout(15_000)
                    }
                );

                if (!response.ok)
                    throw new Error(
                        `${response.status} ${await response.text()}`
                    );

                break;
            } catch (error) {
                if (attempt >= RETRY_DELAYS_SECONDS.length) throw error;
                await setTimeout(RETRY_DELAYS_SECONDS[attempt] * 1000);
            }
        }
    } catch (error) {
        // Don't pass `error` as the cause: Bun puts the request URL (which holds the bot token)
        // on fetch errors as `path`, and the error log writes out every field of a cause.
        emitError(
            observability,
            `Failed to call ${endpoint}: ${(error as Error).message}`
        );
    } finally {
        observability.emitter.emit(EventType.requestEnd, {
            traceId: observability.traceId,
            endpoint
        });
    }
}
