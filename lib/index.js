import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "吉他调性和弦";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "guitar_chord",
    description: "吉他调性和弦：按参数返回乐器练习方案。",
    parameters: {"key":{"type":"string","description":"调性（C大调/G大调/D大调/A大调/E大调/F大调/Am小调/Em小调），默认C大调"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const key = a.key || "C大调";
  const rows = {
    "C大调": { chords: ["C", "Dm", "Em", "F", "G", "Am"], progression: "C-G-Am-F（万能进行）", tip: "先练 C→G→Am→F 转换，每天 20 分钟" },
    "G大调": { chords: ["G", "Am", "Bm", "C", "D", "Em"], progression: "G-D-Em-C", tip: "G 和弦按法对新手友好，多练 D→Em" },
    "D大调": { chords: ["D", "Em", "F#m", "G", "A", "Bm"], progression: "D-A-Bm-G", tip: "F#m 用食指横按，先练开放和弦" },
    "A大调": { chords: ["A", "Bm", "C#m", "D", "E", "F#m"], progression: "A-E-F#m-D", tip: "A 大调三和弦顺滑，适合弹唱" },
    "E大调": { chords: ["E", "F#m", "G#m", "A", "B", "C#m"], progression: "E-B-C#m-A", tip: "E 调开放和弦张力足，摇滚常用" },
    "F大调": { chords: ["F", "Gm", "Am", "Bb", "C", "Dm"], progression: "F-C-Dm-Bb", tip: "F 需要横按，新手先练 F→C" },
    "Am小调": { chords: ["Am", "Dm", "Em", "G", "C", "E"], progression: "Am-F-C-G（伤感向）", tip: "小调自带忧郁感，弹唱情歌常用" },
    "Em小调": { chords: ["Em", "G", "D", "A", "C", "B"], progression: "Em-C-G-D", tip: "Em 调指法简单，适合第一首完整弹唱" },
  };
  const r = rows[key] || rows["C大调"];
  return { output: { key, chords: r.chords, progression: r.progression, tip: r.tip, note: "练琴法则：慢速准确 > 快速错误；先右手分解和弦，再加左手转换；每天固定 30 分钟。" } };
})(args),
  }));
}

export { apply, inject, name };
