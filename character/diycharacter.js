import { lib, game, ui, get, ai, _status } from "../lib/utils.js";

const character = {
    shen_wuxingshi: {
        name: '五行使',
        hp: 4,
        maxHp: 4,
        sex: 'male',
        group: 'shen',
        skills: ['shen_wuxing'],
        img: 'extension/民间卡牌/image/character/shen_wuxingshi.jpg',
    },
    diy_wuqi_master: {
        name: '武器大师',
        hp: 4,
        maxHp: 4,
        sex: 'male',
        group: 'qun',
        skills: ['diy_use_wuqi', 'diy_wuqi_sha'],
        img: 'extension/民间卡牌/image/character/diy_wuqi_master.jpg',
    },
};

const skill = {
    shen_wuxing: {
        // 描述是「当你使用杀时转换属性」：应在 shaBegin 改这张杀的 nature，
        // 而不是主动技「弃掉杀再造一张属性杀」（那是换牌，不是使用时转换）。
        trigger: { player: 'shaBegin' },
        filter: function (event, player) {
            return event.card && event.card.name == 'sha';
        },
        async content(event, trigger, player) {
            const { control } = await player.chooseControl('金', '木', '水', '火', '土')
                .set('prompt', '五行转化：选择一种属性').forResult();
            if (!control) return;
            const natureMap = { '金': 'metal', '木': 'wood', '水': 'water', '火': 'flare', '土': 'earth' };
            // 官方范例（card/extra.js:1352）即在使用时改 event.card.nature
            trigger.card.nature = natureMap[control];
        },
        mod: {
            cardUsable(card, player, num) {
                if (card.name == 'sha' && card.nature && ['metal', 'wood', 'water', 'flare', 'earth'].includes(card.nature)) {
                    return Infinity;
                }
            },
        },
        ai: {
            order: 10,
            result: {
                player: (player, target) => {
                    return 1;
                },
            },
        },
    },
    //测试技能：从18张武器中选择装备
    diy_use_wuqi: {
        audio: 2,
        enable: 'phaseUse',
        direct: true,
        usable: 1,
        filter: function (event, player) {
            // 武器大师依赖 DIY武器 模块；未加载武器卡时不可用
            return !!lib.card.diy_dao;
        },
        content: async function (event, trigger, player) {
            const weapons = ['diy_dao', 'diy_qiang', 'diy_jian', 'diy_ji', 'diy_fu', 'diy_yue', 'diy_gou', 'diy_cha', 'diy_bian', 'diy_jian2', 'diy_chui', 'diy_zhua', 'diy_tang', 'diy_gun', 'diy_shuo', 'diy_bang', 'diy_guai', 'diy_liuxingchui'];
            const getRandomSuit = () => ['heart', 'diamond', 'club', 'spade'][Math.floor(Math.random() * 4)];
            const vlist = weapons.map(i => {
                const info = lib.card[i] || {};
                return [info.suit || getRandomSuit(), info.number || Math.ceil(Math.random() * 13), i];
            });
            const result = await player.chooseButton(['选择武器', [vlist, 'vcard']], true).forResult();
            if (!result || !result.bool || !result.links || !result.links.length) return;
			const card = game.createCard(result.links[0][2], result.links[0][0], result.links[0][1]);
            await player.equip(card);
        },
        ai: { order: 10, result: { player: 1 } }
    },
    diy_wuqi_sha: {
        audio: 2,
        enable: ['chooseToUse'],
        filter: (event, player) => {
            return player.getEquips(1).length > 0;
        },
        filterCard(card, player) {
            return get.type(card) == 'equip' && get.subtype(card) == 'equip1';
        },
        position: 'e',
        viewAs: { name: 'sha', nodistance: true },
        viewAsFilter(player) {
            return player.getEquips(1).length > 0;
        },
        prompt: '将装备区里的一张武器当杀使用（无距离限制）',
        check(card) {
            return 6 - get.value(card);
        },
        ai: {
            order: 10,
            respondSha: true,
            skillTagFilter(player) {
                return player.getEquips(1).length > 0;
            },
            effect: {
                target(card, player, target, current) {
                    if (get.tag(card, 'damage')) return [1, 0.5];
                }
            }
        }
    },
};

const translate = {
    shen_wuxingshi: '五行使',
    shen_wuxingshi_prefix: '五行',
    shen_wuxing: '五行',
    shen_wuxing_info: '出牌阶段，当你使用【杀】时，你可以选择将此【杀】的属性转换为金、木、水、火、土中的任意一种。锁定技，属性【杀】无使用次数限制。',
    diy_wuqi_master: '武器大师',
    diy_use_wuqi: '化器',
    diy_use_wuqi_info: '出牌阶段限一次，你可以选择一把武器并装备。',
    diy_wuqi_sha: '投掷',
    diy_wuqi_sha_info: '出牌阶段，你可以将装备区里的武器视为一张杀',
};

game.import("character", function () {
    return {
        name: "diycharacter",
        character,
        skill,
        translate,
    };
});
