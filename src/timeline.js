/* Frise commune (page d'accueil, piste e) : une entrée par observatoire, tirée de TELESCOPES et de FLEET (dates de vie).
   Lu seulement par socle/data/timeline.js au moment de la construction (écrit data/timeline.json) ; pas chargé par la page.
   Date de lancement : FLEET[id].life[0], sourcée par la ligne « Lancement » de la fiche (première clé), sinon par la source
   de LAUNCH_REF ci-dessous (fiche officielle qui donne la date) ; fin : life[1], sourcée par life[2]. */
var LAUNCH_REF = { hubble:'nasa', gaia:'fs', jwst:'fs', euclid:'e1' };
function TIMELINE(){
  var en = OBS_LANG === 'en';
  function ref(t, k){ var r = fleetRefs(t.id)[k]; if (!r) return null; var e = en && EN_TELE[t.id] && EN_TELE[t.id].refs && EN_TELE[t.id].refs[k];
    return { t:e || r.t, p:r.p, u:r.u }; }
  return TELESCOPES.map(function(t){
    var life = FLEET[t.id].life, row = null;
    t.sections.forEach(function(s){ s.rows.forEach(function(r){ if (!row && r[0] === 'Lancement') row = r; }); });
    var k = row ? String(row[2]).split(',')[0] : LAUNCH_REF[t.id];
    return { id:t.id, name:t.name, short:t.short, start:life[0], end:life[1] || null, src:ref(t, k), endSrc:life[1] ? ref(t, life[2]) : null,
      agency:en && EN_TELE[t.id] ? EN_TELE[t.id].agency : t.agency, targets:['universe'], events:[] };
  });
}
