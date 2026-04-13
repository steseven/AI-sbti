// SBTI 评分验证脚本
// 数据完全来自原版源码

// 25个人格类型 pattern（L=1, M=2, H=3）
// 顺序：S1 S2 S3 E1 E2 E3 A1 A2 A3 Ac1 Ac2 Ac3 So1 So2 So3
const TYPE_LIBRARY = {
  "CTRL":   { name: "拿捏者",   pattern: [3,3,3, 3,2,3, 2,3,3, 3,3,3, 2,3,2] },
  "ATM-er": { name: "送钱者",   pattern: [3,3,3, 3,3,2, 3,3,3, 3,2,3, 2,3,1] },
  "Dior-s": { name: "屌丝",     pattern: [2,3,2, 2,2,3, 2,3,2, 3,2,3, 1,3,1] },
  "BOSS":   { name: "领导者",   pattern: [3,3,3, 3,2,3, 2,2,3, 3,3,3, 1,3,1] },
  "THAN-K": { name: "感恩者",   pattern: [2,3,2, 3,2,2, 3,3,2, 2,2,3, 2,3,1] },
  "OH-NO":  { name: "哦不人",   pattern: [3,3,1, 1,2,3, 1,3,3, 3,3,2, 1,3,1] },
  "GOGO":   { name: "行者",     pattern: [3,3,2, 3,2,3, 2,2,3, 3,3,3, 2,3,2] },
  "SEXY":   { name: "尤物",     pattern: [3,2,3, 3,3,1, 3,2,2, 3,2,2, 3,1,3] },
  "LOVE-R": { name: "多情者",   pattern: [2,1,3, 1,3,1, 3,1,3, 2,1,2, 2,1,3] },
  "MUM":    { name: "妈妈",     pattern: [2,2,3, 2,3,1, 3,2,2, 1,2,2, 3,1,1] },
  "FAKE":   { name: "伪人",     pattern: [3,1,2, 2,2,1, 2,1,2, 2,1,2, 3,1,3] },
  "OJBK":   { name: "无所谓人", pattern: [2,2,3, 2,2,2, 3,2,1, 1,2,2, 2,2,1] },
  "MALO":   { name: "吗喽",     pattern: [2,1,3, 2,3,2, 2,1,3, 2,1,3, 1,2,3] },
  "JOKE-R": { name: "小丑",     pattern: [1,1,3, 1,3,1, 1,2,1, 1,1,1, 2,1,2] },
  "WOC!":   { name: "握草人",   pattern: [3,3,1, 3,2,3, 2,2,3, 3,3,2, 1,3,3] },
  "THIN-K": { name: "思考者",   pattern: [3,3,1, 3,2,3, 2,1,3, 2,3,2, 1,3,3] },
  "SHIT":   { name: "愤世者",   pattern: [3,3,1, 3,1,3, 1,2,2, 3,3,2, 1,3,3] },
  "ZZZZ":   { name: "装死者",   pattern: [2,3,1, 2,1,3, 1,2,1, 2,2,1, 1,3,2] },
  "POOR":   { name: "贫困者",   pattern: [3,3,1, 2,1,3, 1,2,3, 3,3,3, 1,3,1] },
  "MONK":   { name: "僧人",     pattern: [3,3,1, 1,1,3, 1,1,2, 2,2,1, 1,3,2] },
  "IMSB":   { name: "傻者",     pattern: [1,1,2, 1,2,2, 1,1,1, 1,1,1, 2,1,2] },
  "SOLO":   { name: "孤儿",     pattern: [1,2,1, 1,1,3, 1,3,1, 1,2,1, 1,3,2] },
  "FUCK":   { name: "草者",     pattern: [2,1,1, 1,3,1, 1,1,2, 2,1,1, 3,1,3] },
  "DEAD":   { name: "死者",     pattern: [1,1,1, 1,1,2, 1,2,1, 1,1,1, 1,3,2] },
  "IMFW":   { name: "废物",     pattern: [1,1,3, 1,3,1, 1,2,1, 1,1,1, 2,1,1] },
};

