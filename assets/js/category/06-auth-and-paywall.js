// ============================================================
// Category page - 06-auth-and-paywall.js
// Sign-in, paywall and auth panel open / close.
// Split from the original category.js during the 2026-11 refactor.
// Loaded in numeric order by the page HTML. Keep that order.
// ============================================================

const showCategoryTrialRequiredModal = () => {
  showCategoryTrialModal("signup");
};

const showCategorySubscriptionPaywall = () => {
  categoryEnsureToolsUi();
  const modal = document.getElementById("categoryAuthModal");
  const content = document.getElementById("categoryAuthContent");
  if (!modal || !content) return;

  const trial = typeof categoryGetTrial === "function" ? categoryGetTrial() : null;
  const hasSub = typeof categoryHasActiveSubscription === "function" ? categoryHasActiveSubscription() : false;
  const isTrialEnded = !!(trial && !trial.isActive && !hasSub);
  const isTrialActive = !!(trial && trial.isActive && !hasSub);

  const modalIcon = hasSub ? "💎" : isTrialEnded ? "🔒" : "🚀";
  const modalHeading = hasSub
    ? "Subscription Plans (Pro Active)"
    : isTrialEnded
      ? "5-Day Free Trial Ended"
      : isTrialActive
        ? `Subscription Plans (${trial.daysLeft}d Left in Trial)`
        : "Start Free Trial or Choose a Plan";
  const modalMessage = hasSub
    ? `Your paid subscription is active for ${categoryEscape(CURRENT.short)}. You can renew or switch plans below anytime.`
    : isTrialEnded
      ? "Your 5-day free trial has ended. Payment is now required to keep adding records in this category. (You can still leave feedback and reviews on the website for free.)"
      : isTrialActive
        ? `Your 5-day free trial is active (${trial.daysLeft} day(s) remaining) — no payment is required yet. Payment is only needed after your trial ends if you choose to continue.`
        : "Start your 5-day free trial in 30 seconds — no credit card or payment required. Payment is only needed after your 5-day trial ends if you decide to continue on a paid plan.";
  const showStartTrialCta = !categoryUser && !trial && !hasSub;

  content.innerHTML = `
    <div style="text-align:center; margin-bottom:1.1rem;">
      <div style="font-size:2.3rem; margin-bottom:0.3rem;">${modalIcon}</div>
      <h2 id="categoryAuthTitle" style="margin:0 0 0.35rem; font-size:1.38rem; font-weight:800; color:#0f172a;">${modalHeading}</h2>
      <p style="margin:0; font-size:0.86rem; color:#64748b; line-height:1.5;">
        ${modalMessage}
      </p>
    </div>

    ${showStartTrialCta ? `
      <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:12px; padding:0.9rem 1rem; margin-bottom:1rem; text-align:center;">
        <strong style="display:block; font-size:0.9rem; color:#166534; margin-bottom:0.45rem;">New here? Try everything free for 5 days</strong>
        <button type="button" class="btn btn-primary" data-action-start-trial style="width:100%; padding:0.7rem; font-weight:700; border-radius:10px; background:#059669; border-color:#059669; color:#fff;">
          Start 5-Day Free Trial (No Payment Needed) &rarr;
        </button>
      </div>
      <p style="margin:0 0 0.55rem; font-size:0.78rem; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:0.04em; text-align:center;">Or Upgrade to a Paid Plan (Payment Reference Required)</p>
    ` : ""}

    <div style="display:grid; gap:0.6rem; margin-bottom:1.1rem;">
      <div style="border:1.5px solid #ff8f04; border-radius:12px; padding:0.85rem 1rem; background:#fff7ed; display:flex; justify-content:space-between; align-items:center; cursor:pointer;" data-select-plan="3-month">
        <div>
          <strong style="display:block; font-size:0.95rem; color:#0f172a;">Quarterly · 3 Months <span style="display:inline-block; margin-left:0.35rem; padding:0.12rem 0.5rem; border-radius:999px; background:#ff8f04; color:#fff; font-size:0.68rem; font-weight:800; vertical-align:middle;">RECOMMENDED</span></strong>
          <span style="font-size:0.78rem; color:#c2410c; font-weight:600;">Full category access · No auto-renewal</span>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.12rem; font-weight:800; color:#ff8f04;">$30 USD</div>
          <div style="font-size:0.74rem; color:#7c2d12; font-weight:600;">PKR 8,400</div>
        </div>
      </div>
      <div style="border:1px solid #e2e8f0; border-radius:12px; padding:0.85rem 1rem; background:#fff; display:flex; justify-content:space-between; align-items:center; cursor:pointer;" data-select-plan="1-month">
        <div>
          <strong style="display:block; font-size:0.95rem; color:#0f172a;">Monthly · 1 Month</strong>
          <span style="font-size:0.78rem; color:#64748b;">Standard full access</span>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.08rem; font-weight:800; color:#0f172a;">$10 USD</div>
          <div style="font-size:0.74rem; color:#64748b; font-weight:600;">PKR 2,800</div>
        </div>
      </div>
      <div style="border:1px solid #e2e8f0; border-radius:12px; padding:0.85rem 1rem; background:#fff; display:flex; justify-content:space-between; align-items:center; cursor:pointer;" data-select-plan="6-month">
        <div>
          <strong style="display:block; font-size:0.95rem; color:#0f172a;">Half-Yearly · 6 Months</strong>
          <span style="font-size:0.78rem; color:#64748b;">Extended access</span>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.08rem; font-weight:800; color:#0f172a;">$60 USD</div>
          <div style="font-size:0.74rem; color:#64748b; font-weight:600;">PKR 16,800</div>
        </div>
      </div>
      <div style="border:1px solid #e2e8f0; border-radius:12px; padding:0.85rem 1rem; background:#fff; display:flex; justify-content:space-between; align-items:center; cursor:pointer;" data-select-plan="12-month">
        <div>
          <strong style="display:block; font-size:0.95rem; color:#0f172a;">Annual · 12 Months</strong>
          <span style="font-size:0.78rem; color:#64748b;">Best for established teams</span>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.08rem; font-weight:800; color:#0f172a;">$120 USD</div>
          <div style="font-size:0.74rem; color:#64748b; font-weight:600;">PKR 33,600</div>
        </div>
      </div>
    </div>

    <p style="margin:0 0 0.85rem; font-size:0.75rem; color:#64748b; text-align:center; line-height:1.45;">
      No auto-renewal &bull; Cancel anytime &bull; Paid access activates after manual verification (15&ndash;60 min during business hours).
    </p>

    <button type="button" class="btn btn-primary" style="width:100%; padding:0.75rem; font-weight:700; border-radius:10px; background:#ff8f04; border-color:#ff8f04; color:#fff;" data-action-pay-selected="3-month">
      Continue with 3 Months ($30 / PKR 8,400) &rarr;
    </button>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
};

const showCategorySignIn = (message = "") => {
  categoryEnsureToolsUi();
  const modal = document.getElementById("categoryAuthModal");
  const content = document.getElementById("categoryAuthContent");
  if (!modal || !content) return;
  content.innerHTML = `<p class="category-workspace-eyebrow">${categoryEscape(CURRENT.short)} workspace</p>` +
    `<h2 id="categoryAuthTitle">Sign in to your account</h2>` +
    `<p class="category-auth-copy">An active subscription is required for this category. Other categories require their own separate subscription.</p>` +
    `<form id="categoryLoginForm" class="category-auth-form">` +
    `<label>Account mobile number` +
    `<div class="phone-input-group" style="margin-top:0.3rem;">` +
    `<select name="countryCode" class="phone-country-select" aria-label="Country Code">` +
    `<option value="+92" selected>PK (+92)</option><option value="+1">US (+1)</option><option value="+44">UK (+44)</option><option value="+971">UAE (+971)</option><option value="+966">SA (+966)</option><option value="+91">IN (+91)</option><option value="+1">CA (+1)</option><option value="+61">AU (+61)</option><option value="+49">DE (+49)</option><option value="+33">FR (+33)</option>` +
    `</select>` +
    `<input name="mobile" type="tel" autocomplete="tel" required inputmode="tel" placeholder="Mobile Number">` +
    `</div></label>` +
    `<label>Password<input name="password" type="text" autocomplete="current-password" required></label>` +
    `<p class="category-auth-error" role="alert">${categoryEscape(message)}</p>` +
    `<button class="btn btn-primary" type="submit">Sign in</button></form>` +
    `<p class="category-auth-switch">New account? Purchase a plan with Card, Bank Wire, or Mobile Wallet.</p>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  content.querySelector("input")?.focus();
};

