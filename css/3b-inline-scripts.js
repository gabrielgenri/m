
    window.bubble_session_uid = '1795912023245x868198908189956900';


/* ---------- next inline script ---------- */


(function (m, a, z, e) {
  var s, t, u, v;
  try {
    t = m.sessionStorage.getItem('maze-us');
  } catch (err) {}

  if (!t) {
    t = new Date().getTime();
    try {
      m.sessionStorage.setItem('maze-us', t);
    } catch (err) {}
  }
  u = document.currentScript || (function () {
    var w = document.getElementsByTagName('script');
    return w[w.length - 1];
  })();
  v = u && u.nonce;

  s = a.createElement('script');
  s.src = z + '?apiKey=' + e;
  s.async = true;
  if (v) s.setAttribute('nonce', v);
  a.getElementsByTagName('head')[0].appendChild(s);
  m.mazeUniversalSnippetApiKey = e;
})(window, document, 'https://snippet.maze.co/maze-universal-loader.js', 'd0000a3-f0c7-4e09-a555-4a538dd6a88e');


/* ---------- next inline script ---------- */

window.previous_last_editor_visit = 1796151927209;

/* ---------- next inline script ---------- */

window.gm_key = "AIzaSyC8WJyCOmtl2wSZ841lranjoHprlnmVB_A";

/* ---------- next inline script ---------- */

window.bubble_changelog_release = undefined;

/* ---------- next inline script ---------- */

window.derived_gb_warming = false;

/* ---------- next inline script ---------- */

window.is_ppe_allow_listed = false;

/* ---------- next inline script ---------- */

window.user_can_see_chat = false;

/* ---------- next inline script ---------- */

window.WORKER_URL = '/package/worker_js/e210be1378ff340e6b8a9df7bb1d7a9279580bf5384a28832eb181beeeb66c68/worker.js';

/* ---------- next inline script ---------- */


              (function(l,e,a,p) {
                  window.UserLeap = function(){U._queue.push(arguments)}
                  var U = window.UserLeap;U.appId = a;U._queue = [];
                  a=l.createElement('script');
                  a.async=1;a.src=e+'?id='+U.appId;
                  p=l.getElementsByTagName('script')[0];
                  p.parentNode.insertBefore(a, p);
              })(document, 'https://cdn.userleap.com/shim.js', 'vCBJS55mgI');

              UserLeap('setUserId', '1795912023245x868198908189956900');
              UserLeap('setEmail', 'REDACTED@example.com');
          

/* ---------- next inline script ---------- */

window.bubble_plp_token = "1796153584794.SNq7mz1RP0hEO+rx+G8zrSdZhnQ/RV94SWyaMLBAoZg=";

/* ---------- next inline script ---------- */


window.addEventListener('DOMContentLoaded', function () {
  if (window.appquery == null) {
    (function() {
    const html = `
      <div class="error-card">
        <div class="error-section">
          <div class="error-title">Your browser was unable to load some necessary resources</div>
          <div class="error-message">Contact your IT network administrator to allow access to:
    • d3dqmih97rcqmh.cloudfront.net
    • a3f482aa37473c68f97b76bd2e4a3782.cdn.bubble.io/</div>
        </div>
      </div>
    `

    const css = document.createElement('style')
    css.type = 'text/css'
    css.appendChild(
      document.createTextNode(`
      .error-overlay {
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.30);
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        position: fixed;
        inset: 0;
        z-index: 999999;
      }

      .error-card {
        width: 500px;
        margin: 40px;
        background: white;
        box-shadow: 0px 1px 2px rgba(0,0,0,0.10);
        border-radius: 8px;
        display: flex;
        flex-direction: column;
      }

      .error-section {
        padding: 40px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .error-title {
        color: #1A1A1A;
        font-size: 18px;
        font-family: Arial, sans-serif;
        font-weight: 600;
        line-height: 28px;
      }

      .error-message {
        color: #525252;
        font-size: 14px;
        font-family: Arial, sans-serif;
        font-weight: 400;
        line-height: 20px;
        white-space: pre-wrap;
      }
    `)
    )
    document.head.appendChild(css)

    const container = document.createElement('div')
    container.className = 'error-overlay'
    container.innerHTML = html
    document.body.appendChild(container)
  })()
    httpRequest = new XMLHttpRequest();
httpRequest.open('POST', '/user/m', true);
httpRequest.setRequestHeader('Content-Type', 'application/json');
httpRequest.send(JSON.stringify({measures: {page_load_error: 1, url: document.location.href, errors: window.load_error_log}}));
  };
});


/* ---------- next inline script ---------- */

window.pv_data = [{"key":"full_url_text","value":"https://bubble.io/page?id=techblocksco&name=chartsdemo&tab=tabs-1&type=page&version=live"},{"key":"referrer_text","value":"https://techblocksco.bubbleapps.io/"},{"key":"referring_domain_text","value":"techblocksco.bubbleapps.io"},{"key":"pagename_text","value":"page"},{"key":"user_agent_text","value":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"}];

/* ---------- next inline script ---------- */

tvsci.fireUniversalSitePixel();