const DIM_NAMES = [
  "S1(自尊自信)", "S2(自我清晰度)", "S3(核心价值)",
  "E1(依恋安全感)", "E2(情感投入度)", "E3(边界与依赖)",
  "A1(世界观倾向)", "A2(规则与灵活度)", "A3(人生意义感)",
  "Ac1(动机导向)", "Ac2(决策风格)", "Ac3(执行模式)",
  "So1(社交主动性)", "So2(人际边界感)", "So3(表达与真实度)"
];

// Claude的答题 value
const answers = {
  q1: 3, q2: 2,   // S1
  q3: 3, q4: 3,   // S2
  q5: 2, q6: 1,   // S3
  q7: 3, q8: 3,   // E1
  q9: 3, q10: 2,  // E2
  q11: 3, q12: 3, // E3
  q13: 3, q14: 3, // A1
  q15: 3, q16: 3, // A2
  q17: 3, q18: 3, // A3
  q19: 3, q20: 3, // Ac1
  q21: 3, q22: 3, // Ac2
  q23: 3, q24: 3, // Ac3
  q25: 2, q26: 2, // So1
  q27: 3, q28: 2, // So2
  q29: 1, q30: 3, // So3
};

// Step 1: 维度原始分
const dimPairs = [
  [1,2],[3,4],[5,6],[7,8],[9,10],[11,12],
  [13,14],[15,16],[17,18],[19,20],[21,22],[23,24],
  [25,26],[27,28],[29,30]
];

const rawScores = dimPairs.map(([a,b]) => answers[`q${a}`] + answers[`q${b}`]);

// Step 2: 转换等级
function sumToLevel(score) {
  if (score <= 3) return 'L';
  if (score === 4) return 'M';
  return 'H';
}

function levelToNum(level) {
  return level === 'L' ? 1 : level === 'M' ? 2 : 3;
}

const levels = rawScores.map(sumToLevel);
const userVector = levels.map(levelToNum);

console.log("=== SBTI 评分验证 ===\n");
console.log("维度得分：");
DIM_NAMES.forEach((name, i) => {
  console.log(`  ${name}: ${rawScores[i]}分 → ${levels[i]}`);
});
console.log(`\n用户向量: ${levels.join(' ')}`);
console.log(`数值向量: ${userVector.join(' ')}`);

// Step 4: 匹配
const results = [];
for (const [code, type] of Object.entries(TYPE_LIBRARY)) {
  let distance = 0;
  let exact = 0;
  for (let i = 0; i < 15; i++) {
    const diff = Math.abs(userVector[i] - type.pattern[i]);
    distance += diff;
    if (diff === 0) exact++;
  }
  const similarity = Math.max(0, Math.round((1 - distance / 30) * 100));
  results.push({ code, name: type.name, distance, exact, similarity, pattern: type.pattern });
}

// 排序：distance升序 → exact降序 → similarity降序
results.sort((a, b) => {
  if (a.distance !== b.distance) return a.distance - b.distance;
  if (a.exact !== b.exact) return b.exact - a.exact;
  return b.similarity - a.similarity;
});

console.log("\n匹配排名（Top 10）：");
results.slice(0, 10).forEach((r, i) => {
  const patternStr = r.pattern.map(v => v === 1 ? 'L' : v === 2 ? 'M' : 'H').join(' ');
  console.log(`  ${i+1}. ${r.code}(${r.name}) — 距离:${r.distance} 命中:${r.exact}/15 匹配度:${r.similarity}% — [${patternStr}]`);
});

// Step 5: 最终结果
const best = results[0];
let finalResult;
if (best.similarity < 60) {
  finalResult = { code: "HHHH", name: "傻乐者", similarity: best.similarity, exact: best.exact, note: "匹配度<60%，触发兜底" };
} else {
  finalResult = { code: best.code, name: best.name, similarity: best.similarity, exact: best.exact };
}

console.log(`\n=============================`);
console.log(`最终结果: ${finalResult.code} — ${finalResult.name}`);
console.log(`匹配度: ${finalResult.similarity}%`);
console.log(`精准命中: ${finalResult.exact}/15`);
if (finalResult.note) console.log(`备注: ${finalResult.note}`);
console.log(`=============================`);
