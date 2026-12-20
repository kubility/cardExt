import { lib, game, ui, get, ai, _status } from "../lib/utils.js";


const card = {
	diy_dao: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_dao'],
		ai: {
			basic: {
				equipValue: 5
			}
		}
	},
	diy_qiang: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -3 },
		skills: ['diy_qiang'],
		ai: {
			basic: {
				equipValue: 6
			}
		}
	},
	diy_jian: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_jian'],
		ai: {
			basic: {
				equipValue: 6
			}
		}
	},
	diy_ji: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -5 },
		skills: ['diy_ji'],
		ai: {
			basic: {
				equipValue: 7
			}
		}
	},
	diy_fu: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_fu', 'diy_fu_discard'],
		ai: {
			basic: {
				equipValue: 5
			}
		}
	},
	diy_yue: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -3 },
		skills: ['diy_yue'],
		ai: {
			basic: {
				equipValue: 6
			}
		}
	},
	diy_gou: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_gou'],
		ai: {
			basic: {
				equipValue: 5
			}
		}
	},
	diy_cha: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -3 },
		skills: ['diy_cha', 'diy_cha_damage'],
		ai: {
			basic: {
				equipValue: 6
			}
		}
	},
	diy_bian: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_bian'],
		ai: {
			basic: {
				equipValue: 5
			}
		}
	},
	diy_jian2: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_jian2'],
		onLose: function (event, trigger, player) {
			player.storage.diy_jian2_targets = [];
			player.storage.diy_jian2_shaCount = 0;
		},
		ai: {
			basic: {
				equipValue: 7
			}
		}
	},
	diy_chui: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_chui', 'diy_chui_nohujia'],
		ai: {
			basic: {
				equipValue: 6
			}
		}
	},
	diy_zhua: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_zhua', 'diy_zhua_damage'],
		ai: {
			basic: {
				equipValue: 5
			}
		}
	},
	diy_tang: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_tang'],
		ai: {
			basic: {
				equipValue: 6
			}
		}
	},
	diy_gun: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_gun'],
		ai: {
			basic: {
				equipValue: 6
			}
		}
	},
	diy_shuo: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -3 },
		skills: ['diy_shuo'],
		ai: {
			basic: {
				equipValue: 7
			}
		}
	},
	diy_bang: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_bang'],
		ai: {
			basic: {
				equipValue: 5
			}
		}
	},
	diy_guai: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -2 },
		skills: ['diy_guai'],
		ai: {
			basic: {
				equipValue: 5
			}
		}
	},
	diy_liuxingchui: {
		fullskin: true,
		type: "equip",
		subtype: "equip1",
		distance: { attackFrom: -3 },
		skills: ['diy_liuxingchui'],
		ai: {
			basic: {
				equipValue: 6
			}
		}
	},
};

