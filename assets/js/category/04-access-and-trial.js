// ============================================================
// Category page - 04-access-and-trial.js
// Feature definitions, trial state and access rules.
// Split from the original category.js during the 2026-11 refactor.
// Loaded in numeric order by the page HTML. Keep that order.
// ============================================================

const categoryFeatureDef = (featureId, card = null) => {
  const registered = CATEGORY_MODULES.FEATURE_REGISTRY[CURRENT.key]?.[featureId];
  const generic = CATEGORY_MODULES.GENERIC_FEATURES.find((feature) => feature.id === featureId);
  const fallback = CATEGORY_MODULES.GENERIC_FEATURES[0];
  const foundInCurrent = Array.isArray(CURRENT.features) ? CURRENT.features.find((f) => f.id === featureId) : null;
  return {
    id: featureId,
    name: registered?.name || generic?.name || foundInCurrent?.name || card?.querySelector("h3")?.textContent || featureId,
    icon: registered?.icon || generic?.icon || foundInCurrent?.icon || card?.querySelector(".cat-feature-icon")?.textContent || "\u{1F4C1}",
    desc: foundInCurrent?.desc || generic?.desc || registered?.desc || `Live digital management for ${featureId}.`,
    fields: registered?.fields || generic?.fields || fallback.fields
  };
};
const categoryEnsureToolsUi = () => {
  if (!document.getElementById("categoryWorkspaceModal")) {
    const hasEmbeddedWs = !!document.getElementById("categoryWorkspaceContent");
    const hasEmbeddedToast = !!document.getElementById("categoryWsToastContainer");
    document.body.insertAdjacentHTML("beforeend",
      `<div class="category-workspace-modal" id="categoryWorkspaceModal" aria-hidden="true">` +
      `<section class="category-workspace" role="dialog" aria-modal="true" aria-labelledby="categoryWorkspaceTitle">` +
      `<button type="button" class="category-workspace-close" data-workspace-close aria-label="Close workspace">&times;</button>` +
      (hasEmbeddedToast ? "" : `<div id="categoryWsToastContainer" class="cat-ws-toast-container"></div>`) +
      (hasEmbeddedWs ? "" : `<div id="categoryWorkspaceContent"></div>`) +
      `<input type="file" id="categoryBackupFileInput" accept=".json,application/json" style="display:none;" />` +
      `</section></div>` +
      `<div class="category-auth-modal" id="categoryAuthModal" aria-hidden="true">` +
      `<section class="category-auth-panel" role="dialog" aria-modal="true" aria-labelledby="categoryAuthTitle">` +
      `<button type="button" class="category-workspace-close" data-auth-close aria-label="Close sign in">&times;</button>` +
      `<div id="categoryAuthContent"></div></section></div>` +
      `<div class="category-modal-backdrop" id="categorySafetyModalBackdrop" aria-hidden="true">` +
      `<div class="category-modal-card">` +
      `<div class="category-modal-card-header">` +
      `<h3>&#128737;&#65039; Database Security &amp; Daily Cloud Backups</h3>` +
      `<button type="button" class="category-modal-close-btn" data-close-safety aria-label="Close">&times;</button></div>` +
      `<div class="category-modal-card-body" id="categorySafetyModalBody"></div></div></div>` +
            `<div class="category-modal-backdrop" id="categoryPrivacyModalBackdrop" aria-hidden="true">` +
      `<div class="category-modal-card legal-modal-card" role="dialog" aria-modal="true" aria-labelledby="catLegalCharterTitle">` +
      `<div class="legal-modal-header">` +
      `<div class="legal-header-top">` +
      `<div class="legal-title-wrap">` +
      `<h3 id="catLegalCharterTitle">&#9878;&#65039; Terms of Use &amp; Privacy Policy</h3>` +
      `<p class="legal-header-sub">Essential software guidelines and data protection rules</p>` +
      `</div>` +
      `<button type="button" class="category-modal-close-btn" data-close-privacy aria-label="Close dialog">&times;</button>` +
      `</div>` +
      `<div class="legal-tabs-bar" role="tablist">` +
      `<button type="button" class="legal-tab-btn is-active" data-cat-legal-tab="terms" role="tab" aria-selected="true">` +
      `<span>&#128196; Terms of Use</span>` +
      `</button>` +
      `<button type="button" class="legal-tab-btn" data-cat-legal-tab="privacy" role="tab" aria-selected="false">` +
      `<span>&#128274; Privacy Policy</span>` +
      `</button>` +
      `</div>` +
      `</div>` +
      `<div class="legal-modal-body">` +
      `<div class="legal-tab-content is-active" id="catLegalTabTerms" role="tabpanel">` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">1</span> Using the Software</div>` +
      `<p>Use this software to manage your daily business work (bills, stock, records, and reports) in a safe and legal way.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">2</span> Your Account Login</div>` +
      `<p>Keep your login details and password safe. You are responsible for what happens inside your account.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">3</span> You Own Your Data</div>` +
      `<p>All records you add (sales, customer dues, patient records, products) belong 100% to you. We do not claim ownership of your data.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">4</span> Plans &amp; Payments</div>` +
      `<p>Paid plans cover online hosting, storage, updates, and support. All prices are shown upfront with no hidden fees.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">5</span> Backups &amp; Control</div>` +
      `<p>You can download a full backup (JSON or CSV) of your data anytime. You can also delete your records or close your account whenever you want.</p></div>` +
      `</div>` +
      `<div class="legal-tab-content" id="catLegalTabPrivacy" role="tabpanel">` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">1</span> What We Save</div>` +
      `<p>We only save what is needed to run your account: your business name, phone or email for login, and the records you add.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">2</span> We Never Sell Your Data</div>` +
      `<p>We never sell, rent, or trade your business data, patient details, customer numbers, or sales figures to advertisers or anyone else.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">3</span> How We Keep It Safe</div>` +
      `<p>The website runs on secure HTTPS through <strong>Cloudflare Pages</strong>, and your account data is kept separate from other users on <strong>Supabase</strong> so only your login can open your records.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">4</span> Saving &amp; Deleting Your Data</div>` +
      `<p>Your records stay in your account until you edit or delete them. Deleted items go to the Recycle Bin so you can bring them back. Automatic 7-day copies are saved only inside your browser — please download regular backup files to stay extra safe. You can ask us to delete your full account anytime.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">5</span> Other Services We Use</div>` +
      `<p>We never sell your data. We use <strong>Supabase</strong> (login &amp; database), <strong>Cloudflare Pages</strong> (website hosting), <strong>Google Fonts</strong> (text fonts), <strong>jsDelivr</strong> (loading code files), and <strong>WhatsApp</strong> (only when you message us for help or payment).</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">6</span> Planned Safety Upgrades &amp; Medical Data</div>` +
      `<p>We have not yet done an outside security check or special health-data certificate (like HIPAA or SOC 2). Separate staff logins, two-step login (2FA), activity history logs, and extra cloud backup checks are planned for future updates. Please check your local rules before saving sensitive medical records.</p></div>` +
      `<div class="legal-clause"><div class="legal-clause-title"><span class="legal-num-badge">7</span> Contact Us</div>` +
      `<p>Have a question or want your data deleted? Message or email us directly:<br /><strong>Phone / WhatsApp:</strong> +92 304 295 4627 &bull; <strong>Email:</strong> onlinemanagementsite627@gmail.com</p></div>` +
      `</div>` +
      `</div>` +
      `<div class="legal-modal-footer">` +
      `<span class="legal-footer-note">&#128274; Transparent Security &bull; User Privacy Protected</span>` +
      `<div class="legal-footer-btns">` +
      `<button type="button" class="btn btn-primary" data-close-privacy style="padding:0.45rem 1.25rem; font-size:0.85rem;">I Understand &amp; Agree</button>` +
      `</div>` +
      `</div>` +
      `</div></div>`);
  }
};
const setCategoryAccountUi = () => {
  categoryUpdateHeaderBtn();
};

