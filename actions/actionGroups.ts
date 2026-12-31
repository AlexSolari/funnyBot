import { CommandAction, IActionState } from 'chz-telegram-bot';
import { cardSearch } from './commands/cardSearch';
import { dispute } from './commands/dispute';
import { fang } from './commands/fang';
import { hello } from './commands/hello';
import { kamaz } from './commands/kamaz';
import { lotus } from './commands/lotus';
import { pizda } from './commands/pizda';
import { ponyav } from './commands/ponyav';
import { potuzhno } from './commands/potuzhno';
import { potuzhnoStats } from './commands/potuzhnoStats';
import { rating } from './commands/rating';
import { registration } from './commands/registration';
import { slon } from './commands/slon';
import { ternopil } from './commands/ternopil';
import { test } from './commands/test';
import { vitalii } from './commands/vitalii';
import { becker } from './scheduled/becker';
import { lowCount } from './scheduled/lowCount';
import { meta } from './scheduled/meta';
import { inlineCardSearch } from './inline/inline_cardSearch';
import { dvach } from './commands/dvach';
import { ru } from './commands/ru';
import { nameSave } from './commands/nameSave';
import { long } from './commands/long';
import { voice } from './commands/voice';
import { gpt } from './commands/gpt';
import { gptIsTrue } from './commands/gptIsTrue';
import { sadwhy } from './commands/sadwhy';
import { discussion } from './commands/discussion';
import { mtgrdle } from './scheduled/mtgrdle';
import { potuzhnoYearSummary } from './scheduled/potuzhnoYearSummary';
import { newsHelicopter } from './commands/newsHelicopter';
import { randomizer } from './commands/randomizer';
import { who } from './commands/who';
import { newGame } from './commands/newGame';
import { mtgrdleCapture } from './persistentCaptures/mtgrdleCapture';

const commands = [
    cardSearch,
    dispute,
    fang,
    hello,
    kamaz,
    lotus,
    pizda,
    ponyav,
    potuzhno,
    potuzhnoStats,
    rating,
    registration,
    slon,
    ternopil,
    vitalii,
    nameSave,
    long,
    voice,
    gpt,
    gptIsTrue,
    sadwhy,
    test,
    dvach,
    ru,
    discussion,
    newsHelicopter,
    randomizer,
    who,
    newGame
] as CommandAction<IActionState>[];

const persistentCaptures = [mtgrdleCapture];

export const testCommands = {
    commands,
    scheduled: [],
    inline: [inlineCardSearch],
    persistentCaptures
};

export const mtgCommands = {
    commands,
    scheduled: [meta, lowCount, mtgrdle, potuzhnoYearSummary],
    inline: [inlineCardSearch],
    persistentCaptures
};

export const genshinCommands = {
    commands,
    scheduled: [becker, potuzhnoYearSummary],
    inline: [],
    persistentCaptures: []
};
