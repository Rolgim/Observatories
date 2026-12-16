/* =================================================================
   INSTRUMENTS — rendu HTML/SVG (aucune dépendance à three.js)
================================================================= */
var InstrumentsUI = (function(){
  /* liste, noms et couleurs des observatoires : registre de data-tele.js */
  var ORDER = TELESCOPES.map(function(t){ return t.id; });
  var NAMES = {}, OBS = {};
  TELESCOPES.forEach(function(t){ NAMES[t.id] = t.short; OBS[t.id] = t.color; });
  var copyStore = [];

  /* champs de vue ajoutés ici pour les relevés à grand champ (valeurs approchées) */
  (function(){
    var e = INST_DATA.euclid.instruments, g = INST_DATA.gaia.instruments;
    /* mosaïques dessinées détecteur par détecteur : centres en secondes d'arc (x à droite, y en haut) */
    function mosaic(l, list, cw, ch, solo){   /* solo : détecteurs dessinés seulement si l'instrument est seul sur la figure */
      var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      list.forEach(function(p){ x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      var mx = (x0 + x1)/2, my = (y0 + y1)/2;
      return { l:l, w:x1-x0+cw, h:y1-y0+ch, cw:cw, ch:ch, solo:!!solo, cells:list.map(function(p){ return [p[0]-mx, p[1]-my]; }) };
    }
    function gridAt(nx, ny, px, py){ var r = []; for (var j=0;j<ny;j++) for (var i=0;i<nx;i++) r.push([i*px, j*py]); return r; }
    /* VIS : CCD de 49,6 × 49,2 mm, pas de 57,3 × 50,7 mm, 1″ = 120,57 µm (Euclid II, tableau 2) */
    e[0].fov = [ mosaic('VIS', gridAt(6, 6, 475, 420.5), 411, 408, true) ];
    /* NISP : 2040 px de 0,3″ ; espaces déduits du champ de 0,763 × 0,722° (Euclid I) */
    e[1].fov = [ mosaic('NISP', gridAt(4, 4, 712, 662), 612, 612, true) ];
    g[0].fov = [ {l:'Champ d\'un télescope', w:2520, h:2520} ];
    /* WFI : centres des 18 détecteurs sur le ciel, en degrés (GalSim, sca_positions_20210204.txt) ; 4088 px de 0,11″ */
    var UV = [[-0.0680,-0.0356],[-0.0679,0.1108],[-0.0678,0.2417],[-0.2037,-0.0627],[-0.2037,0.0840],[-0.2036,0.2146],[-0.3390,-0.1283],[-0.3393,0.0191],[-0.3403,0.1486]];
    UV = UV.concat(UV.map(function(p){ return [-p[0], p[1]]; }));
    INST_DATA.roman.instruments[0].fov = [ mosaic('WFI', UV.map(function(p){ return [p[0]*3600, p[1]*3600]; }), 450, 450) ];
    /* couleurs catégorielles lisibles sur papier clair, attribuées par rang */
    var PAL = ['#3D6BE0', '#DB5A14', '#0F987A', '#9A52D6', '#7B858C'];
    for (var k in INST_DATA) INST_DATA[k].instruments.forEach(function(it, i){ it.color = it.bands ? PAL[i % 4] : PAL[4]; });
  })();

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function num(v, d){ var t = v.toFixed(d); if (t.indexOf('.') >= 0) t = t.replace(/0+$/,'').replace(/\.$/,''); return OBS_LANG === 'en' ? t : t.replace('.', ','); }
  function wl(um){ if (um < 2e-5) return ener(um); return um < 1 ? num(um*1000, um*1000 < 200 ? (um*1000 < 1 ? 3 : 1) : 0) + ' nm' : num(um, 2) + ' µm'; }
  function ang(a){ return a >= 3600 ? num(a/3600, 2) + '°' : a >= 120 ? num(a/60, 1) + '′' : num(a, 1) + '″'; }
  function get(tid, iid){ var a = INST_DATA[tid].instruments; for (var i=0;i<a.length;i++) if (a[i].id===iid) return a[i]; return null; }

  var KIND = { W:'filtre large', M:'filtre à bande moyenne', N:'filtre étroit', LP:'filtre passe-haut', C:'filtre de coronographe', G:'élément dispersif', B:'bande photométrique' };
  function span(f){
    if (f.lo != null) return [f.lo, f.hi];
    var w = f.k==='W' ? 0.25 : f.k==='M' ? 0.10 : f.k==='N' ? 0.012 : f.k==='C' ? 0.06 : 0.25;
    if (f.k==='LP') return [f.c, f.c*1.35];
    return [f.c*(1-w/2), f.c*(1+w/2)];
  }

  /* ---------- axe logarithmique commun ---------- */
  function Axis(min, max, x0, x1){
    var a = Math.log(min), b = Math.log(max);
    this.x = function(v){ v = Math.max(min, Math.min(max, v)); return x0 + (Math.log(v)-a)/(b-a)*(x1-x0); };
    this.min = min; this.max = max;
    /* rayons gamma : graduations par décades d'énergie (100 GeV à 100 keV), converties en longueur d'onde */
    var gam = [1e8,1e7,1e6,1e5,1e4,1e3,1e2].map(function(k){ return 0.0012398/k; });
    var cand = gam.concat([0.0001,0.0002,0.0005,0.001,0.002,0.005,0.01,0.02,0.05,0.1,0.15,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1,1.2,1.5,2,3,4,5,7,10,15,20,25,30,50,70,100,150,200]), out = [], last = -99;
    for (var i=0;i<cand.length;i++){ var v = cand[i]; if (v < min*0.999 || v > max*1.001) continue; var px = this.x(v); if (px - last < 46) continue; out.push(v); last = px; }
    this.ticks = out;
    /* axe qui descend dans les rayons X : graduations avec leur unité (nm ou µm), et énergie en keV sur un axe purement X */
    this.xray = min < 0.05; this.xonly = max < 0.1; this.gamma = min < 1e-5;
    /* au-delà de ≈ 100 keV, l'énergie parle plus que la longueur d'onde : on l'écrit à sa place */
    this.lab = function(v){ return v < 2e-5 ? ener(v) : this.xray ? wl(v) : num(v, 2); };
  }
  function keV(um){ var e = 0.0012398/um; return (e >= 10 ? num(e, 0) : e >= 1 ? num(e, 1) : num(e, 2)) + ' keV'; }
  function ener(um){ var e = 0.0012398/um, u = ' keV'; if (e >= 1e6){ e /= 1e6; u = ' GeV'; } else if (e >= 1e3){ e /= 1e3; u = ' MeV'; } return (e >= 10 ? num(e, 0) : num(e, 1)) + u; }
  function unitText(ax){
    if (ax.gamma && ax.max < 2e-4) return 'énergie des photons, échelle logarithmique';
    return ax.xray ? 'longueur d\'onde, échelle logarithmique' + (ax.gamma ? ' ; énergie des photons pour les rayons gamma' : ax.xonly ? ' · énergie des photons en dessous' : '') : 'longueur d\'onde (µm), échelle logarithmique'; }
  function visibleBand(ax, y, h){
    if (ax.max < 0.4 || ax.min > 0.75) return '';
    var a = ax.x(0.38), b = ax.x(0.75);
    return '<rect x="'+a+'" y="'+y+'" width="'+(b-a)+'" height="'+h+'" fill="url(#gvis)" opacity="0.26"/>';
  }
  var GRAD = '<defs><linearGradient id="gvis" x1="0" x2="1"><stop offset="0" stop-color="#7a5cff"/><stop offset="0.25" stop-color="#3fa0ff"/><stop offset="0.5" stop-color="#5fe07a"/><stop offset="0.72" stop-color="#ffd85a"/><stop offset="1" stop-color="#ff5a4a"/></linearGradient></defs>';

  function coverage(tid, sel){
    var d = INST_DATA[tid], W = 560, L = 76, R = 12, ax = new Axis(d.axis.min, d.axis.max, L, W-R);
    var rows = [], y = 30;
    d.instruments.forEach(function(it){
      if (!it.bands) return;
      var lanes = [];
      var placed = it.bands.map(function(b){
        var a = ax.x(b.lo), z = ax.x(b.hi), lane = 0;
        for (;; lane++){
          var clash = (lanes[lane]||[]).some(function(o){ var ov = Math.min(z,o[1]) - Math.max(a,o[0]); return ov > 0.4*Math.min(z-a, o[1]-o[0]); });
          if (!clash) break;
        }
        (lanes[lane] = lanes[lane] || []).push([a,z]);
        return { b:b, a:a, z:z, lane:lane };
      });
      var h = lanes.length*17 + 9;
      rows.push({ it:it, y:y, h:h, placed:placed }); y += h;
    });
    var H = y + 30 + (ax.xonly ? 13 : 0), s = '<svg class="cov" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Couverture spectrale des instruments">' + GRAD;
    s += visibleBand(ax, 22, y-22);
    if (ax.max >= 0.4 && ax.min <= 0.75) s += '<text class="cov-vis" x="'+((ax.x(0.38)+ax.x(0.75))/2)+'" y="14" text-anchor="middle">visible</text>';
    ax.ticks.forEach(function(v){ var x = ax.x(v); s += '<line class="cov-grid" x1="'+x+'" y1="22" x2="'+x+'" y2="'+y+'"/><text class="cov-tick" x="'+x+'" y="'+(y+15)+'" text-anchor="middle">'+ax.lab(v)+'</text>' + (ax.xonly && !ax.gamma ? '<text class="cov-tick" x="'+x+'" y="'+(y+28)+'" text-anchor="middle">'+keV(v)+'</text>' : ''); });
    s += '<line class="cov-axis" x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'"/><text class="cov-unit" x="'+(W-R)+'" y="'+(y+(ax.xonly ? 41 : 27))+'" text-anchor="end">'+unitText(ax)+'</text>';
    rows.forEach(function(r){
      s += '<g class="cov-row'+(r.it.id===sel?' sel':'')+'" data-inst="'+r.it.id+'"><rect x="0" y="'+r.y+'" width="'+W+'" height="'+r.h+'" fill="transparent"/>';
      s += '<text class="cov-lab" x="4" y="'+(r.y + r.h/2 + 4)+'">'+esc(r.it.name)+'</text>';
      r.placed.forEach(function(p){
        var yy = r.y + 5 + p.lane*17, w = Math.max(3, p.z - p.a);
        s += '<rect x="'+p.a+'" y="'+yy+'" width="'+w+'" height="13" rx="2" fill="'+r.it.color+'"><title>'+esc(r.it.name+' '+p.b.l+' : '+wl(p.b.lo)+' – '+wl(p.b.hi))+'</title></rect>';
        if (w > p.b.l.length*6.4 + 8) s += '<text class="cov-band" x="'+(p.a + w/2)+'" y="'+(yy+10)+'" text-anchor="middle">'+esc(p.b.l)+'</text>';
      });
      s += '</g>';
    });
    return '<div class="svgwrap">' + s + '</svg></div>';
  }

  /* ---------- champs de vue à l'échelle ---------- */
  function cellRects(f, cx, cy, k, st){
    return '<g '+st.replace('stroke-width="1.8"','stroke-width="1"').replace('stroke-width="1.6"','stroke-width="0.9"')+'>' + f.cells.map(function(p){
      return '<rect x="'+(cx + (p[0] - f.cw/2)*k).toFixed(1)+'" y="'+(cy - (p[1] + f.ch/2)*k).toFixed(1)+'" width="'+(f.cw*k).toFixed(1)+'" height="'+(f.ch*k).toFixed(1)+'"/>';
    }).join('') + '</g>';
  }
  function fovBlock(tid, sel){
    var d = INST_DATA[tid], items = [];
    d.instruments.forEach(function(it){ (it.fov||[]).forEach(function(f){ if (!sel || sel===it.id) items.push({ it:it, f:f }); }); });
    if (!items.length) return '';
    var ext = 0; items.forEach(function(o){ ext = Math.max(ext, Math.abs(o.f.dx||0)*2 + o.f.w, o.f.h); });
    var moon = ext > 1200, S = 300, pad = 26;
    if (moon) ext = Math.max(ext, 1865);
    var k = (S - 2*pad) / ext, c = S/2;
    var s = '<svg class="fov-svg" viewBox="0 0 '+S+' '+(S+18)+'" role="img" aria-label="Champs de vue à l\'échelle"><rect x="0.5" y="0.5" width="'+(S-1)+'" height="'+(S-1)+'" fill="#F7F8F8" stroke="#98A1A7"/>';
    if (moon){ var rm = 1865/2*k; s += '<circle cx="'+c+'" cy="'+c+'" r="'+rm+'" fill="none" stroke="#3A4147" stroke-dasharray="3 3"/><text class="fov-barlab" x="'+c+'" y="'+(c+4)+'" text-anchor="middle">pleine Lune</text>'; }
    items.sort(function(a,b){ return b.f.w*b.f.h - a.f.w*a.f.h; }).forEach(function(o){
      var w = Math.max(2.5, o.f.w*k), h = Math.max(2.5, o.f.h*k), x = c + (o.f.dx||0)*k - w/2, y = c - h/2;
      var st = 'fill="'+o.it.color+'" fill-opacity="0.14" stroke="'+o.it.color+'" stroke-width="1.8" data-inst="'+o.it.id+'"';
      s += o.f.cells && (!o.f.solo || items.length === 1) ? cellRects(o.f, c + (o.f.dx||0)*k, c, k, st) : o.f.circle ? '<circle cx="'+c+'" cy="'+c+'" r="'+(w/2)+'" '+st+'/>' : '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" '+st+'/>';
    });
    var nice = [1,2,5,10,20,30,60,120,300,600,1200,1800,3600], bar = nice[0];
    for (var i=0;i<nice.length;i++) if (nice[i]*k <= S*0.34) bar = nice[i];
    s += '<line class="fov-bar" x1="'+pad+'" y1="'+(S-12)+'" x2="'+(pad+bar*k)+'" y2="'+(S-12)+'"/><text class="fov-barlab" x="'+(pad+bar*k+6)+'" y="'+(S-8)+'">'+ang(bar)+'</text></svg>';
    var leg = '<ul class="fov-leg">' + items.map(function(o){
      return '<li data-inst="'+o.it.id+'"'+(o.it.id===sel?' class="sel"':'')+'><i style="background:'+o.it.color+'"></i>'+esc(o.it.name + (o.f.l && o.f.l!==o.it.name ? ', '+o.f.l : ''))+'<span>'+(o.f.circle ? 'Ø '+ang(o.f.w) : ang(o.f.w)+' × '+ang(o.f.h))+'</span></li>';
    }).join('') + '</ul>';
    return '<div class="fov">' + s + leg + '</div>';
  }

  /* ---------- filtres ---------- */
  function filterPanel(tid, iid, idx){
    var it = get(tid, iid); if (!it || !it.filters || !it.filters.length) return '';
    var lo = Infinity, hi = 0;
    it.filters.forEach(function(f){ var p = span(f); lo = Math.min(lo, p[0]); hi = Math.max(hi, p[1]); });
    var W = 560, ax = new Axis(lo*0.92, hi*1.08, 14, W-14), H = 74;
    var s = '<svg class="mini" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Position des filtres en longueur d\'onde">' + GRAD + visibleBand(ax, 8, 40);
    ax.ticks.forEach(function(v){ var x = ax.x(v); s += '<line class="cov-grid" x1="'+x+'" y1="8" x2="'+x+'" y2="48"/><text class="cov-tick" x="'+x+'" y="62" text-anchor="middle">'+(v<1 ? num(v*1000,0)+' nm' : num(v,2)+' µm')+'</text>'; });
    s += '<line class="cov-axis" x1="14" y1="48" x2="'+(W-14)+'" y2="48"/>';
    it.filters.forEach(function(f, i){
      var p = span(f), a = ax.x(p[0]), z = ax.x(p[1]), on = i===idx;
      s += '<rect data-filter="'+i+'" x="'+a+'" y="'+(on?12:20)+'" width="'+Math.max(2.5, z-a)+'" height="'+(on?36:28)+'" rx="1.5" fill="'+(on ? '#FFD21F' : it.color)+'" fill-opacity="'+(on?1:0.3)+'"'+(on?' stroke="#14171A" stroke-width="1.5"':'')+' style="cursor:pointer"/>';
    });
    s += '</svg>';
    var chips = '<div class="chips">' + it.filters.map(function(f, i){ return '<button class="chip'+(i===idx?' on':'')+'" data-filter="'+i+'">'+esc(f.n)+'</button>'; }).join('') + '</div>';
    var f = it.filters[idx], det = '';
    if (f){
      var p = span(f);
      det = '<b>'+esc(f.n)+'</b> ' + (f.lo != null ? wl(f.lo)+' – '+wl(f.hi) : (f.k==='LP' ? 'transmet au-delà de '+wl(f.c) : 'centré vers '+wl(f.c))) +
            ', ' + KIND[f.k] + (f.g ? ', ' + esc(f.g) : '') + (f.note ? ' (' + esc(f.note) + ')' : '') + '.';
    }
    var hasF = it.filters.some(function(f){ return f.lo == null; });
    return chips + '<div class="svgwrap">' + s + '</div><div class="filter-detail">' + det + '</div>' +
      (hasF ? '<div class="cap">Les largeurs dessinées sont schématiques : elles suivent la classe du filtre (W large, M moyenne, N étroite), pas sa courbe de transmission.</div>' : '');
  }

  function code(text){ copyStore.push(text); return '<div class="codewrap"><pre class="code" tabindex="0" aria-label="Code">'+esc(text)+'</pre><button class="copy" data-copy="'+(copyStore.length-1)+'">Copier</button></div>'; }
  function table(rows, nums){ return '<div class="stable">' + rows.map(function(r){ return '<div class="srow"><div class="k">'+esc(r[0])+'</div><div class="v">'+esc(r[1]).split(' · ').join('<br>')+(nums ? mark(r, nums) : '')+'</div></div>'; }).join('') + '</div>'; }
  function mark(r, nums){
    var ks = [].concat(r[2] || []);
    if (ks.length) return '<sup class="ref">' + ks.map(function(k){ return nums[k]; }).join(',') + '</sup>';
    return /\d/.test(r[1]) ? '<sup class="ref nv" title="Valeur pas encore vérifiée face à une source primaire">?</sup>' : '';
  }
  /* sources des caractéristiques (même principe que les fiches : numéros dans l'ordre d'apparition, « ? » sans source) */
  function srcList(d, nums){
    var keys = Object.keys(nums).sort(function(a, b){ return nums[a] - nums[b]; });
    var c = d.checked.split('-'), when = OBS_LANG === 'en' ? d.checked : c[2] + '/' + c[1] + '/' + c[0];
    return '<ol class="refs">' + keys.map(function(k){ var x = d.refs[k]; return '<li><a href="' + esc(x.u) + '" target="_blank" rel="noopener">' + esc(x.t) + '</a> <span>' + esc(x.p) + '</span></li>'; }).join('') +
      '</ol><p class="source-note">Valeurs vérifiées le ' + when + ' face aux sources ci-dessus. Un « ? » signale une valeur pas encore confrontée à une source primaire.</p>';
  }
  function host(u){ return u.replace(/^https?:\/\//,'').replace(/\/.*$/,''); }

  /* ---------- observations réelles (lot E) : data/manifest.json est produit par tools/data/fetch_data.py ---------- */
  function ticks(lo, hi, n){
    var span = hi - lo, step = Math.pow(10, Math.floor(Math.log(span/n)/Math.LN10)), e = span/n/step;
    step *= e >= 5 ? 5 : e >= 2 ? 2 : 1;
    var out = []; for (var v = Math.ceil(lo/step)*step; v <= hi + step*1e-6; v += step) out.push(Math.abs(v) < step*1e-6 ? 0 : v);
    return { v:out, step:step };
  }
  function tl(v, step){
    var a = Math.abs(v); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return v.toExponential(1).replace('.', ',').replace('e', '·10^').replace('^+', '^');
    var d = Math.max(0, -Math.floor(Math.log(step)/Math.LN10 + 1e-9)); return num(v, Math.min(d, 4)).replace('-', '−');
  }
  function plot(j){
    var W = 560, H = 330, L = 62, R = 12, Tp = 12, B = 42, n = j.x.length, i;
    /* très petites ou très grandes valeurs : la puissance de dix passe dans le titre de l'axe */
    var amax = 0; for (i=0;i<n;i++) amax = Math.max(amax, Math.abs(j.y[i])); if (j.ymax != null) amax = Math.abs(j.ymax);
    var pw = (amax > 0 && (amax < 1e-2 || amax >= 1e5)) ? Math.floor(Math.log(amax)/Math.LN10) : 0, ylab = j.ylabel;
    if (pw){ var sc = Math.pow(10, -pw), sup = String(pw).replace('-', '⁻').replace(/\d/g, function(d){ return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }); j = { type:j.type, x:j.x, y:j.y.map(function(v){ return v*sc; }), ymin:j.ymin != null ? j.ymin*sc : null, ymax:j.ymax != null ? j.ymax*sc : null, invertY:j.invertY, binw:j.binw, xlabel:j.xlabel, ylabel:j.ylabel }; ylab = j.ylabel.replace(/^([^(]*)\(/, '$1(10' + sup + ' '); }
    var xlab = j.xlabel, xs = j.x;
    if (/µm\)/.test(xlab) && xs[n-1] < 1 && xs[0] < 1){ xs = xs.map(function(v){ return v*1000; }); xlab = xlab.replace('µm)', 'nm)'); j = { type:j.type, x:xs, y:j.y, ymin:j.ymin, ymax:j.ymax, invertY:j.invertY, binw:j.binw, xlabel:xlab, ylabel:j.ylabel }; }
    var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (i=0;i<n;i++){ if (j.x[i] < x0) x0 = j.x[i]; if (j.x[i] > x1) x1 = j.x[i]; if (j.y[i] < y0) y0 = j.y[i]; if (j.y[i] > y1) y1 = j.y[i]; }
    if (j.type === 'hist'){ x0 -= j.binw/2; x1 += j.binw/2; y0 = 0; y1 *= 1.05; }
    else if (j.type === 'scatter'){ var px = (x1-x0)*0.03, py = (y1-y0)*0.03; x0 -= px; x1 += px; y0 -= py; y1 += py; }
    if (j.ymin != null) y0 = j.ymin; if (j.ymax != null) y1 = j.ymax;
    function X(v){ return L + (v-x0)/(x1-x0)*(W-L-R); }
    function Y(v){ var t = (v-y0)/(y1-y0); if (j.invertY) t = 1-t; return H - B - Math.max(-0.02, Math.min(1.02, t))*(H-B-Tp); }
    var s = '<svg class="optic" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(j.ylabel+' en fonction de '+j.xlabel)+'">';
    var tx = ticks(x0, x1, 6), ty = ticks(y0, y1, 5);
    tx.v.forEach(function(v){ s += '<line class="cov-grid" x1="'+X(v)+'" y1="'+Tp+'" x2="'+X(v)+'" y2="'+(H-B)+'"/><text class="cov-tick" x="'+X(v)+'" y="'+(H-B+15)+'" text-anchor="middle">'+tl(v, tx.step)+'</text>'; });
    ty.v.forEach(function(v){ s += '<line class="cov-grid" x1="'+L+'" y1="'+Y(v)+'" x2="'+(W-R)+'" y2="'+Y(v)+'"/><text class="cov-tick" x="'+(L-6)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+tl(v, ty.step)+'</text>'; });
    s += '<line class="cov-axis" x1="'+L+'" y1="'+(H-B)+'" x2="'+(W-R)+'" y2="'+(H-B)+'"/><line class="cov-axis" x1="'+L+'" y1="'+Tp+'" x2="'+L+'" y2="'+(H-B)+'"/>';
    s += '<text class="cov-unit" x="'+((L+W-R)/2)+'" y="'+(H-8)+'" text-anchor="middle">'+esc(j.xlabel)+'</text><text class="cov-unit" transform="translate(13 '+((Tp+H-B)/2)+') rotate(-90)" text-anchor="middle">'+esc(ylab)+'</text>';
    if (j.type === 'line'){ var d = '', gapx = 6*(x1-x0)/n; /* trou entre détecteurs : on lève le crayon */ for (i=0;i<n;i++) d += ((i && j.x[i]-j.x[i-1] < gapx) ? 'L' : 'M') + X(j.x[i]).toFixed(1) + ' ' + Y(j.y[i]).toFixed(1); s += '<path d="'+d+'" fill="none" stroke="#3D6BE0" stroke-width="1.1" stroke-linejoin="round"/>'; }
    else if (j.type === 'scatter'){ for (i=0;i<n;i++) s += '<circle cx="'+X(j.x[i]).toFixed(1)+'" cy="'+Y(j.y[i]).toFixed(1)+'" r="1.3" fill="#3D6BE0" fill-opacity="0.5"/>'; }
    else { var bw = (X(x0 + j.binw) - X(x0)); for (i=0;i<n;i++){ var yy = Y(j.y[i]); s += '<rect x="'+(X(j.x[i]) - bw/2 + 0.5).toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+Math.max(1, bw-1).toFixed(1)+'" height="'+(H-B-yy).toFixed(1)+'" fill="#3D6BE0"/>'; } }
    return '<div class="svgwrap">' + s + '</svg></div>';
  }
  /* droits d'utilisation selon l'archive (vérifiés le 23 novembre 2026, détail dans LICENSES.md) */
  function rights(m){
    var a = (m.meta[0] || [])[1] || '';
    if (/Gaia Archive|Euclid|XMM-Newton Science Archive|Herschel Science Archive|Planck Legacy Archive/.test(a))
      return { t:'Licence CC BY-NC 3.0 IGO (archives scientifiques de l\'ESA)', u:'https://www.cosmos.esa.int/web/esdc/terms-and-conditions' };
    if (m.press) return { t:'Image de la NASA, libre d\'utilisation ; crédit demandé', u:'https://www.nasa.gov/nasa-brand-center/images-and-media/' };
    if (/MAST/.test(a)) return { t:'Sans droit d\'auteur revendiqué par le STScI ; crédit demandé', u:'https://www.stsci.edu/copyright' };
    return { t:'Données de la NASA, libres d\'utilisation ; crédit demandé', u:'https://www.nasa.gov/nasa-brand-center/images-and-media/' };
  }
  function realBlock(m){
    var body = m.type === 'image'
      ? '<img class="real-img" src="data/'+esc(m.file)+'" width="'+m.width+'" height="'+m.height+'" loading="lazy" alt="'+esc(m.alt || m.title)+'">'
      : '<div data-real-plot="'+esc(m.file)+'"><div class="cap">Chargement des mesures…</div></div>';
    return '<div class="real-item"><div class="ex-head"><span class="ex-title">'+esc(m.title)+'</span><span class="tag real">données réelles</span></div>' + body +
      '<div class="cap">'+esc(m.caption)+(m.type === 'image' && /MAST/.test(m.meta[0][1]) ? ' Les zones blanches sont hors du champ observé.' : '')+' Crédit : '+esc(m.credit)+'. '+(m.press ? 'Récupéré sur le site de la NASA le ' : 'Récupéré dans l\'archive le ')+esc(m.fetched.split('-').reverse().join('/'))+'. <a href="'+esc(rights(m).u)+'" target="_blank" rel="noopener">'+esc(rights(m).t)+'</a>.</div>' +
      '<details class="real-meta"><summary>Provenance et traitement</summary>' + table(m.meta) +
      '<div class="lnks"><a class="lnk" href="'+esc(m.url)+'" target="_blank" rel="noopener">'+(m.press ? 'Voir la page de l\'image' : /proposal|program/.test(m.url) ? 'Voir le programme d\'observation' : 'Ouvrir l\'archive')+'<em>'+esc(host(m.url))+'</em></a></div></details></div>';
  }
  /* un instrument peut avoir plusieurs produits : clés « obs/inst:image », « obs/inst:spectre », puis « obs/inst » */
  function real(tid, iid){
    var D = window.OBS_DATA || {}, base = tid + '/' + iid, list = [];
    [':image', ':spectre', ''].forEach(function(sfx){ if (D[base + sfx]) list.push(D[base + sfx]); });
    if (!list.length) return '';
    return '<div class="isec"><h4>'+(list.length > 1 ? 'Observations réelles' : 'Observation réelle')+'</h4>' + list.map(realBlock).join('') + '</div>';
  }

  function overview(tid){
    var d = INST_DATA[tid], s = '';
    s += '<div class="inst-head"><div class="inst-h"><div class="inst-name">Instruments de '+NAMES[tid]+'</div><div class="inst-full">'+d.instruments.length+' instruments ou fonctions. Cliquer une ligne du graphique ou une case pour ouvrir le détail.</div></div><p class="inst-sum">'+esc(d.summary)+'</p></div>';
    s += '<div class="inst-cols">';
    s += '<div class="isec"><h4>Couverture spectrale</h4>'+coverage(tid, null)+'<div class="cap">Plages tirées des pages d\'instruments, où chaque valeur renvoie à sa source.</div></div>';
    var f = fovBlock(tid, null);
    if (f) s += '<div class="isec"><h4>Champs de vue, à la même échelle</h4>'+f+'<div class="cap">Empreinte de chaque instrument sur le ciel. '+(bigFovTele(tid) ? 'Le disque en pointillé donne la taille apparente de la pleine Lune (31′).' : 'À titre de repère, la pleine Lune mesure environ 1 860″ : elle déborderait largement de ce cadre.')+'</div></div>';
    s += '<div class="isec wide"><h4>Instruments</h4><div class="icards">' + d.instruments.map(function(it){
      var r = it.bands ? wl(Math.min.apply(null, it.bands.map(function(b){return b.lo;}))) + ' – ' + wl(Math.max.apply(null, it.bands.map(function(b){return b.hi;}))) : 'guidage';
      return '<button class="icard" style="--c:'+it.color+'" data-inst="'+it.id+'"><span class="ic-n">'+esc(it.name)+'</span><span class="ic-k">'+esc(it.kind)+'</span><span class="ic-r">'+r+'</span></button>';
    }).join('') + '</div></div>';
    s += '<div class="isec wide"><h4>Archives et documentation</h4><div class="archs">' + d.archives.map(function(a){
      return '<a class="arch" href="'+esc(a.url)+'" target="_blank" rel="noopener"><span class="a-l">'+esc(a.label)+'</span><span class="a-d">'+esc(a.desc)+'</span><span class="a-u">'+esc(host(a.url))+'</span></a>';
    }).join('') + '</div></div></div>';
    return s;
  }

  function detail(tid, iid, fidx){
    var d = INST_DATA[tid], it = get(tid, iid), s = '';
    s += '<div class="inst-head"><div class="inst-h"><div class="inst-name">'+esc(it.name)+'</div><div class="inst-full">'+esc(it.full)+'</div><span class="kind">'+esc(it.kind)+'</span></div><div>'+(it.use ? '<p class="inst-use"><b>À quoi ça sert</b>'+esc(it.use)+'</p>' : '')+'<p class="inst-sum">'+esc(it.summary)+'</p>';
    if (it.bands) s += '<div class="inst-range">' + it.bands.map(function(b){ return '<span class="rng" style="--c:'+it.color+'"><b>'+esc(b.l)+'</b> '+wl(b.lo)+' – '+wl(b.hi)+'</span>'; }).join('') + '</div>';
    s += '</div></div><div class="inst-cols">';
    var nums = {}, nk = 0; it.specs.forEach(function(r){ [].concat(r[2] || []).forEach(function(x){ if (!nums[x]) nums[x] = ++nk; }); });
    s += '<div class="isec"><h4>Caractéristiques</h4>'+table(it.specs, nums)+'</div>';
    var srcCap = nk ? '<div class="cap">Plages et champs repris des caractéristiques ci-dessus ; sources en bas de page.</div>' : '';
    if (it.bands) s += '<div class="isec"><h4>Place dans le spectre</h4>'+coverage(tid, iid)+srcCap+'</div>';
    if (it.filters && it.filters.length) s += '<div class="isec"><h4>'+esc(it.filtersTitle||'Filtres')+'</h4><div id="fsec">'+filterPanel(tid, iid, fidx||0)+'</div></div>';
    var f = fovBlock(tid, iid);
    if (f) s += '<div class="isec"><h4>Champ de vue</h4>'+f+srcCap+'</div>';
    s += real(tid, iid);
    if (it.products) s += '<div class="isec"><h4>Produits de données</h4>'+table(it.products)+'</div>';
    if (it.example){
      s += '<div class="isec"><h4>Exemple de données</h4><div class="ex-head"><span class="ex-title">'+esc(it.example.title)+'</span><span class="tag '+(it.example.real?'real':'illus')+'">'+(it.example.real?'données réelles':'structure réelle, valeurs illustratives')+'</span></div>'+code(it.example.text)+'<div class="cap">'+esc(it.example.caption)+'</div></div>';
    }
    if (it.code) s += '<div class="isec"><h4>Accéder aux données</h4><div class="ex-head"><span class="ex-title">'+esc(it.code.title)+'</span></div>'+code(it.code.text)+'</div>';
    if (it.notes && it.notes.length) s += '<div class="isec"><h4>À savoir</h4><ul class="notes">'+it.notes.map(function(n){ return '<li>'+esc(n)+'</li>'; }).join('')+'</ul></div>';
    if (nk) s += '<div class="isec"><h4>Sources</h4>'+srcList(d, nums)+'</div>';
    s += '<div class="isec"><h4>Archive et documentation</h4><div class="lnks">' +
      [{l:d.archives[0].label, u:d.archives[0].url}].concat(it.docs||[]).map(function(l){ return '<a class="lnk" href="'+esc(l.u)+'" target="_blank" rel="noopener">'+esc(l.l)+'<em>'+esc(host(l.u))+'</em></a>'; }).join('') + '</div></div></div>';
    return s;
  }

  /* ---------- comparaison entre observatoires ---------- */
  /* champ le plus grand d'un observatoire au-delà de 1 200″ : la figure montre la pleine Lune (même règle que fovBlock) */
  function bigFovTele(tid){ var e = 0; INST_DATA[tid].instruments.forEach(function(it){ (it.fov||[]).forEach(function(f){ e = Math.max(e, Math.abs(f.dx||0)*2 + f.w, f.h); }); }); return e > 1200; }
  var SAMP = { swift:{ bat:'sans objet', xrt:'2,36″', uvot:'0,502″' }, xmm:{ epic:'1,1″ (MOS) · 4,1″ (pn)', rgs:'sans objet', om:'0,48″' }, kepler:{ phot:'3,98″' }, tess:{ cams:'21″' }, fermi:{ lat:'sans objet', gbm:'sans objet' }, spitzer:{ irac:'1,2″', irs:'1,8″ à 5,1″', mips:'2,55″ (24 µm) · 9,98″ (70 µm) · 16–18″ (160 µm)' }, chandra:{ acis:'0,492″', hrc:'≈ 0,4″ (résolution)', hetg:'lu par ACIS-S', letg:'lu par HRC-S ou ACIS-S' }, hubble:{ wfc3:'0,040″ (UVIS) · 0,13″ (IR)', acs:'0,05″ (WFC)', stis:'0,025″ (MAMA) · 0,05″ (CCD)', cos:'sans objet', fgs:'sans objet' },
               jwst:{ nircam:'0,031″ (SW) · 0,063″ (LW)', nirspec:'0,1″', miri:'0,11″', niriss:'0,066″', fgs:'≈ 0,069″' },
               euclid:{ vis:'0,1″', nisp:'0,3″' }, gaia:{ astro:'0,059″ × 0,177″', bprp:'sans objet', rvs:'sans objet' }, roman:{ wfi:'0,11″', cgi:'sans objet' } };
  var RES = { swift:{ bat:'≈ 7 keV', xrt:'≈ 140 eV à 6 keV' }, xmm:{ epic:'≈ 70 eV (MOS) · 80 eV (pn)', rgs:'Δλ ≈ 0,04 Å (ordre −1)', om:'≈ 180 (grisme)' }, fermi:{ lat:'ΔE/E ≈ 4 % à 5 GeV · 2 % à 196 GeV' }, spitzer:{ irs:'64 à 128 (SL, LL) · ≈ 600 (SH, LH)', mips:'15 à 25 (mode SED)' }, chandra:{ hetg:'65 à 1 070 (HEG) · 80 à 970 (MEG)', letg:'≥ 1 000 entre 50 et 160 Å', hrc:'E/ΔE ≈ 1 à 1 keV' }, hubble:{ wfc3:'130–210 (grismes IR)', stis:'500 à 114 000', cos:'1 500 à 24 000' },
              jwst:{ nircam:'≈ 1 600 (grisme LW)', nirspec:'100 à 2 700', miri:'100 à 3 250', niriss:'150 à 700' },
              euclid:{ nisp:'> 480 (grismes rouges)' }, gaia:{ bprp:'prisme, 3–27 nm/px', rvs:'≈ 11 700' }, roman:{ wfi:'80 à 180 (prisme) · ≈ 460 à 890 (grisme)' } };
  function range(it){ if (!it.bands) return 'guidage'; var lo = Math.min.apply(null, it.bands.map(function(b){return b.lo;})), hi = Math.max.apply(null, it.bands.map(function(b){return b.hi;}));
    return hi < 2e-5 ? ener(hi) + ' – ' + ener(lo) : wl(lo) + ' – ' + wl(hi); }   /* rayons gamma : en énergie, de la plus basse à la plus haute */
  function bigFov(it){ if (!it.fov || !it.fov.length) return 'sans objet'; var f = it.fov.slice().sort(function(a,b){ return b.w*b.h - a.w*a.h; })[0]; var n = it.fov.filter(function(x){ return x.w===f.w && x.h===f.h; }).length; return (n > 1 ? n+' × ' : '') + (f.circle ? 'Ø '+ang(f.w) : ang(f.w)+' × '+ang(f.h)); }

  /* instruments retenus par le filtre de type de la comparaison */
  function keepInst(it){ var ty = window.OBS_CMP && OBS_CMP.type; return !ty || it.type === ty; }
  function cmpCoverage(LIST){
    /* axe commun ajusté aux observatoires comparés ; barres colorées selon le type d'instrument (INST_TYPES) */
    var lo = 0.09, hi = 30; LIST.forEach(function(t){ lo = Math.min(lo, INST_DATA[t].axis.min); hi = Math.max(hi, INST_DATA[t].axis.max); });
    var W = 1000, L = 188, R = 14, ax = new Axis(lo, hi, L, W-R), y = 40, rows = [], seps = [];
    LIST.forEach(function(tid){
      var first = true; seps.push(y);
      INST_DATA[tid].instruments.forEach(function(it){
        if (!it.bands || !keepInst(it)) return;
        var lanes = [], placed = it.bands.map(function(b){
          var a = ax.x(b.lo), z = ax.x(b.hi), lane = 0;
          for (;; lane++){ var clash = (lanes[lane]||[]).some(function(o){ var ov = Math.min(z,o[1]) - Math.max(a,o[0]); return ov > 0.4*Math.min(z-a, o[1]-o[0]); }); if (!clash) break; }
          (lanes[lane] = lanes[lane] || []).push([a,z]); return { b:b, a:a, z:z, lane:lane };
        });
        var h = lanes.length*16 + 8; rows.push({ tid:tid, it:it, y:y, h:h, placed:placed, first:first }); first = false; y += h;
      });
      y += 6;
    });
    var H = y + 30, s = '<svg class="cov big" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Couverture spectrale de tous les instruments">' + GRAD + visibleBand(ax, 32, y-32);
    /* régions du spectre ; rayons gamma au-delà de ≈ 100 keV (λ < 1,24·10⁻⁵ µm) */
    var reg = lo < 1e-5 ? [['rayons gamma',lo,1.24e-5],['rayons X',1.24e-5,0.01],['ultraviolet',0.01,0.38]] : lo < 0.05 ? [['rayons X',lo,0.01],['ultraviolet',0.01,0.38]] : [['ultraviolet',0.09,0.38]];
    reg.concat([['visible',0.38,0.75],['proche IR',0.75,5],['IR moyen',5,30]], hi > 30 ? [['IR lointain',30,hi]] : []).forEach(function(r){
      s += '<text class="cov-reg" x="'+((ax.x(r[1])+ax.x(r[2]))/2)+'" y="14" text-anchor="middle">'+r[0]+'</text>';
      if (r[1] > lo) s += '<line class="cov-grid" stroke-dasharray="3 3" x1="'+ax.x(r[1])+'" y1="20" x2="'+ax.x(r[1])+'" y2="'+y+'"/>';
    });
    ax.ticks.forEach(function(v){ var x = ax.x(v); s += '<line class="cov-grid" x1="'+x+'" y1="32" x2="'+x+'" y2="'+y+'"/><text class="cov-tick" x="'+x+'" y="'+(y+15)+'" text-anchor="middle">'+ax.lab(v)+'</text>'; });
    s += '<line class="cov-axis" x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'"/><text class="cov-unit" x="'+(W-R)+'" y="'+(y+28)+'" text-anchor="end">'+unitText(ax)+'</text>';
    seps.forEach(function(v){ s += '<line class="cov-sep" x1="0" y1="'+(v-3)+'" x2="'+(W-R)+'" y2="'+(v-3)+'"/>'; });
    rows.forEach(function(r){
      s += '<g class="cov-row" data-jump="'+r.tid+':'+r.it.id+'"><rect x="0" y="'+r.y+'" width="'+W+'" height="'+r.h+'" fill="transparent"/>';
      if (r.first) s += '<rect x="0" y="'+(r.y+4)+'" width="4" height="13" fill="'+OBS[r.tid]+'"/><text class="cov-obs" x="8" y="'+(r.y+16)+'">'+NAMES[r.tid]+'</text>';
      s += '<g transform="translate(78 '+(r.y + r.h/2 - 7)+')">'+typeIcon(r.it.type, 14)+'</g><text class="cov-lab" x="96" y="'+(r.y + r.h/2 + 4)+'">'+esc(r.it.name)+'</text>';
      r.placed.forEach(function(p){
        var yy = r.y + 4 + p.lane*16, w = Math.max(3, p.z - p.a);
        s += '<rect x="'+p.a+'" y="'+yy+'" width="'+w+'" height="13" rx="2" fill="'+instType(r.it.type).color+'"><title>'+esc(NAMES[r.tid]+' '+r.it.name+' '+p.b.l+' : '+wl(p.b.lo)+' – '+wl(p.b.hi))+'</title></rect>';
        if (w > p.b.l.length*6.4 + 8) s += '<text class="cov-band" x="'+(p.a + w/2)+'" y="'+(yy+10)+'" text-anchor="middle">'+esc(p.b.l)+'</text>';
      });
      s += '</g>';
    });
    return '<div class="svgwrap">' + s + '</svg></div>';
  }

  function cmpFov(tids, legendMin){
    var items = [];
    tids.forEach(function(tid){ INST_DATA[tid].instruments.forEach(function(it){ if (keepInst(it)) (it.fov||[]).forEach(function(f){ items.push({ tid:tid, it:it, f:f }); }); }); });
    if (!items.length) return '<p class="cap">Aucun champ de vue pour cette sélection.</p>';
    var ext = 0; items.forEach(function(o){ ext = Math.max(ext, Math.abs(o.f.dx||0)*2 + o.f.w, o.f.h); });
    var moon = ext > 1200, S = 300, pad = 22, k = (S - 2*pad)/ext, c = S/2;
    var s = '<svg class="fov-svg" viewBox="0 0 '+S+' '+(S+18)+'" role="img" aria-label="Champs de vue à la même échelle"><rect x="0.5" y="0.5" width="'+(S-1)+'" height="'+(S-1)+'" fill="#F7F8F8" stroke="#98A1A7"/>';
    if (moon){ s += '<circle cx="'+c+'" cy="'+c+'" r="'+(1865/2*k)+'" fill="none" stroke="#3A4147" stroke-dasharray="3 3"/><text class="fov-barlab" x="'+c+'" y="'+(c - 1865/2*k + 14)+'" text-anchor="middle">pleine Lune</text>'; }
    items.sort(function(a,b){ return b.f.w*b.f.h - a.f.w*a.f.h; }).forEach(function(o){
      var w = Math.max(2.5, o.f.w*k), h = Math.max(2.5, o.f.h*k), x = c + (o.f.dx||0)*k - w/2, yy = c - h/2;
      var st = 'fill="'+OBS[o.tid]+'" fill-opacity="0.12" stroke="'+OBS[o.tid]+'" stroke-width="1.6" data-jump="'+o.tid+':'+o.it.id+'"';
      s += o.f.cells && (!o.f.solo || items.length === 1) ? cellRects(o.f, c + (o.f.dx||0)*k, c, k, st) : o.f.circle ? '<circle cx="'+c+'" cy="'+c+'" r="'+(w/2)+'" '+st+'/>' : '<rect x="'+x+'" y="'+yy+'" width="'+w+'" height="'+h+'" '+st+'/>';
    });
    var nice = [1,2,5,10,20,30,60,120,300,600,1200,1800,3600], bar = nice[0];
    for (var i=0;i<nice.length;i++) if (nice[i]*k <= S*0.34) bar = nice[i];
    s += '<line class="fov-bar" x1="'+pad+'" y1="'+(S-12)+'" x2="'+(pad+bar*k)+'" y2="'+(S-12)+'"/><text class="fov-barlab" x="'+(pad+bar*k+6)+'" y="'+(S-8)+'">'+ang(bar)+'</text></svg>';
    var seen = {}, leg = '<ul class="fov-leg">' + items.filter(function(o){ var key = o.tid+o.it.id+o.f.w+'x'+o.f.h; if (seen[key] || Math.max(o.f.w, o.f.h) < legendMin) return false; return (seen[key] = true); }).map(function(o){
      return '<li data-jump="'+o.tid+':'+o.it.id+'"><i style="background:'+OBS[o.tid]+'"></i>'+typeIcon(o.it.type, 12)+' '+esc(NAMES[o.tid]+' '+o.it.name + (o.f.l && o.f.l!==o.it.name && !/^Module|^Champ/.test(o.f.l) ? ', '+o.f.l : ''))+'<span>'+(o.f.circle ? 'Ø '+ang(o.f.w) : ang(o.f.w)+' × '+ang(o.f.h))+'</span></li>';
    }).join('') + '</ul>';
    return '<div class="fov">' + s + leg + '</div>';
  }

  /* « Comparer » en sous-pages : vue d'ensemble, domaine spectral, champs de vue, plans focaux, orbites, tableau.
     Le sélecteur de groupe (cmpSelector) est commun à toutes ; le filtre par type d'instrument, aux pages d'instruments. */
  var CMP_SECS = [['', 'Vue d\'ensemble', 'Tailles, masses, orbites, missions'], ['spectre', 'Domaine spectral', 'Couverture de chaque instrument'], ['champs', 'Champs de vue', 'À la même échelle'],
                  ['focal', 'Plans focaux', 'Détecteurs à la même échelle'], ['orbites', 'Orbites', 'Par famille d\'orbite'], ['tableau', 'Tableau', 'Tous les instruments du groupe']];
  function typeChips(LIST){
    var ty = OBS_CMP.type, used = {}, ninst = 0;
    LIST.forEach(function(t){ INST_DATA[t].instruments.forEach(function(it){ used[it.type] = (used[it.type] || 0) + 1; if (keepInst(it)) ninst++; }); });
    return { n:ninst, html:'<div class="isec"><h4>Types d\'instrument</h4><div class="tkey" role="group" aria-label="Filtrer par type d\'instrument">' +
      '<button class="chip" data-itype="" aria-pressed="' + !ty + '">Tous <small>' + Object.keys(used).reduce(function(a, k){ return a + used[k]; }, 0) + '</small></button>' +
      INST_TYPES.filter(function(x){ return used[x.id]; }).map(function(x){ return '<button class="chip" data-itype="' + x.id + '" aria-pressed="' + (ty === x.id) + '">' + typeIcon(x.id, 14) + ' ' + OBS_T(x.label) + ' <small>' + used[x.id] + '</small></button>'; }).join('') +
      '</div><div class="cap">Chaque instrument porte la couleur et le pictogramme de son type, sur toutes les figures et dans le tableau. ' + LIST.length + ' observatoire' + (LIST.length > 1 ? 's' : '') + ', ' + ninst + ' instrument' + (ninst > 1 ? 's' : '') + ' affichés.</div></div>' };
  }
  function cmpOverview(LIST){
    var maxM = 6.5, maxK = 17000;
    var rows = LIST.map(function(id){ var t = TELESCOPES.filter(function(x){ return x.id === id; })[0], c = t.cmp, f = window.FLEET && FLEET[id];
      return '<tr data-tele="' + id + '"><td class="o" style="--c:' + OBS[id] + '">' + NAMES[id] + '</td><td>' + (f ? f.life[0].slice(0, 4) + '–' + (f.life[1] ? f.life[1].slice(0, 4) : '') : t.year) + '</td>' +
        '<td>' + (c.mirror == null ? '<span class="na">sans miroir</span>' : '<div class="barcell"><i style="width:' + Math.round(c.mirror/maxM*54) + 'px"></i>' + OBS_NUM(String(c.mirror).replace('.', ',')) + ' m</div>') + '</td>' +
        '<td><div class="barcell"><i class="alt" style="width:' + Math.round(Math.min(c.mass, maxK)/maxK*54) + 'px"></i>' + (c.approx ? '≈ ' : '') + OBS_NUM(String(c.mass).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) + ' kg</div></td>' +
        '<td>' + esc(c.dim) + '</td><td>' + OBS_T((ORBIT_FAMILIES.filter(function(o){ return o.id === t.orbit; })[0] || {}).label || '') + '</td>' +
        '<td>' + (t.mission || []).map(function(m){ return OBS_T((MISSION_TYPES.filter(function(x){ return x.id === m; })[0] || {}).label || m); }).join(', ') + '</td>' +
        '<td>' + INST_DATA[id].instruments.length + '</td></tr>'; }).join('');
    return '<div class="isec"><h4>Les observatoires du groupe</h4><div class="tablewrap"><table class="ctable"><thead><tr><th>Observatoire</th><th>Observations</th><th>Miroir</th><th>Masse au lancement</th><th>Encombrement</th><th>Orbite</th><th>Mission</th><th>Instruments</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="cap">Cliquer une ligne ouvre les instruments de l\'observatoire. Les maquettes sont posées côte à côte, à l\'échelle, dans la sous-page « Tailles en 3D ».</div></div>';
  }
  function compare(sec){
    var LIST = cmpList().map(function(t){ return t.id; }), cur = CMP_SECS.filter(function(x){ return x[0] === (sec || ''); })[0] || CMP_SECS[0];
    var s = '<div class="inst-head cmp-head"><div class="inst-h"><div class="inst-name">' + cur[1] + '</div><div class="inst-full">Comparer : ce qui est comparable, sur les mêmes axes</div></div>' +
      '<div>' + cmpSelector() + '</div></div>';
    if (!sec) return s + cmpOverview(LIST);
    if (sec === 'orbites') return s + Orbits.renderCompare(OBS, NAMES, LIST);
    var tc = typeChips(LIST); s += tc.html;
    if (!tc.n) return s + '<p class="cap">Aucun instrument de ce type dans ce groupe.</p>';
    if (sec === 'spectre') return s + '<div class="isec"><h4>Couverture spectrale</h4>' + cmpCoverage(LIST) + '</div>';
    if (sec === 'focal') return s + (Optics.compareFocal(OBS, NAMES, LIST, keepInst) || '<p class="cap">Aucun plan focal à dessiner dans ce groupe.</p>');
    if (sec === 'champs'){
      var key = '<ul class="obs-key">' + LIST.map(function(t){ return '<li><i style="background:'+OBS[t]+'"></i>'+NAMES[t]+'</li>'; }).join('') + '</ul>';
      var big = 0, small = [];
      LIST.forEach(function(t){ var e = 0; INST_DATA[t].instruments.forEach(function(it){ if (keepInst(it)) (it.fov||[]).forEach(function(f){ e = Math.max(e, Math.abs(f.dx||0)*2 + f.w, f.h); }); }); big = Math.max(big, e); INST_DATA[t]._e = e; });
      LIST.forEach(function(t){ if (INST_DATA[t]._e > 0 && INST_DATA[t]._e < big/30) small.push(t); });
      return s + '<div class="isec"><h4>Champs de vue, à la même échelle</h4>'+key+'<div class="cmp-figs"><div><h5>Observatoires comparés</h5>'+cmpFov(LIST, big/40)+'</div>' +
        (small.length ? '<div><h5>Agrandissement : '+small.map(function(t){ return NAMES[t]; }).join(', ')+'</h5>'+cmpFov(small, 0)+'</div>' : '') + '</div>' +
        '<div class="cap">Champs à la même échelle ; pour les grands champs, la pleine Lune sert de repère.'+(small.length ? ' Les plus petits champs sont agrandis à droite.' : '')+' Le champ de Gaia est une valeur approchée.</div></div>';
    }
    var rows = '';
    LIST.forEach(function(tid){
      var first = true;
      INST_DATA[tid].instruments.forEach(function(it){
        if (!keepInst(it)) return;
        var T = instType(it.type);
        rows += '<tr data-jump="'+tid+':'+it.id+'"'+(first?' class="first"':'')+'><td class="o" style="--c:'+OBS[tid]+'">'+(first?NAMES[tid]:'')+'</td><td class="n">'+esc(it.name)+'</td><td class="ty">'+typeIcon(it.type, 14)+' '+OBS_T(T.label)+'<small>'+esc(it.kind)+'</small></td><td>'+range(it)+'</td><td>'+bigFov(it)+'</td><td>'+esc((SAMP[tid]||{})[it.id]||'—')+'</td><td>'+esc((RES[tid]||{})[it.id]||'imagerie seule')+'</td></tr>';
        first = false;
      });
    });
    return s + '<div class="isec"><h4>Tableau comparatif</h4><div class="tablewrap"><table class="ctable"><thead><tr><th>Observatoire</th><th>Instrument</th><th>Type</th><th>Domaine spectral</th><th>Champ de vue</th><th>Échantillonnage par pixel</th><th>Résolution spectrale R</th></tr></thead><tbody>'+rows+'</tbody></table></div>' +
      '<div class="cap">R = λ/Δλ. « Imagerie seule » : l\'instrument n\'a pas de mode spectroscopique.</div></div>';
  }
  /* même navigation que l'en-tête de la vue 3D : domaines spectraux, puis observatoires du domaine choisi */
  function pillsFor(cur){
    return domRow(cur === 'comparer' ? null : cur) + '<div class="trow">' + domList(cur).map(function(t){
      return '<button class="pill'+(t.id===cur?' on':'')+'" data-tele="'+t.id+'">'+NAMES[t.id]+'</button>'; }).join('') +
      '</div>'; }
  function renderCompare(sec){
    copyStore = [];
    var nav = CMP_SECS.map(function(x){ return '<button class="nav-i' + ((sec || '') === x[0] ? ' on' : '') + '" data-cmpsec="' + x[0] + '"><span class="n">' + x[1] + '</span><span class="k">' + x[2] + '</span></button>'; }).join('') +
      '<button class="nav-i" data-go="comparer"><span class="n">Tailles en 3D</span><span class="k">Les maquettes côte à côte, à l\'échelle</span></button>';
    return { pills:'', nav:nav, main:compare(sec), sel:null };
  }

  function render(tid, sel, fidx){
    copyStore = [];
    var d = INST_DATA[tid];
    if (sel && sel !== 'optique' && sel !== 'orbite' && sel !== 'mission' && !get(tid, sel)) sel = null;
    var pills = pillsFor(tid);
    var nav = '<button class="nav-i'+(!sel?' on':'')+'" data-inst=""><span class="n">Vue d\'ensemble</span><span class="k">Spectre, champs de vue, archives</span></button>' +
      (window.MISSION && MISSION[tid] ? '<button class="nav-i'+(sel==='mission'?' on':'')+'" data-inst="mission"><span class="n">Mission et traitements</span><span class="k">Déroulé, exploitation, chaîne de traitement</span></button>' : '') +
      '<button class="nav-i'+(sel==='optique'?' on':'')+'" data-inst="optique"><span class="n">Trajet de la lumière</span><span class="k">Schéma optique, plan focal</span></button>' +
      '<button class="nav-i'+(sel==='orbite'?' on':'')+'" data-inst="orbite"><span class="n">Orbite</span><span class="k">Trajectoire réelle, balayage</span></button>' +
      d.instruments.map(function(it){ return '<button class="nav-i'+(it.id===sel?' on':'')+'" style="--c:'+it.color+'" data-inst="'+it.id+'"><span class="n">'+esc(it.name)+'</span><span class="k">'+esc(it.kind)+'</span></button>'; }).join('');
    return { pills:pills, nav:nav, main: sel === 'mission' ? '<div class="inst-mission">' + window.OBS_MISSION(tid) + '</div>' : sel === 'orbite' ? Orbits.render(tid, NAMES[tid]) : sel === 'optique' ? Optics.render(tid, NAMES[tid], window.OBS_OPT || null) : sel ? detail(tid, sel, fidx) : overview(tid), sel:sel };
  }

  return { ORDER:ORDER, NAMES:NAMES, OBS:OBS, plot:plot, pills:pillsFor, render:render, renderCompare:renderCompare, filterPanel:filterPanel, getCopy:function(i){ return copyStore[i]; } };
})();
