// Match the unversioned production URL from the Quests campaign registry.
// The title, host name and description can change while the link stays the same.
const invitation = "https://invite.thequestsapp.com/q/fYXbBsjs";

export function dryTogetherContent(usesPhoneClaim) {
  const styles = `:root { --navy:#00416b; --blue:#005487; --ink:#283b45; --sky:#e6f3fa; }
.field-icon, .page:has(.quest-cover) .wordmark { display:none; }
.page { padding-block:max(16px,env(safe-area-inset-top)) max(22px,env(safe-area-inset-bottom)); }
.intro { position:absolute; width:1px; height:1px; clip-path:inset(50%); overflow:hidden; margin:0; }
.intro, .reveal, .quest-card, .join-panel, .open-app { animation:none; }
.reveal { margin:0; }
.quest-card { border-radius:26px; background:#fff; color:var(--navy); box-shadow:none; }
.quest-cover { height:auto; }
.quest-cover img { height:auto; aspect-ratio:1408/736; object-fit:contain; }
.quest-content { padding:0 18px 18px; }
.quest-content .medallion, .pills, .check-in-rule, .quest-card:has(.quest-cover) .host { display:none; }
.quest-title { color:var(--navy); margin:12px 0 0; font-size:39px; line-height:1.08; letter-spacing:0; }
.campaign-dates { color:var(--blue); font-weight:700; font-size:14px; line-height:1.5; margin-top:4px; }
.quest-description { color:var(--ink); font-size:16px; line-height:1.45; text-wrap:balance; margin-top:7px; max-width:350px; }
.impact { order:1; display:flex; align-items:center; justify-content:center; text-align:left; gap:12px; color:var(--navy); background:var(--sky); font-size:15px; line-height:1.45; padding:12px 16px; margin:15px -5px -5px; border-radius:16px; }
.impact .heart { flex:none; color:var(--blue); }
.impact p, .health-note, .support p, .privacy { text-wrap:pretty; }
.keep { white-space:nowrap; }
.health-note { color:var(--ink); font-size:15px; line-height:1.48; margin:18px 6px 0; }
.health-note strong { color:var(--navy); }
.join-panel { margin-top:16px; padding:0; }
.join-button { background:var(--navy); }
.join-button:disabled { color:var(--navy); background:#d2e4ef; }
.phone-number-field { border:1px solid #778b96; }
.phone-input::placeholder { color:#5e6970; }
.phone-number-field:focus-within { border-color:var(--blue); box-shadow:0 0 0 3px #238dc140; }
.privacy, footer { color:#545959; font-size:12px; line-height:1.5; text-wrap:balance; }
.privacy + .privacy { margin-top:6px; }
.open-app, .guide { min-height:44px; padding:10px 0; text-underline-offset:4px; color:var(--blue); font:700 15px/1.45 Manrope,sans-serif; }
.open-app { margin:4px auto 0; }
.guide { display:inline-flex; align-items:center; gap:7px; margin-top:3px; }
.guide svg { flex:none; }
a:focus-visible, button:focus-visible { outline:2px solid var(--blue); outline-offset:4px; }
.support { color:var(--ink); font:400 15px/1.55 Manrope,sans-serif; padding:17px 6px 0; margin-top:14px; border-top:1px solid #ccd1cf; }
.support h2 { color:var(--navy); font:400 29px/1.2 "Instrument Serif",Georgia,serif; margin-bottom:6px; }
@media (max-width:839.98px) { .support > div + div { margin-top:18px; } }footer { padding-top:14px; }
@media (max-width:360px) {
  .quest-content { padding:0 13px 13px; }
  .impact { padding:12px; gap:9px; }
  .impact .heart { width:20px; }
}
@media (min-width:840px) {
  .page { width:min(calc(100% - 72px),930px); padding-block:max(36px,5vh) 24px; justify-content:center; }
  .reveal { display:grid; grid-template-columns:1fr 1fr; grid-template-rows:auto auto; align-content:center; column-gap:clamp(30px,4vw,60px); }
  .quest-stage { grid-row:1/3; grid-column:1; }
  .quest-content { padding:0 24px 24px; }
  .quest-title { margin-top:20px; font-size:46px; }
  .quest-description { margin-top:10px; font-size:17px; }
  .impact { margin-top:22px; padding:16px 18px; font-size:16px; }
  .health-note { align-self:end; margin:0; font-size:16px; line-height:1.55; }
  .health-note strong { display:block; font:400 34px/1.15 "Instrument Serif",Georgia,serif; margin-bottom:10px; }
  .join-panel { align-self:start; margin-top:24px; }
  .support { display:grid; grid-template-columns:1fr 1fr; gap:clamp(30px,4vw,60px); margin-top:30px; padding:22px 0 0; }
  .guide { margin-top:0; }
  footer { padding-top:28px; }
}`;
  const safety = `<p class="health-note"><strong>Before you start.</strong> If you’ve been drinking heavily for a long time, talk with a healthcare professional before you stop. Alcohol withdrawal can be life-threatening. Get medical help right away for symptoms like shaking. Call 911 for a seizure or sudden or severe confusion.</p>`;
  const dates = `<p class="campaign-dates">January 1 to 31, 2027</p>
          <div class="impact"><svg aria-hidden="true" class="heart" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.25 5.4a5.1 5.1 0 0 0-7.24 0L12 6.42 11 5.4a5.12 5.12 0 0 0-7.26 7.23L12 20.8l8.25-8.17a5.1 5.1 0 0 0 0-7.23Z"/></svg><p>Quests donates <strong>$1</strong> to Faces &amp; Voices of Recovery for each person who joins, <span class="keep">up to <strong>$10,000</strong></span>.</p></div>`;
  const support = `<section class="support" id="about" aria-label="Taking part">
  <div>
    <h2>How to join</h2>
    <p>${usesPhoneClaim ? "Join for free with your phone number. Download Quests and sign in with the same number." : "Open this invitation on your phone to join in Quests."}</p>
  </div>
  <div>
    <h2>In the challenge</h2>
    <p>Check in on Quests each alcohol-free day. You can cheer each other on, and sharing your story is optional.</p>
    <a href="https://thequestsapp.com/blog/alcohol-free-january-2027" class="guide">Read the full challenge guide <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></a>
  </div>
</section>`;
  return { styles, safety, dates, support };
}

export function dryTogetherFor(universalLink, presentation, usesPhoneClaim) {
  if (!invitation || invitation !== universalLink ||
      presentation.availability !== 'joinable' ||
      presentation.privacyLevel !== 'COMMUNITY') return null;
  const content = dryTogetherContent(usesPhoneClaim);
  // Use the public guide cover after the existing share and media checks.
  // The title and description follow the requested presentation revision.
  if (!presentation.coverImageUrl) return content;
  return {
    ...content,
    social: {
      title: `${presentation.title} with ${presentation.hostDisplayName}`,
      description: presentation.shortDescription,
      imageUrl: "https://thequestsapp.com/blog/resources/dry-together/Dry-Together-cover.png",
      imageWidth: 1408,
      imageHeight: 736,
      imageAlt: "Faces & Voices of Recovery and Quests",
    },
  };
}
