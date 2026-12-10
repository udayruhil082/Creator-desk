/* My Creator Desk — campaign deadline alerts.
 * Works from the campaign end date: a banner on every workspace page, a badge on "Campaign",
 * and (if the person allows it) a browser notification while the site is open. Free, no server needed. */
'use strict';

var DL_KEY = 'cd-deadline-';
function dlStore(k, v){ try { if (v === undefined) return localStorage.getItem(DL_KEY + k); localStorage.setItem(DL_KEY + k, v); } catch (e) { return null; } }
function dlToday(){ var d = new Date(); d.setHours(0, 0, 0, 0); return d; }

/* What the deadline looks like right now, or null when there's nothing to say. */
function deadlineInfo(){
  if (!W || !W.settings || !W.settings.end) return null;
  var end = new Date(W.settings.end + 'T00:00:00'); if (isNaN(end)) return null;
  var left = Math.round((end - dlToday()) / 864e5);
  var start = W.settings.start ? new Date(W.settings.start + 'T00:00:00') : null;
  var name = W.settings.name ? '“' + W.settings.name + '”' : 'Your campaign';
  var mineP = W.posts.filter(mine), spent = mineP.reduce(function(a, p){ return a + (p.fee || 0); }, 0), budget = W.settings.budget;
  var postedH = {}; mineP.forEach(function(p){ postedH[String(p.handle || '').toLowerCase()] = 1; });
  var waiting = W.creators.filter(function(c){ return mine(c) && c.fee && !postedH[String(c.handle || '').toLowerCase()]; }).map(function(c){ return dn(c); });
  var facts = plural(mineP.length, 'post') + ' live' + (budget ? ', ' + rShort(spent) + ' of ' + rShort(budget) + ' spent' : '') +
    (waiting.length ? '. Booked but not posted yet: ' + waiting.slice(0, 4).join(', ') + (waiting.length > 4 ? ' and ' + (waiting.length - 4) + ' more' : '') : '');
  var lv = null, head = '';
  if (start && start > dlToday()) {
    var s = Math.round((start - dlToday()) / 864e5);
    if (s <= 1) { lv = 'info'; head = name + ' starts ' + (s === 0 ? 'today' : 'tomorrow') + '.'; }
  } else if (left > 7) return null;
  else if (left >= 4) { lv = 'info'; head = name + ' ends in ' + left + ' days (' + niceEnd(end) + ').'; }
  else if (left >= 2) { lv = 'warn'; head = name + ' ends in ' + left + ' days (' + niceEnd(end) + ').'; }
  else if (left === 1) { lv = 'warn'; head = name + ' ends tomorrow.'; }
  else if (left === 0) { lv = 'bad'; head = name + ' ends today.'; }
  else if (left >= -3) { lv = 'bad'; head = name + ' ended ' + plural(-left, 'day') + ' ago. Refresh the post numbers and send the manager report.'; }
  if (!lv) return null;
  return {level: lv, left: left, head: head, facts: facts, waiting: waiting.length, key: W.settings.end + ':' + lv + ':' + left};
}
function niceEnd(d){ return d.toLocaleDateString('en-IN', {weekday: 'short', day: 'numeric', month: 'short'}); }

/* Banner + nav badge. Called whenever the workspace re-renders. */
function deadlineUI(){
  var d = WORK_ROUTES.indexOf(CURRENT) >= 0 ? deadlineInfo() : null;
  var slot = $('dl-slot');
  if (slot) {
    if (!d || dlStore('hide:' + d.key)) slot.innerHTML = '';
    else slot.innerHTML = '<div class="note ' + (d.level === 'bad' ? 'bad' : d.level === 'warn' ? 'warn' : '') + ' dl-note" role="status">' +
      '<span class="dl-ic" aria-hidden="true">' + icon('clock', 18) + '</span><span style="flex:1;min-width:220px"><strong>' + esc(d.head) + '</strong> ' + esc(d.facts) + '</span>' +
      '<span class="btns">' + (CURRENT !== 'campaign' ? '<a class="btn sm" href="#/campaign">Open campaign</a>' : '') + (d.left <= 0 ? '<a class="btn sm primary" href="#/report">Manager report</a>' : '') +
      '<button class="x" id="dl-hide" aria-label="Hide this alert for today">×</button></span></div>';
    var h = $('dl-hide'); if (h) h.onclick = function(){ dlStore('hide:' + d.key, '1'); slot.innerHTML = ''; };
  }
  var a = document.querySelector('.side a.nl[href="#/campaign"]');
  if (a) { var b = a.querySelector('.dl-badge'); var want = d && d.level !== 'info';
    if (want && !b) { b = document.createElement('span'); b.className = 'cnt gold dl-badge'; b.title = 'Deadline close'; b.textContent = '!'; a.appendChild(b); }
    if (!want && b) b.remove(); }
  deadlineNotify(d);
}

/* Browser notifications: only after the person turns them on, at most once per alert level per day. */
function notifySupported(){ return typeof Notification !== 'undefined'; }
function notifyOn(){ return notifySupported() && Notification.permission === 'granted' && dlStore('notify') === '1'; }
function deadlineNotify(d){
  if (!d || !notifyOn() || dlStore('sent:' + d.key)) return;
  dlStore('sent:' + d.key, '1');
  try { var n = new Notification('My Creator Desk: ' + d.head, {body: d.facts, tag: 'cd-deadline'}); n.onclick = function(){ window.focus(); go('campaign'); n.close(); }; } catch (e) {}
}
function notifyButton(){
  if (!notifySupported()) return '';
  var on = notifyOn(), blocked = Notification.permission === 'denied';
  return '<button class="btn sm" id="dl-notify"' + (blocked ? ' disabled title="Notifications are blocked for this site in your browser settings"' : '') + '>' + icon('clock', 16) +
    (blocked ? 'Browser alerts blocked' : on ? 'Browser alerts on' : 'Turn on browser alerts') + '</button>';
}
function bindNotifyButton(){
  var b = $('dl-notify'); if (!b) return;
  b.onclick = function(){
    if (notifyOn()) { dlStore('notify', '0'); toast('Browser alerts turned off'); b.outerHTML = notifyButton(); bindNotifyButton(); return; }
    Notification.requestPermission().then(function(p){
      if (p === 'granted') { dlStore('notify', '1'); toast('Browser alerts on. You’ll get a pop-up as the end date gets close, while this site is open.'); deadlineUI(); }
      else toast('Alerts weren’t allowed. You can allow them from the lock icon in the address bar.', true);
      b.outerHTML = notifyButton(); bindNotifyButton();
    });
  };
}
/* Re-check every 30 minutes, so an open tab notices the date change at midnight. */
setInterval(function(){ if (typeof W !== 'undefined' && W) deadlineUI(); }, 30 * 60 * 1000);
