import { Component } from 'react';
import { HH_CATS, HH_LOGOS, HH_REELS } from '../data.js';
import startVideos from '../lib/startVideos.js';
import Grain from './sections/Grain.jsx';
import Porch from './sections/Porch.jsx';
import FrontDoor from './sections/FrontDoor.jsx';
import GuestList from './sections/GuestList.jsx';
import VibesRoom from './sections/VibesRoom.jsx';
import TwoDoors from './sections/TwoDoors.jsx';
import ScreeningRoom from './sections/ScreeningRoom.jsx';
import GreenRoom from './sections/GreenRoom.jsx';
import Blueprint from './sections/Blueprint.jsx';
import Receipt from './sections/Receipt.jsx';
import RiggedTable from './sections/RiggedTable.jsx';
import Dms from './sections/Dms.jsx';
import Doorbell from './sections/Doorbell.jsx';
import LightsOut from './sections/LightsOut.jsx';
import Overlays from './sections/Overlays.jsx';

// Desktop page logic: same as your design file (scroll rooms, reels, FAQ chat, booking pop-up...).
// Every section gets the same `v` object from renderVals().
export default class DesktopPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      anim: false, seen: {}, room: 'frontdoor', steps: 4, scrolled: false, pastVsl: false, lightsOut: false,
      vibesData: false, filter: 'All', booking: false, reel: null, faq: {}, timer: 3, n75: 45, stamped: true,
      split: 50, toast: false, curLabel: '', cursorOn: false, vslPlaying: false, rung: false, redactOpen: false, flipC: {}
    };
  }

  componentDidMount() {
    startVideos();
    var self = this;
    var reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    this.reduce = reduce;
    var repeat = false;
    try { repeat = window.localStorage.getItem('hh_timer_seen') === '1'; window.localStorage.setItem('hh_timer_seen', '1'); } catch (e) {}
    if (!reduce) {
      this.setState({ anim: true, n75: 0, stamped: false, seen: {}, steps: 0, timer: repeat ? 3 : 0 });
      if (!repeat) {
        this.t1 = setTimeout(function () { self.setState({ timer: 1 }); }, 50);
        this.t2 = setTimeout(function () { self.setState({ timer: 2 }); }, 450);
        this.t3 = setTimeout(function () { self.setState({ timer: 3 }); }, 850);
      }
    }
    this.onScroll = function () {
      self.resetIdle();
      if (self.raf) return;
      self.raf = requestAnimationFrame(function () { self.raf = null; self.measure(); });
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll);
    this.m0 = setTimeout(function () { self.measure(); }, 60);
    this.resetIdle();
    this.onVis = function () {
      if (document.hidden) { self.prevTitle = document.title; document.title = 'Come back. Your ROAS misses you.'; }
      else if (self.prevTitle) { document.title = self.prevTitle; }
    };
    document.addEventListener('visibilitychange', this.onVis);
    this.onMsg = function (e) {
      try { if (e.data && e.data.event === 'calendly.event_scheduled') self.track('booked_call', {}); } catch (err) {}
    };
    window.addEventListener('message', this.onMsg);
    // The hook-shaped custom cursor is turned off, so visitors see their normal mouse cursor.
    // To bring the hook back, change false to true on the next line.
    var useHookCursor = false;
    var fine = false;
    try { fine = window.matchMedia('(pointer: fine)').matches; } catch (e) {}
    if (useHookCursor && fine && !reduce) this.setState({ cursorOn: true });
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    document.removeEventListener('visibilitychange', this.onVis);
    window.removeEventListener('message', this.onMsg);
    [this.t1, this.t2, this.t3, this.m0, this.idleT, this.toastT, this.bellT].forEach(function (t) { clearTimeout(t); });
    if (this.countRaf) cancelAnimationFrame(this.countRaf);
  }

  scrollable() {
    var h = document.documentElement.scrollHeight;
    return h > (window.innerHeight || 0) + 200;
  }

  resetIdle() {
    var self = this;
    clearTimeout(this.idleT);
    var shown = false;
    try { shown = window.sessionStorage.getItem('hh_idle') === '1'; } catch (e) {}
    if (shown || this.idleDone) return;
    this.idleT = setTimeout(function () {
      if (!self.scrollable()) return;
      self.idleDone = true;
      try { window.sessionStorage.setItem('hh_idle', '1'); } catch (e) {}
      self.setState({ toast: true });
      self.toastT = setTimeout(function () { self.setState({ toast: false }); }, 6000);
    }, 8000);
  }

  measure() {
    var vh = window.innerHeight || 800;
    var seen = Object.assign({}, this.state.seen);
    var changed = false;
    var cur = 'porch';
    var els = document.querySelectorAll('[data-room]');
    for (var i = 0; i < els.length; i++) {
      var id = els[i].getAttribute('data-room');
      var r = els[i].getBoundingClientRect();
      if (!seen[id] && r.top < vh * 0.85 && r.bottom > 0) { seen[id] = true; changed = true; }
      if (id !== 'porch' && r.top <= vh * 0.45) cur = id;
    }
    if (cur === 'porch') cur = 'frontdoor';
    var steps = 0;
    var st = document.querySelectorAll('[data-step]');
    for (var j = 0; j < st.length; j++) { if (st[j].getBoundingClientRect().top < vh * 0.62) steps++; }
    var vsl = document.getElementById('vsl');
    var pastVsl = vsl ? vsl.getBoundingClientRect().bottom < 0 : false;
    var scrolled = (window.scrollY || 0) > 40;
    var foot = document.getElementById('room-lightsout');
    var lightsOut = false;
    if (foot && this.scrollable()) { var fr = foot.getBoundingClientRect(); lightsOut = fr.top < vh * 0.7; }
    var next = {};
    if (changed) next.seen = seen;
    if (cur !== this.state.room) next.room = cur;
    if (steps !== this.state.steps) next.steps = steps;
    if (pastVsl !== this.state.pastVsl) next.pastVsl = pastVsl;
    if (scrolled !== this.state.scrolled) next.scrolled = scrolled;
    if (lightsOut !== this.state.lightsOut) next.lightsOut = lightsOut;
    if (Object.keys(next).length) this.setState(next);
    if (seen.receipt && !this.counted) { this.counted = true; this.countUp(); }
  }

  countUp() {
    var self = this;
    if (!this.state.anim) { this.setState({ n75: 45, stamped: true }); return; }
    var start = performance.now();
    var tick = function (now) {
      var t = Math.min(1, (now - start) / 1400);
      var e = 1 - Math.pow(1 - t, 3);
      self.setState({ n75: Math.round(45 * e) });
      if (t < 1) self.countRaf = requestAnimationFrame(tick);
      else self.setState({ stamped: true });
    };
    this.countRaf = requestAnimationFrame(tick);
  }

  track(name, data) {
    try {
      if (window.fbq) window.fbq('trackCustom', name, data || {});
      if (window.gtag) window.gtag('event', name, data || {});
      if (window.dataLayer) window.dataLayer.push(Object.assign({ event: name }, data || {}));
    } catch (e) {}
  }

  tone(freqs, dur, vol) {
    try {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      var ctx = this.ctx || (this.ctx = new C());
      var t0 = ctx.currentTime;
      var o = ctx.createOscillator(); var g = ctx.createGain();
      o.type = 'sine';
      freqs.forEach(function (f, i) { o.frequency.setValueAtTime(f, t0 + i * dur * 0.4); });
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }

  openBooking(where) {
    this.track('cta_click', { location: where });
    this.setState({ booking: true });
  }

  renderVals() {
    var self = this;
    var s = this.state;
    var hl = this.props.headline || 'A — The data is.';
    var rooms = [
      ['porch', 'The Porch'], ['frontdoor', 'The Front Door'], ['guestlist', 'The Guest List'], ['vibes', 'The Vibes Room'],
      ['doors', 'Two Doors'], ['screening', 'The Screening Room'], ['green', 'The Green Room'], ['blueprint', 'The Blueprint'],
      ['receipt', 'The Receipt'], ['rigged', 'The Rigged Table'], ['dms', 'The DMs'], ['doorbell', 'The Doorbell'], ['lightsout', 'Lights Out']
    ];
    var c = {}; var roomName = '';
    rooms.forEach(function (r) {
      c[r[0]] = 'room' + ((!s.anim || s.seen[r[0]]) ? ' seen' : '');
      if (s.room === r[0]) roomName = r[1];
    });
    var wins = rooms.map(function (r, i) {
      return { href: '#room-' + r[0], name: r[1], label: 'Go to ' + r[1], k: String(12 - i), cls: 'w' + (s.room === r[0] ? ' on' : '') };
    });
    var cats = HH_CATS;
    var chips = cats.map(function (k) {
      return { label: k, cls: 'chip' + (s.filter === k ? ' on' : ''), pressed: s.filter === k ? 'true' : 'false', pick: function () { self.setState({ filter: k }); } };
    });
    var reelCats = ['Beauty', 'Fashion', 'Tech', 'Food', 'Home', 'D2C', 'Beauty', 'Food'];
    var metrics = ['[Metric, e.g. "Hook rate 41%"]', '[Metric, e.g. "3.8x ROAS"]', '[Metric]', '[Metric]', '[Metric]', '[Metric]', '[Metric]', '[Metric]'];
    var reels = [];
    HH_REELS.forEach(function (d, i) {
      var cat = d.cat;
      if (s.filter !== 'All' && s.filter !== cat) return;
      var r = { n: i + 1, cat: cat, metric: d.metric || '', hasMetric: !!d.metric, brand: d.brand, format: d.format, video: d.video, poster: d.poster };
      r.open = function () { self.track('reel_open', { reel: i + 1 }); self.setState({ reel: r }); };
      reels.push(r);
    });
    var creators = [0, 1, 2, 3, 4].map(function (i) {
      var on = !!s.flipC[i];
      return { n: i + 1, cls: 'cc f' + i + (on ? ' on' : ''), pressed: on ? 'true' : 'false',
        flip: function () { var f = Object.assign({}, self.state.flipC); f[i] = !f[i]; self.setState({ flipC: f }); } };
    });
    var faqData = [
      ['Why should I trust a content studio?', 'Usually, you shouldn’t. Most have never opened an ads manager. We’ve spent ₹45 Cr+ in one.', ''],
      ['Is UGC just people pretending to like my product?', 'No. It’s real people showing your product the way a friend would. Pretending is what bad influencer posts do.', ''],
      ['How fast do I get content?', '5 days from brief to first drafts. That’s faster than your last agency replied to an email.', '', ''],
      ['I don’t have a big influencer budget.', 'That’s fine. We know which ₹10K creator beats which ₹1L one. We have the data, unfortunately for the ₹1L one.', ''],
      ['Can I run this content as ads?', 'That’s the whole point. Every piece is built to run as an ad, with usage rights sorted.', ''],
      ['What if I don’t like a video?', 'You get 2 rounds of revisions. We’ll fix it, and we’ll also gently show you the data on why we made it that way.', '', ''],
      ['Do I have to use Apex for ads too?', 'No. But content works best with the team whose data shaped it. (This isn’t a sales pitch. Okay, it’s a little bit of one.)', '']
    ];
    var faqs = faqData.map(function (d, i) {
      var st = s.faq[i] || '';
      return {
        q: d[0], a: d[1], ph: !!d[2], phText: d[2] || '', tail: d[3] || '',
        typing: st === 'typing', done: st === 'done', exp: st ? 'true' : 'false',
        ask: function () {
          if (self.state.faq[i]) return;
          var f = Object.assign({}, self.state.faq); f[i] = 'typing'; self.setState({ faq: f });
          setTimeout(function () { var g = Object.assign({}, self.state.faq); g[i] = 'done'; self.setState({ faq: g }); }, s.anim ? 1100 : 0);
        }
      };
    });
    var timerText = s.timer >= 3 ? '3…2…1' : (s.timer === 2 ? '3…2…' : (s.timer === 1 ? '3…' : '·'));
    var floors = function (n) { return 'fl' + (s.steps >= n ? '' : ' off'); };
    var stepCls = function (n) { return 'step' + (s.steps >= n ? ' on' : ''); };
    var vibes = s.vibesData;
    return {
      rootCls: 'hh' + (s.anim ? ' anim' : '') + (s.lightsOut ? ' lights-out' : '') + (s.cursorOn ? ' hook-on' : ''),
      porchCls: 'porch' + (s.scrolled ? ' small' : ''),
      c: c, wins: wins, roomName: roomName,
      timerText: timerText,
      vA: hl.charAt(0) === 'A', vB: hl.charAt(0) === 'B', vC: hl.charAt(0) === 'C',
      vslPlaying: s.vslPlaying, notPlaying: !s.vslPlaying,
      playVsl: function () { self.track('vsl_play', {}); self.setState({ vslPlaying: true }); },
      bookTop: function () { self.openBooking('top_bar'); },
      bookVsl: function () { self.openBooking('under_vsl'); },
      bookMini: function () { self.openBooking('creator_shortlist'); },
      bookSticky: function () { self.openBooking('mobile_sticky'); },
      bookBell: function () {
        self.tone([1318, 1046], 1.1, 0.12);
        self.setState({ rung: true });
        clearTimeout(self.bellT);
        self.bellT = setTimeout(function () { self.setState({ rung: false }); self.openBooking('doorbell'); }, 550);
      },
      closeBooking: function () { self.setState({ booking: false }); },
      booking: s.booking,
      logosA: HH_LOGOS.concat(HH_LOGOS),
      vibesCls: vibes ? 'data' : '',
      switchCls: 'switch' + (vibes ? ' on' : ''),
      vibesPressed: vibes ? 'true' : 'false',
      vibesLabCls: 'lab' + (vibes ? '' : ' on'), dataLabCls: 'lab' + (vibes ? ' on' : ''),
      toggleVibes: function () { self.tone([1500], 0.06, 0.05); self.setState({ vibesData: !self.state.vibesData }); },
      flipCls: 'flip' + (vibes ? ' flipped' : ''),
      chips: chips, reels: reels,
      reelOpen: !!s.reel, reelN: s.reel ? s.reel.n : '', reelCat: s.reel ? s.reel.cat : '', reelMetric: s.reel ? s.reel.metric : '', reelBrand: s.reel ? s.reel.brand : '', reelFormat: s.reel ? s.reel.format : '', reelVideo: s.reel ? s.reel.video : '', reelPoster: s.reel ? s.reel.poster : '',
      closeReel: function () { self.setState({ reel: null }); },
      creators: creators,
      split: s.split, splitPct: s.split + '%',
      onSplit: function (e) { var v = Number(e && e.target ? e.target.value : 50); self.setState({ split: v }); },
      redactCls: 'redact' + (s.redactOpen ? ' open' : ''),
      openRedact: function () { self.setState({ redactOpen: !self.state.redactOpen }); },
      houseCls: 'house' + (s.steps >= 4 ? ' lit' : ''),
      floor1: floors(1), floor2: floors(2), floor3: floors(3), floor4: floors(4),
      st1: stepCls(1), st2: stepCls(2), st3: stepCls(3), st4: stepCls(4),
      n75: s.n75, stamped: s.stamped,
      faqs: faqs,
      bellCls: 'bellbtn' + (s.rung ? ' rung' : ''),
      miniDoorCls: 'minidoor' + (s.rung || s.booking ? ' open' : ''),
      stickyCls: 'sticky-cta' + (s.pastVsl ? ' show' : ''),
      toast: s.toast,
      curLabel: s.curLabel,
      onMove: function (e) {
        if (!self.state.cursorOn) return;
        var el = self.curEl || (self.curEl = document.getElementById('hookcur'));
        if (el) el.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
        var t = e.target && e.target.closest ? e.target.closest('[data-cur]') : null;
        var lab = t ? t.getAttribute('data-cur') : '';
        if (lab !== self.state.curLabel) self.setState({ curLabel: lab });
      }
    };
  }

  componentDidUpdate() {
    startVideos();
  }

  render() {
    const v = this.renderVals();
    return (
      <div className={v.rootCls} onMouseMove={v.onMove}>
        <Grain v={v} />
        <Porch v={v} />
        <main>
          <FrontDoor v={v} />
          <GuestList v={v} />
          <VibesRoom v={v} />
          <TwoDoors v={v} />
          <ScreeningRoom v={v} />
          <GreenRoom v={v} />
          <Blueprint v={v} />
          <Receipt v={v} />
          <RiggedTable v={v} />
          <Dms v={v} />
          <Doorbell v={v} />
        </main>
        <LightsOut v={v} />
        <Overlays v={v} />
      </div>
    );
  }
}
