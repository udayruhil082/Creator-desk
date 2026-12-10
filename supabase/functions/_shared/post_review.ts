// @ts-nocheck  Plain-JS style like analysis.ts.
// Campaign post review: a rule-based, free content analysis of one live Instagram post.
// Everything is judged against the SAME creator's own recent posts (up to 50), so a 20K-view reel
// from a 10K-follower creator and from a 1M-follower creator are not judged the same way.
// Instagram does not give apps the video itself, so this reads what the API does give:
// numbers, caption (hook, CTA, tags, hashtags, disclosure), posting time, format, and how long it has been live.

import { COLLAB_MARK, median } from "./analysis.ts";

const CTA = /\b(comment|dm|link in (my )?bio|shop( now)?|buy|order|use (my |the )?code|code\s*[:\-]?\s*[A-Z0-9]{3,}|swipe|save (this|it)|share (this|it|with)|tag (a|your)|click|tap|visit|download|sign ?up|book now|grab|check (it )?out|available (on|at)|get yours|try (it|this))\b|👇|🔗/i;
const CURIOUS = /\?|\b(pov|how|why|what|stop|secret|nobody|no one|mistake|tried|before|after|day \d|\d+ (days?|ways?|things|tips|reasons|steps)|you|your|finally|honest|truth|vs\.?|hack|don'?t|never|this is|watch)\b/i;
const GENERIC_TAGS = new Set(["viral", "trending", "explore", "explorepage", "fyp", "foryou", "foryoupage", "reels", "reel", "reelsinstagram", "instagood", "instagram", "trendingreels", "viralreels", "instadaily", "love", "like4like", "followforfollow"]);
const BLOCKS = [
  { id: "Late night", from: 0, to: 6, label: "late night (12–6 am)" },
  { id: "Morning", from: 6, to: 11, label: "morning (6–11 am)" },
  { id: "Afternoon", from: 11, to: 16, label: "afternoon (11 am–4 pm)" },
  { id: "Evening", from: 16, to: 20, label: "evening (4–8 pm)" },
  { id: "Night", from: 20, to: 24, label: "night (8 pm–12 am)" },
];

function fmt(p) {
  const t = String(p.media_type || ""), pt = String(p.media_product_type || "");
  if (pt === "REELS" || t === "VIDEO") return "Reel";
  if (t === "CAROUSEL_ALBUM") return "Carousel";
  return "Photo";
}
const n = (v) => (typeof v === "number" && isFinite(v) ? v : null);
const eng = (p) => (n(p.like_count) || 0) + (n(p.comments_count) || 0);
function istHour(ts) { const d = new Date(new Date(ts).getTime() + 330 * 60000); return isNaN(d) ? null : d.getUTCHours(); }
function istDay(ts) { const d = new Date(new Date(ts).getTime() + 330 * 60000); return isNaN(d) ? null : d.getUTCDay(); }
function blockOf(h) { return h == null ? null : BLOCKS.find((b) => h >= b.from && h < b.to); }
function x(v, base) { return v != null && base ? v / base : null; }
function pctTxt(r) { const d = Math.round((r - 1) * 100); return (d >= 0 ? "+" : "") + d + "%"; }
function short(v) {
  if (v == null) return "—";
  if (v >= 1e7) return (v / 1e7).toFixed(1).replace(/\.0$/, "") + " Cr";
  if (v >= 1e5) return (v / 1e5).toFixed(1).replace(/\.0$/, "") + "L";
  if (v >= 1e3) return (v / 1e3).toFixed(1).replace(/\.0$/, "") + "K";
  return String(Math.round(v));
}
function ratioScore(r) { return r == null ? null : r >= 1.5 ? 1 : r >= 1.2 ? 0.85 : r >= 1 ? 0.72 : r >= 0.8 ? 0.55 : r >= 0.6 ? 0.38 : 0.2; }

/** Review one campaign post. m = the post from Business Discovery, bd = the creator's discovery answer. */
export function reviewPost(m, bd, now = new Date()) {
  const media = (bd && bd.media && bd.media.data) || [];
  const followers = n(bd && bd.followers_count) || 0;
  const own = String((bd && bd.username) || "").toLowerCase();
  const others = media.filter((p) => p.permalink !== m.permalink && p.id !== m.id);
  const format = fmt(m);
  const sameFmt = others.filter((p) => fmt(p) === format);
  const base = sameFmt.length >= 4 ? sameFmt : others;
  const basis = base === sameFmt ? format + "s" : "posts";
  const organic = base.filter((p) => !COLLAB_MARK.test(String(p.caption || "")));
  const sponsoredBase = others.filter((p) => COLLAB_MARK.test(String(p.caption || "")));

  const views = n(m.view_count), likes = n(m.like_count), comments = n(m.comments_count), e = eng(m);
  const vMed = median(base.map((p) => n(p.view_count)).filter((v) => v > 0));
  const eMed = median(base.map(eng).filter((v) => v > 0));
  const cMed = median(base.map((p) => n(p.comments_count)).filter((v) => v != null));
  const vX = x(views, vMed), eX = x(e, eMed);
  const er = followers ? e / followers * 100 : null;
  const erMed = followers && eMed ? eMed / followers * 100 : null;
  const hoursLive = m.timestamp ? (now.getTime() - new Date(m.timestamp).getTime()) / 36e5 : null;

  const worked = [], fix = [], checks = [];
  const check = (k, label, state, note) => checks.push({ k, label, state, note });

  // 1. Performance against the creator's own normal
  let perf = null;
  const vs = ratioScore(vX), es = ratioScore(eX);
  if (vs != null || es != null) perf = vs != null && es != null ? vs * 0.6 + es * 0.4 : (vs ?? es);
  if (vX != null) {
    const t = `${short(views)} views vs this creator's usual ${short(vMed)} on ${basis} (${pctTxt(vX)})`;
    if (vX >= 1.2) worked.push(`Reach beat the creator's normal: ${t}.`);
    else if (vX < 0.8) fix.push(`Reach was below the creator's normal: ${t}. The first 3 seconds and the cover decide this. Re-check the opening shot before the next post.`);
    check("views", "Views vs creator's usual", vX >= 1.2 ? "good" : vX >= 0.8 ? "ok" : "bad", t);
  }
  if (eX != null) {
    const t = `${short(e)} likes + comments vs usual ${short(eMed)} (${pctTxt(eX)})`;
    if (eX >= 1.2) worked.push(`Audience reacted more than usual: ${t}.`);
    else if (eX < 0.8) fix.push(`Engagement was below the creator's normal: ${t}. Audiences engage less when a post feels like an ad. Let the creator tell it in their usual style.`);
    check("engagement", "Engagement vs creator's usual", eX >= 1.2 ? "good" : eX >= 0.8 ? "ok" : "bad", t);
  }
  if (views && followers) {
    const r = views / followers;
    check("reach", "Reach beyond followers", r >= 1 ? "good" : r >= 0.3 ? "ok" : "bad",
      r >= 1 ? `${r.toFixed(1)}x the follower count: Instagram pushed it to non-followers.` : `Views equal ${Math.round(r * 100)}% of followers.`);
    if (r >= 1) worked.push(`It travelled beyond the creator's followers (${r.toFixed(1)}x their follower count in views).`);
  }
  if (comments != null && likes) {
    const cr = comments / likes * 100;
    const crBase = median(base.filter((p) => n(p.like_count)).map((p) => (n(p.comments_count) || 0) / p.like_count * 100));
    const good = crBase ? cr >= crBase * 1.2 : cr >= 3;
    check("conversation", "Conversation (comments per 100 likes)", good ? "good" : crBase && cr < crBase * 0.7 ? "bad" : "ok",
      `${cr.toFixed(1)} comments per 100 likes` + (crBase ? `, usual ${crBase.toFixed(1)}` : ""));
    if (crBase && cr < crBase * 0.7) fix.push("Fewer people commented than usual. End with a question or a comment-to-get-link prompt (e.g. “Comment GLOW for the link”), which also boosts reach.");
  }
  if (sponsoredBase.length >= 2 && organic.length >= 3) {
    const sMed = median(sponsoredBase.map(eng)), oMed = median(organic.map(eng));
    if (sMed && oMed) {
      const drop = sMed / oMed;
      if (drop < 0.85) check("sponsored", "Usual sponsored-post dip", e >= sMed ? "good" : "ok",
        `This creator's paid posts usually get ${Math.round((1 - drop) * 100)}% less engagement than their own content. This post ${e >= sMed ? "beat" : "fell below"} their usual paid-post level.`);
    }
  }

  // 2. Caption: hook, CTA, tags, hashtags
  const cap = String(m.caption || "").trim();
  const first = (cap.split(/\n/).find((l) => l.trim()) || "").trim();
  const hookText = first.replace(/[#@][\w.]+/g, "").trim();
  let content = 0, contentMax = 0;
  contentMax += 3;
  if (!cap) { check("hook", "Caption hook", "bad", "No caption."); fix.push("There was no caption. Add a one-line hook that names the viewer's problem, plus a call to action."); }
  else if (!hookText || hookText.length < 4) { check("hook", "Caption hook", "bad", "First line is only hashtags, tags or emoji."); fix.push("The caption opens with tags or emoji. Lead with a one-line hook that names the problem the product solves; tags go at the end."); }
  else if (hookText.length > 125) { content += 1; check("hook", "Caption hook", "ok", `First line is ${hookText.length} characters; Instagram cuts it off at about 125, so the point is hidden behind “more”.`); fix.push("Keep the first caption line under ~125 characters so the hook shows without tapping “more”."); }
  else if (CURIOUS.test(hookText)) { content += 3; check("hook", "Caption hook", "good", `“${hookText.slice(0, 90)}”: short and creates curiosity.`); worked.push("The caption opens with a short, curiosity-led hook."); }
  else { content += 2; check("hook", "Caption hook", "ok", `“${hookText.slice(0, 90)}”: readable, but it doesn't ask a question or name a problem.`); fix.push("Make the first line a question or a pain point (“Tan lines ruining your sleeveless plans?”) instead of a statement."); }

  contentMax += 2;
  if (CTA.test(cap)) { content += 2; check("cta", "Call to action", "good", "Tells viewers what to do next."); }
  else { check("cta", "Call to action", "bad", "No call to action found."); fix.push("Add one clear call to action at the end: a discount code, “link in bio”, or “comment for the link”."); }

  contentMax += 2;
  const mentions = [...new Set((cap.match(/@[A-Za-z0-9._]+/g) || []).map((t) => t.slice(1).toLowerCase().replace(/\.$/, "")).filter((t) => t !== own))];
  if (mentions.length) { content += 2; check("tag", "Brand tagged", "good", "Mentions @" + mentions.slice(0, 3).join(", @") + "."); }
  else { check("tag", "Brand tagged", "bad", "No @brand mention in the caption."); fix.push("Tag the brand in the caption and invite it as a Collab post, so the post shows on both profiles."); }

  contentMax += 2;
  const tags = (cap.match(/#[\p{L}\p{N}_]+/gu) || []).map((t) => t.slice(1).toLowerCase());
  const generic = tags.filter((t) => GENERIC_TAGS.has(t));
  if (!tags.length) { content += 1; check("hashtags", "Hashtags", "ok", "None used. Fine for reach on Reels, but 3–5 niche tags help search."); }
  else if (tags.length > 15) { check("hashtags", "Hashtags", "bad", `${tags.length} hashtags; that reads as spam.`); fix.push(`Cut hashtags from ${tags.length} to 3–5 specific ones (product, problem, city or niche).`); }
  else if (generic.length >= Math.max(2, tags.length / 2)) { content += 1; check("hashtags", "Hashtags", "ok", `Mostly generic tags (#${generic.slice(0, 3).join(", #")}) that don't help discovery.`); fix.push("Swap generic tags like #viral #explore for niche ones people actually search (#detan, #summerskincare, #delhifashion)."); }
  else { content += 2; check("hashtags", "Hashtags", "good", `${tags.length} hashtags, mostly specific.`); }

  // 3. Disclosure (ASCI guidelines in India)
  let disclosure = 1;
  if (COLLAB_MARK.test(cap)) check("disclosure", "Ad disclosure (ASCI)", "good", "Marked as an ad/collab in the caption.");
  else { disclosure = 0.5; check("disclosure", "Ad disclosure (ASCI)", "ok", "No #ad / #collab in the caption. Fine if Instagram's “Paid partnership” label was used (apps can't see that label), otherwise add it: ASCI requires paid posts to be disclosed."); }

  // 4. Timing and format, from the creator's own history
  let timing = 0.6;
  const h = m.timestamp ? istHour(m.timestamp) : null, blk = blockOf(h);
  const byBlock = {};
  others.forEach((p) => { const b = blockOf(p.timestamp ? istHour(p.timestamp) : null); if (!b) return; (byBlock[b.id] = byBlock[b.id] || []).push(eng(p)); });
  const ranked = Object.keys(byBlock).filter((k) => byBlock[k].length >= 3).map((k) => ({ k, med: median(byBlock[k]) })).sort((a, b) => b.med - a.med);
  if (blk && ranked.length >= 2) {
    const best = ranked[0], mine = ranked.find((r) => r.k === blk.id);
    if (best.k === blk.id) { timing = 1; check("time", "Posting time", "good", `Posted in the ${blk.label} IST, this creator's best slot.`); worked.push(`Posted in the creator's best time slot (${blk.label} IST).`); }
    else if (mine && best.med > mine.med * 1.15) {
      timing = 0.4; const lab = BLOCKS.find((b) => b.id === best.k).label;
      check("time", "Posting time", "ok", `Posted in the ${blk.label} IST; this creator's ${lab} posts get ${pctTxt(best.med / mine.med)} more engagement.`);
      fix.push(`Schedule this creator's next post in the ${lab} IST: their posts there get ${pctTxt(best.med / mine.med)} more engagement.`);
    } else check("time", "Posting time", "ok", `Posted in the ${blk.label} IST; no clearly better slot for this creator.`);
  } else if (blk) check("time", "Posting time", "na", `Posted in the ${blk.label} IST. Not enough history to compare slots.`);
  const day = m.timestamp ? istDay(m.timestamp) : null;

  const fmtMed = {};
  others.forEach((p) => { const f = fmt(p); const v = n(p.view_count) || null; (fmtMed[f] = fmtMed[f] || { v: [], e: [] }); if (v) fmtMed[f].v.push(v); fmtMed[f].e.push(eng(p)); });
  const fRank = Object.keys(fmtMed).filter((f) => fmtMed[f].e.length >= 3).map((f) => ({ f, e: median(fmtMed[f].e) })).sort((a, b) => b.e - a.e);
  if (fRank.length >= 2) {
    const best = fRank[0], mineF = fRank.find((r) => r.f === format);
    if (best.f === format) check("format", "Format", "good", `${format} is this creator's strongest format.`);
    else if (mineF && best.e > mineF.e * 1.25) { check("format", "Format", "bad", `${best.f}s get ${pctTxt(best.e / mineF.e)} more engagement than ${format}s on this account.`); fix.push(`Book a ${best.f} next time: on this account ${best.f}s get ${pctTxt(best.e / mineF.e)} more engagement than ${format}s.`); }
    else check("format", "Format", "ok", `${format}: close to this creator's other formats.`);
  }

  // 5. Freshness: numbers in the first two days are not final
  let early = false;
  if (hoursLive != null && hoursLive < 48) { early = true; check("age", "Time live", "na", `Live for ${Math.max(1, Math.round(hoursLive))} hours. Reels keep growing for 2–3 days, so refresh after that for final numbers.`); }

  // Score: performance 55, content 25, timing 10, disclosure 10
  const contentScore = contentMax ? content / contentMax : 0.5;
  const score = Math.round(((perf ?? 0.55) * 55) + contentScore * 25 + timing * 10 + disclosure * 10);
  const grade = score >= 80 ? "Strong" : score >= 65 ? "Good" : score >= 50 ? "Average" : "Weak";
  const lead = vX != null ? `${pctTxt(vX)} views vs the creator's usual` : eX != null ? `${pctTxt(eX)} engagement vs the creator's usual` : "Not enough history to compare";
  const summary = `${grade} post (${score}/100). ${lead}; ${worked.length} thing${worked.length === 1 ? "" : "s"} worked, ${fix.length} to improve.` + (early ? " Early numbers." : "");

  return {
    v: 1, at: now.toISOString(), score, grade, summary, early,
    format, basis, compared: base.length, followers,
    perf: { views, viewsUsual: vMed, viewsX: vX, eng: e, engUsual: eMed, engX: eX, er, erUsual: erMed, commentsUsual: cMed },
    posted: m.timestamp || null, slot: blk ? blk.id : null, weekday: day,
    hook: hookText.slice(0, 160), hashtags: tags.length, mentions,
    worked: worked.slice(0, 6), fix: fix.slice(0, 7), checks,
  };
}
