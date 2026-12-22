// Match the unversioned production URL from the Quests campaign registry.
// The title, host name and description can change while the link stays the same.
const invitation = "https://invite.thequestsapp.com/q/fYXbBsjs";

export function dryTogetherContent(usesPhoneClaim) {
  const styles = `:root { --navy:#00416B; --blue:#005487; --hairline:#d7dfdf; }
.quest-card { box-shadow:none; }
.quest-cover { height:auto; }
.quest-cover img { display:block; width:100%; height:auto; }
.health-note { background:#edf6fb; color:var(--navy); font-size:15px; line-height:1.55; padding:16px 18px; text-align:left; text-wrap:pretty; border-radius:18px; margin:18px 4px 0; }
.privacy, footer { color:#62625c; }
a:focus-visible { outline:2px solid var(--blue); outline-offset:3px; }
.quest-card .quest-title { text-wrap:balance; color:var(--navy); }
.quest-description { text-wrap:balance; color:#505761; }
.medallion { position:relative; }
.host { flex-wrap:wrap; gap:2px 6px; max-width:100%; }
.host-name,.host-meta { line-height:20px; }
.quest-pill { padding-inline:clamp(8px,3vw,16px); }
@media(max-width:420px) {
  .host-meta { flex-basis:100%; }
  .quest-content { padding-inline:16px; }
}
@media(max-width:360px) {
  .quest-pill { padding-inline:7px; font-size:13px; }
}
@media(min-width:700px) { .open-app { padding:0; margin-top:22px; } }

/* Campaign block, after the native signup and app controls. */
.support {
  color:#283b45; font:400 16px/1.6 Manrope,sans-serif;
  background:#fdfbf7;
  border:1px solid #fff;
  border-radius:32px;
  margin-top:28px;
  overflow:hidden;
}
.support > div { padding:24px clamp(20px,6vw,28px); }
.support h2 { font:400 33px/1.1 "Instrument Serif",Georgia,serif; letter-spacing:-.015em; color:var(--navy); text-wrap:balance; margin-bottom:14px; }
.support p, .support li { text-wrap:pretty; }
.impact-message p { text-wrap:balance; }
.privacy { text-wrap:balance; }
.impact { background:#e4f2fa; }
.impact-message { display:flex; gap:13px; align-items:center; color:var(--navy); }
.impact-message .heart { color:var(--blue); flex:none; fill:#fff; }
.keep { white-space:nowrap; }
.how ol { list-style:none; counter-reset:steps; }
.how li { display:grid; grid-template-columns:28px 1fr; gap:12px; counter-increment:steps; }
.how li::before { content:counter(steps); width:28px; height:28px; display:grid; place-items:center; color:var(--blue); background:#e5f2f9; border-radius:50%; font:700 14px/1 Manrope,sans-serif; }
.how li+li { margin-top:14px; }
.how .optional { margin:18px 0 0; }
.partner { position:relative; }
.partner:before { content:""; position:absolute; inset:0 clamp(20px,6vw,28px) auto; border-top:1px solid var(--hairline); }
.partner p+p { margin-top:10px; }
.guide { display:inline-flex; gap:7px; align-items:center; padding:10px 0; min-height:44px; margin-top:8px; color:var(--blue); text-underline-offset:4px; font:700 15px/1.5 Manrope,sans-serif; }
.guide svg { flex:none; }
@media(max-width:360px) { .support > div { padding-inline:17px; } .impact-message { gap:9px; } }

.campaign-dates { color:var(--blue); font-weight:600; font-size:14px; line-height:1.5; margin-top:5px; }`;
  const safety = `<p class="health-note"><strong>Before you start.</strong> If you’ve been drinking heavily for a long time, talk with a healthcare professional before you stop. Alcohol withdrawal can be life-threatening. Get medical help right away for symptoms like shaking. Call 911 for a seizure or sudden or severe confusion.</p>`;
  const dates = '<p class="campaign-dates">January 1 to 31, 2027</p>';
  const support = `<section class="support" aria-labelledby="your-impact" id="about">
  <div class="impact">
    <h2 id="your-impact">Your impact</h2>
    <div class="impact-message">
      <svg aria-hidden="true" class="heart" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.25 5.4a5.1 5.1 0 0 0-7.24 0L12 6.42 11 5.4a5.12 5.12 0 0 0-7.26 7.23L12 20.8l8.25-8.17a5.1 5.1 0 0 0 0-7.23Z"/></svg>
      <p>Quests will donate <strong>$1</strong> to Faces &amp; Voices of Recovery for each person who joins, <span class="keep">up to <strong>$10,000</strong> total.</span></p>
    </div>
  </div>
  <div class="how">
    <h2>How it works</h2>
    <ol>
      <li><span>Enter your phone number and select <strong>Join Quest</strong>.</span></li>
      <li><span>Download Quests and sign in with that same number.</span></li>
      <li><span>Check in at the end of each <span class="keep">alcohol-free</span> day. Sharing your story is optional.</span></li>
    </ol>
    <p class="optional"><strong>Already have Quests?</strong> Open the invitation on your phone to join.</p>
  </div>
  <div class="partner">
    <h2>Meet Faces &amp; Voices of Recovery</h2>
    <p>Faces &amp; Voices of Recovery helps people in recovery shape public policy and connects local groups led by people with firsthand experience.</p>
    <p>This January, we’ll share ways to support a friend, like making <span class="keep">alcohol-free</span> plans or asking what kind of help they’d like.</p>
    <a href="https://thequestsapp.com/blog/alcohol-free-january-2027" class="guide">Read the full challenge guide <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></a>
  </div>
</section>`;
  return {
    styles, safety, dates,
    support: usesPhoneClaim ? support : support.replace(/<ol>[\s\S]*?<\/ol>/, '<p>Open the invitation on your phone to join. Check in on Quests after each alcohol-free day.</p>').replace(/<p class="optional">.*?<\/p>/, '')
  };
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
