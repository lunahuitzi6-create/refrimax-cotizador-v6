'use strict';
/* Ficha de sucursal: llena el listado y los datos de la sucursal elegida (archivo que faltaba en el paquete) */
(function () {
  const B = (window.REFRIMAX_BRANCHES || []).filter(b => b.name && b.name !== '#N/A');
  const $ = id => document.getElementById(id), label = b => `${b.name} ${b.code}`.trim();
  const dl = $('branches'); if (dl) dl.innerHTML = B.map(b => `<option value="${label(b).replace(/"/g, '&quot;')}">`).join('');
  const norm = t => (t || '').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
  const find = v => { v = norm(v); if (!v) return null; return B.find(b => norm(label(b)) === v) || B.find(b => b.code === v) || B.find(b => norm(b.name) === v) || null; };
  const set = (id, t) => { const e = $(id); if (e) e.textContent = t || '—'; };
  window.updateBranchCard = function () {
    const b = find(($('branch') || {}).value);
    set('branch-status', b ? 'Sucursal encontrada' : 'Selecciona una sucursal del listado');
    set('branch-legal', b && b.legal); set('branch-rfc', b && b.rfc); set('branch-address', b && b.address); set('branch-fiscal', b && b.fiscal);
    set('branch-supervisor', b && b.supervisor); set('branch-zone', b && b.zoneSupervisor); set('branch-support', b && b.support);
    const card = $('branch-card'); if (card) card.classList.toggle('found', !!b);
    const det = $('p-branch-detail'), print = $('printLegal');
    if (det) det.innerHTML = b && print && print.checked ? `<b>${b.legal}</b><br>${b.address}` : '';
  };
  document.addEventListener('DOMContentLoaded', () => { const p = $('printLegal'); if (p) p.addEventListener('change', () => window.update ? window.update() : window.updateBranchCard()); });
  ['input', 'change'].forEach(ev => document.addEventListener(ev, e => { if (e.target && e.target.id === 'branch') window.updateBranchCard(); }));
})();