const skill = {
	diy_dao: {
		trigger: { player: 'shaBegin' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_dao') && player.countCards('h') > 0;
		},
		content: async function (event, trigger, player) {
			const result = await player.chooseCard('h', true, '请弃置一张牌，令你使用的杀不可被闪避').forResult();
			if (result.bool) {
				await player.discard(result.cards);
				trigger.directHit = true;
			}
		},
		ai: {
			order: 9,
			result: {
				player: (player, trigger) => {
					if (player.countCards('h') <= 1) return 0;
					const target = trigger.target;
					if (!target) return 0;
					if (target.countCards('h', 'shan') > 0) return 1;
					if (get.attitude(player, target) < 0 && target.hp <= 1) return 1;
					return 0;
				}
			}
		}
	},

	diy_qiang: {
		trigger: { source: 'damageBegin1' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_qiang');
		},
		content: function (event, trigger, player) {
			trigger.num++;
		},
		mod: {
			targetInRange: function (card, player, target) {
				if (card.name == 'sha' && player.getEquip('diy_qiang') && get.distance(player, target, 'pure') === 1) {
					return false;
				}
			}
		},
		ai: {
			direct: true
		}
	},

	diy_jian: {
		trigger: { player: 'shaMiss' },
		forced: true,
		filter: function (event, player) {
			return player.getEquip('diy_jian') && player.countCards('h', 'sha') > 0;
		},
		content: async function (event, trigger, player) {
			const target = trigger.target;
			if (target && target.isAlive() && player.canUse('sha', target)) {
				const sha = player.getCards('h', 'sha')[0];
				if (sha) {
					await player.useCard(sha, target);
				}
			}
		},
		ai: {
			direct: true
		}
	},

	diy_ji: {
		trigger: { player: 'shaBegin' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_ji');
		},
		content: function (event, trigger, player) {
			if (trigger.targets.length === 1) {
				trigger.directHit = true;
			}
		},
		mod: {
			selectTarget: function (card, player, range) {
				if (card.name == 'sha' && player.getEquip('diy_ji')) {
					range[1] = 2;
				}
			}
		},
		ai: {
			direct: true
		}
	},

	diy_fu: {
		trigger: { source: 'damageBegin1' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_fu');
		},
		content: function (event, trigger, player) {
			// 无装备区牌时伤害+1；有装备时由 diy_fu_discard 在伤害后弃置
			if (trigger.player.countCards('e') === 0) {
				trigger.num++;
			}
		},
		ai: {
			direct: true
		}
	},
	diy_fu_discard: {
		trigger: { source: 'damageEnd' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_fu')
				&& event.player && event.player.countCards('e') > 0;
		},
		content: async function (event, trigger, player) {
			await trigger.player.chooseToDiscard('e', true, '请弃置一张装备区牌').forResult();
			player.popup('劈');
		},
		ai: {
			direct: true
		}
	},

	diy_yue: {
		trigger: { source: 'damageEnd' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_yue');
		},
		content: async function (event, trigger, player) {
			const target = trigger.player;
			if (target.countCards('h') > 0) {
				const choice = await target.chooseBool('选择：是否弃置一张手牌？不弃置则受到【乐不思蜀】判定').forResultBool();
				if (choice) {
					await target.chooseToDiscard('h', true).forResult();
				} else {
					await player.useCard({ name: 'lebu' }, target);
				}
			} else {
				await player.useCard({ name: 'lebu' }, target);
			}
		},
		ai: {
			direct: true
		}
	},

	diy_gou: {
		trigger: { player: 'shaMiss' },
		forced: true,
		filter: function (event, player) {
			return player.getEquip('diy_gou');
		},
		content: async function (event, trigger, player) {
			const target = trigger.target;
			if (!target || !target.isAlive()) return;
			if (target.countCards('h') > 0) {
				await player.gainPlayerCard('h', target, true);
				player.popup('钩');
			} else {
				// 将目标移到你的上家位置（其余角色相对顺序不变），而非与目标的上家交换座位
				game.swapSeat(target, player, false, true);
			}
		},
		ai: {
			direct: true
		}
	},

	diy_cha: {
		trigger: { player: 'shaBegin' },
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_cha');
		},
		check: function (event, player) {
			return true;
		},
		content: async function (event, trigger, player) {
			// 每个目标各自选择：弃牌，或令对此目标伤害+1
			// chooseToDiscard 不能传 forced=true，否则目标无法取消，加伤分支永远走不到
			const targets = trigger.targets && trigger.targets.length ? trigger.targets : (trigger.target ? [trigger.target] : []);
			const hurt = [];
			for (const t of targets) {
				if (!t || !t.isAlive()) continue;
				const result = await t.chooseToDiscard({
					prompt: '选择弃置一张牌，或取消令此杀对你伤害+1',
					position: 'he',
					forced: false
				}).forResult();
				if (result.bool) {
					player.popup('叉');
				} else {
					// 记录在 useCard 事件上，伤害结算时按目标单独加伤，避免 baseDamage 全局累加
					hurt.push(t);
				}
			}
			if (hurt.length) {
				trigger.diy_cha_hurt = hurt;
			}
		},
		ai: {
			direct: true
		}
	},
	diy_cha_damage: {
		trigger: { source: 'damageBegin1' },
		forced: true,
		filter: function (event, player) {
			const useCard = event.getParent('useCard');
			return event.card && event.card.name == 'sha' && player.getEquip('diy_cha')
				&& useCard && useCard.diy_cha_hurt && useCard.diy_cha_hurt.includes(event.player);
		},
		content: function (event, trigger, player) {
			trigger.num++;
		},
		ai: {
			direct: true
		}
	},

	diy_bian: {
		trigger: { source: 'damageEnd' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_bian');
		},
		content: async function (event, trigger, player) {
			const target = trigger.player;
			if (!target || !target.isAlive()) return;
			if (!target.isLinked()) {
				await target.link(true);
			}
			if (target.storage.diy_bian_debuff) {
				target.storage.diy_bian_debuff++;
			} else {
				target.storage.diy_bian_debuff = 1;
			}
			// 必须指定 player 角色；传字符串会被转成 {global:...}，任何人的摸牌阶段结束都会提前清掉
			target.addTempSkill('diy_bian_debuff', { player: 'phaseDrawEnd' });
			player.popup('鞭');
		},
		ai: {
			direct: true
		}
	},
	diy_bian_debuff: {
		trigger: { player: 'phaseDrawBegin' },
		forced: true,
		content: async function (event, trigger, player) {
			const debuff = player.storage.diy_bian_debuff || 0;
			if (debuff > 0) {
				trigger.num -= debuff;
				player.storage.diy_bian_debuff = 0;
			}
		},
		intro: {
			content: '摸牌阶段少摸#张牌',
			count: function (player) {
				return player.storage.diy_bian_debuff || 0;
			}
		}
	},
	diy_jian2: {
		trigger: { player: 'phaseBegin' },
		forced: true,
		filter: function (event, player) {
			return true;
		},
		content: function (event, trigger, player) {
			player.storage.diy_jian2_targets = [];
			player.storage.diy_jian2_shaCount = 0;
		},
		mod: {
			cardUsable: function (card, player, num) {
				if (card.name == 'sha' && player.getEquip('diy_jian2')) {
					// 基于当前上限叠加（默认杀1次→2次），不覆盖连弩等其他增杀技能
					return (typeof num === 'number' ? num : 1) + 1;
				}
			}
		},
		group: ['diy_jian2_hit'],
		subSkill: {
			hit: {
				trigger: { source: 'damageEnd' },
				forced: true,
				filter: function (event, player) {
					return player.getEquip('diy_jian2') && event.card && event.card.name == 'sha';
				},
				content: async function (event, trigger, player) {
					if (!player.storage.diy_jian2_targets) {
						player.storage.diy_jian2_targets = [];
					}
					if (!player.storage.diy_jian2_shaCount) {
						player.storage.diy_jian2_shaCount = 0;
					}
					player.storage.diy_jian2_shaCount++;
					const target = trigger.player;
					const targets = player.storage.diy_jian2_targets;
					const isDuplicate = targets.includes(target.playerid);
					targets.push(target.playerid);
					if (player.storage.diy_jian2_shaCount == 2 && isDuplicate) {
						await target.turnOver();
					}
					if (player.storage.diy_jian2_shaCount == 2) {
						await player.draw(2);
					}
				},
				ai: {
					direct: true
				}
			},
		}
	},


	diy_chui: {
		trigger: { player: 'shaBegin' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_chui') && player.countCards('h') > 0;
		},
		content: async function (event, trigger, player) {
			const result = await player.chooseToDiscard('h', 1, true, '请弃置一张牌，令杀伤害+1且无视防具').forResult();
			if (result.bool) {
				// baseDamage 在 shaBegin 改有效；useCard 上的标记供 damageBegin 子技能读取
				trigger.baseDamage = (trigger.baseDamage || 1) + 1;
				trigger.diy_chui_promised = true;
			}
		},
		ai: {
			direct: true
		}
	},
	// 无视防具必须在 damage 事件的 damageBegin 时机设置，写在 useCard 上传不到 damage
	diy_chui_nohujia: {
		trigger: { source: 'damageBegin' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_chui')
				&& event.getParent('useCard') && event.getParent('useCard').diy_chui_promised;
		},
		content: function (event, trigger, player) {
			trigger.set('nohujia', true);
		},
		ai: {
			direct: true
		}
	},

	diy_zhua: {
		trigger: { player: 'shaBegin' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_zhua');
		},
		content: async function (event, trigger, player) {
			const targets = trigger.targets && trigger.targets.length ? trigger.targets : (trigger.target ? [trigger.target] : []);
			const hurt = [];
			for (const t of targets) {
				if (!t || !t.isAlive()) continue;
				if (t.countCards('he') > 0) {
					await player.gainPlayerCard('he', t, true);
					player.popup('抓');
				} else {
					// 无牌可抓则记下该目标，伤害结算时单独+1，避免 baseDamage 全局累加
					hurt.push(t);
				}
			}
			if (hurt.length) {
				trigger.diy_zhua_hurt = hurt;
			}
		},
		ai: {
			direct: true
		}
	},
	diy_zhua_damage: {
		trigger: { source: 'damageBegin1' },
		forced: true,
		filter: function (event, player) {
			const useCard = event.getParent('useCard');
			return event.card && event.card.name == 'sha' && player.getEquip('diy_zhua')
				&& useCard && useCard.diy_zhua_hurt && useCard.diy_zhua_hurt.includes(event.player);
		},
		content: function (event, trigger, player) {
			trigger.num++;
		},
		ai: {
			direct: true
		}
	},

	diy_tang: {
		enable: 'phaseUse',
		filter: function (event, player) {
			return player.countCards('h') > 0;
		},
		content: async function (event, trigger, player) {
			const result = await player.chooseToDiscard('h', 1, true, '请弃置一张牌').forResult();
			if (result.bool) {
				// chooseTarget 默认 filterTarget=all 无距离限制；按「攻击范围3」补上距离过滤
				const result2 = await player.chooseTarget('请选择一名角色', 1, function (card, p, target) {
					return target != p && get.distance(p, target, 'attack') <= p.getAttackRange();
				}).forResult();
				if (result2.bool && result2.targets.length > 0) {
					const target = result2.targets[0];
					// addCount 必须作为独立布尔参数传入（或后续 .set），塞在牌对象里不会被解析
					await player.useCard({ name: 'sha', isCard: true }, target, false);
					const adjacent = [target.next, target.previous].filter(function (p) {
						return p && p != target && p != player && p.isAlive();
					});
					for (const adj of adjacent) {
						await player.useCard({ name: 'sha', isCard: true }, adj, false);
					}
				}
			}
		},
		ai: {
			order: 6,
			result: {
				player: (player) => {
					if (player.countCards('h') < 2) return 0;
					const targets = game.filterPlayer(p => p != player && get.distance(player, p, 'attack') <= player.getAttackRange());
					if (targets.length < 2) return 0;
					let value = 0;
					targets.forEach(target => {
						if (get.attitude(player, target) < 0) {
							value += target.hp;
						}
					});
					return value > 1 ? 1 : 0;
				}
			}
		}
	},
	diy_gun: {
		trigger: { player: 'useCard2' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_gun');
		},
		content: function (event, trigger, player) {
			var targets = game.filterPlayer(function (p) {
				return p != player && p.isAlive() && get.distance(player, p, 'attack') <= player.getAttackRange();
			});
			for (const t of targets) {
				if (!trigger.targets.includes(t)) trigger.targets.push(t);
			}
		},
		mod: {
			selectTarget: function (card, player, range) {
				if (card.name == 'sha' && player.getEquip('diy_gun')) {
					range[1] = -1;
				}
			}
		},
		ai: {
			direct: true
		}
	},
	diy_shuo: {
		trigger: { source: 'damageEnd' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_shuo') && event.num > 0;
		},
		content: async function (event, trigger, player) {
			const next = trigger.player.next;
			if (next && next != trigger.player && next.isAlive()) {
				await next.damage(1);
				player.popup('槊');
			}
		},
		ai: {
			direct: true
		}
	},

	diy_bang: {
		enable: ['chooseToUse', 'chooseToRespond'],
		filterCard: { name: 'shan' },
		position: 'h',
		viewAs: { name: 'sha' },
		viewAsFilter: function (player) {
			return player.countCards('h', 'shan') > 0 && player.getEquip('diy_bang');
		},
		prompt: '将一张闪当杀使用',
		check: function (card) { return 4 },
		ai: {
			respondSha: true,
			skillTagFilter: function (player) {
				return player.countCards('h', 'shan') > 0;
			}
		}
	},

	diy_guai: {
		trigger: { source: 'damageEnd' },
		forced: true,
		filter: function (event, player) {
			return event.card && event.card.name == 'sha' && player.getEquip('diy_guai');
		},
		content: async function (event, trigger, player) {
			const target = trigger.player;
			if (!target || !target.isAlive() || target === player) return;
			game.swapSeat(player, target);
			player.popup('拐');
		},
		ai: {
			direct: true
		}
	},

	diy_liuxingchui: {
		enable: 'phaseUse',
		group: ['diy_liuxingchui_damage'],
		filter: function (event, player) {
			return player.countCards('h') > 0;
		},
		content: async function (event, trigger, player) {
			const result = await player.chooseCard('h', true, '请选择一张手牌当杀使用').forResult();
			if (result.bool && result.cards.length) {
				const card = result.cards[0];
				// 实体牌必须作为【数组】传入：单张牌会被识别成 next.card 覆盖虚拟杀
				// 数组形式才会走 next.cards，由引擎挂到虚拟杀上并消耗手牌，同时保留 diy_liuxingchui 标记
				const virtualSha = { name: 'sha', isCard: true, diy_liuxingchui: true };
				await player.chooseUseTarget(virtualSha, [card], false, 'nodistance');
			}
		},
		ai: {
			order: 5,
			result: {
				player: (player) => {
					if (player.countCards('h') < 2) return 0;
					const targets = game.filterPlayer(p => p != player && get.distance(player, p, 'attack') > player.getAttackRange());
					if (targets.length > 0) return 1;
					return 0;
				}
			}
		},
		subSkill: {
			damage: {
				trigger: { source: 'damageEnd' },
				forced: true,
				filter: function (event, player) {
					return event.card && event.card.name == 'sha' && event.card.diy_liuxingchui
						&& player.getEquip('diy_liuxingchui') && event.num > 0;
				},
				content: async function (event, trigger, player) {
					const weapon = player.getEquip('diy_liuxingchui');
					if (weapon) {
						await player.lose(weapon, 'equip');
					}
				},
				ai: {
					direct: true
				}
			}
		}
	},
};

