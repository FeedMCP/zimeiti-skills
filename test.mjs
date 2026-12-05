import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const SKILLS_DIR = new URL("./skills/", import.meta.url);
const skillDirs = readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

test("all 6 vertical skills have valid YAML frontmatter", () => {
  assert.equal(skillDirs.length, 6);
  for (const dir of skillDirs) {
    const text = readFileSync(new URL(`./skills/${dir}/SKILL.md`, import.meta.url), "utf8");
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    assert.ok(fm, `${dir}/SKILL.md missing frontmatter`);
    assert.match(fm[1], new RegExp(`^name:\\s*${dir}$`, "m"), `${dir} name must match directory`);
    assert.match(fm[1], /^description:\s*.{20,}/m, `${dir} description too short`);
  }
});

test("every FeedMCP endpoint ID referenced in all skills exists in live price catalog", async () => {
  const res = await fetch("https://api.feedmcp.com/v1/catalog/prices");
  assert.equal(res.status, 200);
  const catalog = await res.json();
  const validIds = new Set((catalog.endpoints || []).map((e) => e.id));
  assert.ok(validIds.size >= 150, `expected >= 150 live endpoints, got ${validIds.size}`);

  const epPattern = /\b(?:xiaohongshu|douyin|wechat_mp|wechat_channels|wechat|weibo|bilibili|zhihu|kuaishou|tiktok|youtube|instagram|x|reddit|linkedin|meta|google)\.[a-z0-9_.]+\b/g;
  const checked = new Set();

  for (const dir of skillDirs) {
    const text = readFileSync(new URL(`./skills/${dir}/SKILL.md`, import.meta.url), "utf8");
    for (const match of text.matchAll(epPattern)) {
      const id = match[0].replace(/\.+$/, "");
      if (id.endsWith(".*")) continue;
      checked.add(id);
      assert.ok(validIds.has(id), `Skill ${dir} references unknown FeedMCP endpoint: ${id}`);
    }
  }
  assert.ok(checked.size >= 25, `expected >= 25 unique verified endpoints, got ${checked.size}`);
});