const showCategoryAuth = (planId = categorySelectedPlan, mode = "signup", message = "") => {
  categoryEnsureToolsUi();
  const modal = document.getElementById("categoryAuthModal");
  const content = document.getElementById("categoryAuthContent");
  if (!modal || !content) return;
  const plan = CATEGORY_SUBSCRIPTION_PLANS[planId];
  if (!plan) {
    document.getElementById("categorySubscriptionPlans")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  categorySelectedPlan = planId;
  const signup = mode === "signup";
  const alreadySignedIn = !!categoryUser;
  const priceDisplay = `$${plan.priceUsd || Math.round(plan.price / 250)} USD / PKR ${plan.price.toLocaleString()}`;
  content.innerHTML = `<p class="category-workspace-eyebrow">${categoryEscape(CURRENT.short)} subscription</p>` +
    `<h2 id="categoryAuthTitle">Paid Plan Upgrade &amp; Payment Verification</h2>` +
    `<p class="category-auth-copy"><strong>Not needed for the 5-day free trial.</strong> Payment is only required to activate a paid plan after your trial ends (or if paying upfront). Plan: <strong>${plan.label}</strong> · ${priceDisplay} · applies to ${categoryEscape(CURRENT.short)}.</p>` +
    `<div class="category-jazzcash-box" style="text-align:left;">` +
      `<span>Global Multi-Payment Channels</span>` +
      `<strong style="font-size:1.02rem; display:block; margin:0.35rem 0; line-height:1.45;">💳 Card / PayPal: Online Checkout<br>🏦 Wire: IBAN PK92MEZN0001020304050607 (SWIFT: MEZNPKKA)<br>📱 Mobile Wallet: 0304 295 4627</strong>` +
      `<small>Beneficiary: Amna Bibi / OpenMarket SaaS. Keep your transaction receipt or reference ID.</small>` +
    `</div>` +
    `<form id="categoryAuthForm" class="category-auth-form">` +
    (!alreadySignedIn && signup ? `<label>Full name<input name="name" type="text" autocomplete="name" required minlength="3" maxlength="80"></label>` : "") +
    (alreadySignedIn ? "" : `<label>Account phone / mobile number<input name="mobile" type="tel" autocomplete="tel" required inputmode="tel" placeholder="Mobile Number"></label>` +
    `<label>Password<input name="password" type="text" autocomplete="${signup ? "new-password" : "current-password"}" required ${signup ? "minlength=\"8\"" : ""}></label>`) +
    `<label>Sender contact / mobile<input name="payerMobile" type="tel" inputmode="tel" required placeholder="Phone, email or sender identifier"></label>` +
    `<label>Transaction / reference ID<input name="paymentReference" type="text" required maxlength="100" autocomplete="off" placeholder="Card TID, wire reference or receipt #"></label>` +
    `<label class="category-subscription-ack"><input name="categoryOnly" type="checkbox" required> I understand this purchase activates ${categoryEscape(CURRENT.short)}.</label>` +
    `<p class="category-auth-copy">After you submit your payment reference, the administrator verifies it and activates paid access for this category.</p>` +
    `<p class="category-auth-error" role="alert">${categoryEscape(message)}</p>` +
    `<button class="btn btn-primary" type="submit">${alreadySignedIn ? "Submit payment for verification" : signup ? "Create account & submit payment" : "Sign in & submit payment"}</button></form>` +
    (alreadySignedIn ? `<p class="category-auth-switch">Signed in as ${categoryEscape(categoryUser.user_metadata?.mobile || categoryUser.email)}. <button type="button" data-auth-signout>Use another account</button></p>` :
      `<p class="category-auth-switch">${signup ? "Already have an account?" : "Need a new account?"} <button type="button" data-auth-mode="${signup ? "login" : "signup"}" data-plan="${categoryEscape(planId)}">${signup ? "Sign in" : "Create account"}</button></p>`);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  content.querySelector("input")?.focus();
};

const closeCategoryAuth = () => {
  const modal = document.getElementById("categoryAuthModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
};

const closeCategoryWorkspace = () => {
  const modal = document.getElementById("categoryWorkspaceModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  categoryFeature = null;
  categoryEditId = null;
};