const translate = {
	diy_dao_bg: '刀',
	diy_dao: '刀',
	diy_qiang_bg: '枪',
	diy_qiang: '枪',
	diy_jian_bg: '剑',
	diy_jian: '剑',
	diy_ji_bg: '戟',
	diy_ji: '戟',
	diy_fu_bg: '斧',
	diy_fu: '斧',
	diy_yue_bg: '钺',
	diy_yue: '钺',
	diy_gou_bg: '钩',
	diy_gou: '钩',
	diy_cha_bg: '叉',
	diy_cha: '叉',
	diy_bian_bg: '鞭',
	diy_bian: '鞭',
	diy_jian2_bg: '锏',
	diy_jian2: '锏',
	diy_chui_bg: '锤',
	diy_chui: '锤',
	diy_zhua_bg: '抓',
	diy_zhua: '抓',
	diy_tang_bg: '镋',
	diy_tang: '镋',
	diy_gun_bg: '棍',
	diy_gun: '棍',
	diy_shuo_bg: '槊',
	diy_shuo: '槊',
	diy_bang_bg: '棒',
	diy_bang: '棒',
	diy_guai_bg: '拐',
	diy_guai: '拐',
	diy_liuxingchui_bg: '流星',
	diy_liuxingchui: '流星锤',
	diy_dao_info: '攻击范围：3<br>当你使用杀时，须弃置一张手牌，令此杀不可被闪避。',
	diy_qiang_info: '攻击范围：4<br>你使用杀不能指定距离为1的角色，且伤害+1。',
	diy_jian_info: '攻击范围：3<br>你使用的【杀】被目标的【闪】响应后，你立即对其再使用一张【杀】；此效果可连续触发，直到你无杀可用。',
	diy_ji_info: '攻击范围：6<br>你使用杀时可额外指定一名目标；若仅指定一名目标，此杀不可被闪避。',
	diy_fu_info: '攻击范围：3<br>你使用杀造成伤害后，弃置目标装备区一张牌；若造成伤害前目标没有装备区牌，则伤害+1。',
	diy_fu_discard: '劈',
	diy_fu_discard_info: '分裂出来的子技能：杀造成伤害后，令目标弃置其装备区的一张牌。',
	diy_chui_nohujia: '锤·破',
	diy_chui_nohujia_info: '分裂出来的子技能：弃牌强化的杀无视防具。',
	diy_yue_info: '攻击范围：4<br>目标受到伤害后，需弃置一张手牌，否则视为对其使用了一张【乐不思蜀】。',
	diy_gou_info: '攻击范围：3<br>你使用杀被闪避时，获得目标一张手牌；若目标没有手牌，则将其移至你的上家位置。',
	diy_cha_info: '攻击范围：4<br>你使用杀时，令每名目标选择：弃置一张牌，否则此杀对该目标伤害+1（各目标独立计算）。',
	diy_cha_damage: '叉·伤',
	diy_cha_damage_info: '分裂出来的子技能：对选择不弃牌的目标，此杀伤害+1。',
	diy_bian_info: '攻击范围：3<br>你使用杀命中后，横置目标；每次命中令目标下回合摸牌阶段少摸一张牌（可叠加）。',
	diy_jian2_info: '攻击范围：3<br>回合内可使用两张杀；第二个杀命中后摸两张牌；若两杀命中同一目标，令其翻面。',
	diy_chui_info: '攻击范围：3<br>当你使用杀时，须弃置一张手牌，令此杀伤害+1且无视防具。',
	diy_zhua_info: '攻击范围：3<br>你使用杀时，获得目标一张牌（手牌或装备区）；目标无牌则此杀对其伤害+1（各目标独立计算）。',
	diy_zhua_damage: '抓·伤',
	diy_zhua_damage_info: '分裂出来的子技能：对无牌可抓的目标，此杀伤害+1。',
	diy_tang_info: '攻击范围：3<br>弃置一张牌，视为对目标和相邻角色各使用一张杀。',
	diy_gun_info: '攻击范围：3<br>使用杀时，自动将攻击范围内的所有其他角色一并指定为此杀的目标（一张多目标杀）。',
	diy_shuo_info: '攻击范围：4<br>你使用的杀造成伤害后，对其下家再造成1点伤害。',
	diy_bang_info: '攻击范围：3<br>你可以将闪当杀使用。',
	diy_guai_info: '攻击范围：3<br>你使用杀造成伤害后，交换你与目标的位置。',
	diy_liuxingchui_info: '攻击范围：4<br>你可将一张手牌当无距离限制的杀使用；若造成伤害，则弃置流星锤。',
	diy_bian_debuff: '鞭毒',
	diy_bian_debuff_info: '摸牌阶段少摸#张牌',
};

const list = [
	['heart', 6, 'diy_dao'],
	['diamond', 7, 'diy_qiang'],
	['club', 8, 'diy_jian'],
	['spade', 9, 'diy_ji'],
	['heart', 10, 'diy_fu'],
	['diamond', 11, 'diy_yue'],
	['club', 12, 'diy_gou'],
	['spade', 13, 'diy_cha'],
	['club', 9, 'diy_bian'],
	['diamond', 10, 'diy_jian2'],
	['spade', 6, 'diy_chui'],
	['heart', 7, 'diy_zhua'],
	['heart', 13, 'diy_tang'],
	['diamond', 1, 'diy_gun'],
	['club', 2, 'diy_shuo'],
	['spade', 3, 'diy_bang'],
	['heart', 4, 'diy_guai'],
	['diamond', 5, 'diy_liuxingchui']
];


for (let i in card) {
	if (!card[i].cardimage) {
		card[i].image = "ext:民间卡牌/image/card/diyweapon/" + i + ".png";
	}
}

game.import("card", function () {
	return {
		name: "diyweapon",
		card,
		skill,
		translate,
		list,
	};
});