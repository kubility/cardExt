import { lib, game, ui, get, ai, _status } from "../lib/utils.js";

const card = {
    diy_nvwuduzuyao: {
        audio: true,
        fullskin: true,
        type: 'delay',
        modTarget(card, player, target) {
            return lib.filter.judge(card, player, target);
        },
        enable(card, player) {
            return player.canAddJudge(card);
        },
        filterTarget(card, player, target) {
            return lib.filter.judge(card, player, target) && player == target;
        },
        selectTarget: [-1, -1],
        toself: true,
        judge(card) {
            const judgeNumber = get.number(card);
            const judgeSuit = get.suit(card);
            if (judgeNumber === 1) {
                return -1; //点数A：立即阵亡
            }
            if (judgeNumber === 13) {
                return 2; //点数K：回复至体力上限并补满手牌
            }
            if (judgeSuit === 'spade' && judgeNumber === 7) {
                return 1; //黑桃7：回复1点体力
            }
            return 3; //其他：失去1点体力并弃置所有手牌
        },
        async effect(event, trigger, player, result) {
            const { card } = event;
            const judgeResult = result.judge;
            if (judgeResult === -1) {
                await player.die();
                return;
            }
            if (judgeResult === 2) {
                const recoverAmount = player.maxHp - player.hp;
                if (recoverAmount > 0) {
                    await player.recover(recoverAmount);
                }
                const drawCount = player.maxHp - player.num('h');
                if (drawCount > 0) {
                    await player.draw(drawCount);
                }
            }
            else if (judgeResult === 1) {
                if (player.hp < player.maxHp) {
                    await player.recover();
                } else {
                    await player.draw();
                }
            }
            else if (judgeResult === 3) {
                await player.loseHp();
                const cards = player.getCards('h');
                if (cards.length) {
                    await player.discard(cards);
                }
            }
            await player.addJudgeNext(card);
        },
        async cancel(event, trigger, player) {
            await player.addJudgeNext(event.card);
        },
        ai: {
            basic: {
                order: 1,
                useful: 1,
                value: 4,
            },
            tag: {
                recover: 1,
                damage: 1,
            },
        },
    },
};

const translate = {
    diy_nvwuduzuyao: '女巫的毒药',
    diy_nvwuduzuyao_info: '出牌阶段，对自己使用。若判定牌点数为A，你立即阵亡；若为K，你回复至体力上限并将手牌补至体力上限；若花色为黑桃7，你回复1点体力（体力已满则改为摸一张牌）；其他情况，你失去1点体力并弃置所有手牌。将之移动到下家的判定区里。',
};

const cardNames = [];

const list = [
    ['spade', 7, 'diy_nvwuduzuyao'], //这里固定花色和点数 再灵活就不能这么写了
    ['spade', 7, 'diy_nvwuduzuyao'],
    ['spade', 7, 'diy_nvwuduzuyao'],
    ['spade', 7, 'diy_nvwuduzuyao'],
    ['spade', 7, 'diy_nvwuduzuyao'],
];

const suits = ['heart', 'diamond', 'club', 'spade'];
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

for (const name of cardNames) {
    const count = Math.floor(Math.random() * 5) + 1;
    for (let i = 0; i < count; i++) {
        const suit = suits[Math.floor(Math.random() * 4)];
        const number = numbers[Math.floor(Math.random() * 13)];
        const item = [suit, number, name];
        list.push(item);
    }
}

for (let i in card) {
    if (!card[i].cardimage) {
        card[i].image = "ext:民间卡牌/image/card/diytrick/" + i + ".png";
    }
}

game.import("card", function () {
    return {
        name: "diytrick",
        card,
        skill: {},
        translate,
        list,
    };
});
