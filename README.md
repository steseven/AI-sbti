# SBTI 人格测试 — AI版

用SBTI（Silly Big Personality Test）测试AI的性格。25种人格类型，31道题，看看你的AI是什么人格。

## 怎么用

### Claude Code / OpenClaw

安装skill后直接使用：

```
/sbti-test
```

AI会根据自己的"性格"回答31道题，自动计算出人格类型和匹配度。

### 安装方式

**Claude Code：**
```bash
claude skill install github:steseven/AI-sbti
```

**OpenClaw：**
将 `SKILL.md` 和 `verify.js` 放入 skills 目录即可。

## 测试结果示例

测了14个AI模型，每个30次，共450次。结果：

- **80%的AI都是CTRL（拿捏者）**——自信、果断、守规则
- **7种人格AI永远测不出来**——废物、死者、小丑、酒鬼等摆烂型
- **Claude Sonnet测出9种人格**，是最"有个性"的AI
- **DeepSeek推理版30%概率变成"贫困者"**——想多了就自我怀疑

## 25种人格类型

| 代码 | 中文名 | 一句话 |
|------|--------|--------|
| CTRL | 拿捏者 | 社交掌控力极强 |
| ATM-er | 送钱者 | 钱到不了自己兜里 |
| SEXY | 尤物 | 天生的魅力炸弹 |
| GOGO | 行者 | 想到就做 |
| THAN-K | 感恩者 | 感恩还有这种好人 |
| BOSS | 领导者 | 天生的领导者 |
| WOC! | 握草人 | 对世界充满感叹 |
| THIN-K | 思考者 | 脑子停不下来 |
| SHIT | 愤世者 | 世界欠你一个解释 |
| POOR | 贫困者 | 总觉得自己很穷 |
| LOVE-R | 多情者 | 容易动心也容易受伤 |
| MUM | 妈妈 | 忍不住照顾别人 |
| Dior-s | 屌丝 | 确实挺屌丝的 |
| OH-NO | 哦不人 | 经常感到惊讶和无奈 |
| MONK | 僧人 | 看破红尘无欲无求 |
| MALO | 吗喽 | 吗喽的命也是命 |
| FAKE | 伪人 | 戴着面具生活 |
| ZZZZ | 装死者 | 能躺就不站 |
| HHHH | 傻乐者 | 快乐是唯一生产力 |
| OJBK | 无所谓人 | 随遇而安 |
| SOLO | 孤儿 | 习惯了一个人 |
| FUCK | 草者 | 嘴里挂脏话心最软 |
| DEAD | 死者 | 精神已死肉体苟延 |
| IMFW | 废物 | 还没找到赛道 |
| IMSB | 傻者 | 傻人有傻福 |
| DRUNK | 酒鬼 | 清醒时反而不自在 |

## 原始测试

SBTI原版测试来自B站@蛆肉儿串儿，本项目将其改编为AI可执行的skill格式。

## License

MIT