const categoryGetTrial = () => {
  try {
    const raw = localStorage.getItem("bms_user_trial") || localStorage.getItem("oms_trial_account");
    if (!raw) return null;
    const t = JSON.parse(raw);
    if (!t || !t.expiresAt) return null;
    const now = Date.now();
    const expires = typeof t.expiresAt === "number" ? t.expiresAt : new Date(t.expiresAt).getTime();
    const msLeft = expires - now;
    const daysLeft = Math.max(0, Math.ceil(msLeft / (1000 * 60 * 60 * 24)));
    const hoursLeft = Math.max(0, Math.ceil(msLeft / (1000 * 60 * 60)));
    const uid = t.uid || ("UID-" + (Math.abs((t.mobile || t.name || "").split("").reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0) | 0, 54321)) % 90000 + 10000));
    return { ...t, uid, isActive: msLeft > 0, daysLeft, hoursLeft, expiresAt: expires };
  } catch (_) {
    return null;
  }
};

const categorySetTrial = (userData) => {
  const prevTrial = categoryGetTrial() || {};
  const seed = (userData.mobile || "") + (userData.name || "") + Date.now();
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = ((hash << 5) - hash) + seed.charCodeAt(i) | 0;
  const uid = userData.uid || prevTrial.uid || ("UID-" + (Math.abs(hash) % 90000 + 10000));

  const trial = {
    ...prevTrial,
    uid,
    name: userData.name || prevTrial.name || "Business User",
    mobile: userData.mobile || prevTrial.mobile || "",
    email: userData.email || prevTrial.email || "",
    city: userData.city || prevTrial.city || "",
    businessName: userData.businessName || prevTrial.businessName || (CURRENT?.short ? `${CURRENT.short} Management` : "Business Portal"),
    avatar: userData.avatar || prevTrial.avatar || "",
    startedAt: prevTrial.startedAt || Date.now(),
    expiresAt: prevTrial.expiresAt || (Date.now() + 5 * 24 * 60 * 60 * 1000),
    plan: "5_day_free_trial",
    status: "active"
  };
  localStorage.setItem("bms_user_trial", JSON.stringify(trial));
  localStorage.setItem("oms_trial_account", JSON.stringify(trial));
  categoryUpdateHeaderBtn();
  return trial;
};

const categoryHasActiveSubscription = () =>
  !!categorySubscription &&
  categorySubscription.status === "active" &&
  new Date(categorySubscription.expires_at).getTime() > Date.now();

const categoryIsSignedIn = () => {
  const trial = categoryGetTrial();
  const trialAcc = localStorage.getItem("oms_trial_account");
  const localUser = localStorage.getItem("bms_user_trial");
  return !!(categoryUser || (trial && trial.uid) || trialAcc || localUser);
};

const categoryCanAddData = () => {
  // 1. Paid active subscription -> always allowed
  if (categoryHasActiveSubscription()) return true;

  // 2. User must be signed up
  if (!categoryIsSignedIn()) return false;

  // 3. Check 5-day free trial status
  const trial = categoryGetTrial();
  if (trial && trial.isActive) return true;

  // 4. Trial expired and no active subscription -> blocked from adding data
  return false;
};

const categoryHasAccess = () => {
  return categoryCanAddData();
};
