/* ==========================================================
   MANUAL-DOT · Punto interactivo anclado
========================================================== */
class ManualDot extends HTMLElement {
  connectedCallback() {
    this.classList.add('dot');
    this.setAttribute('role', 'button');
    this.setAttribute('tabindex', '0');
    if (!this.textContent.trim()) this.textContent = '?';

    this.addEventListener('click', (e) => { e.stopPropagation(); this._toggleTip(); });
  }

  _toggleTip() {
    document.querySelectorAll('.manual-dot-tip.show').forEach(t => {
      if (t !== this._tipEl) t.classList.remove('show');
    });

    if (!this._tipEl) {
      this._tipEl = document.createElement('div');
      this._tipEl.className = 'manual-dot-tip';
      this._tipEl.textContent = this.getAttribute('tip') || '';
      document.body.appendChild(this._tipEl);
    }

    const isOpen = this._tipEl.classList.toggle('show');
    if (isOpen) this._positionTip();
  }

  _positionTip() {
    const dotRect = this.getBoundingClientRect();
    const tip = this._tipEl;
    tip.style.display = 'block';
    const tipRect = tip.getBoundingClientRect();

    let top  = dotRect.bottom + 10;
    let left = dotRect.left + dotRect.width / 2 - tipRect.width / 2;

    if (left < 10) left = 10;
    if (left + tipRect.width > window.innerWidth - 10) left = window.innerWidth - tipRect.width - 10;
    
    tip.style.top  = `${top}px`;
    tip.style.left = `${left}px`;
  }
}

if (!customElements.get('manual-dot')) {
  customElements.define('manual-dot', ManualDot);
}

// Calcula dónde va cada punto
window.positionDots = function(container) {
  const base = container.querySelector('.mockup-phone');
  if (!base) return;

  const baseRect = base.getBoundingClientRect();
  if (baseRect.width === 0) return;

  container.querySelectorAll('manual-dot[anchor]').forEach(dot => {
    const target = container.querySelector('#' + dot.getAttribute('anchor'));
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const top  = ((rect.top + rect.height / 2) - baseRect.top) / baseRect.height * 100;
    const left = ((rect.left + rect.width / 2) - baseRect.left) / baseRect.width * 100;

    dot.style.top  = `${top}%`;
    dot.style.left = `${left}%`;
  });
};

window.addEventListener('resize', () => {
  document.querySelectorAll('.visual-stage').forEach(window.positionDots);
});