// Liquid glass: bends the backdrop near an element's edges like a lens, with a slight
// split between colour channels so light seems to refract.
//
// Mark an element with `data-glass` (optionally `data-glass="70"` for the strength).
// Its look (tint, rim light, fallback blur) comes from the .glass classes in global.css.
// Only Chromium can use an SVG filter in backdrop-filter, so other browsers keep that
// plain frosted fallback.

const SVG_NS = 'http://www.w3.org/2000/svg';
const chromium = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } })
  .userAgentData?.brands.some((b) => b.brand === 'Chromium');

if (chromium) {
  const host = document.createElementNS(SVG_NS, 'svg');
  host.setAttribute('aria-hidden', 'true');
  host.setAttribute('width', '0');
  host.setAttribute('height', '0');
  host.style.position = 'absolute';
  document.body.append(host);

  // A displacement map: red and blue gradients push pixels outward at the edges,
  // while a blurred mid-grey centre leaves the middle undistorted.
  const map = (w: number, h: number, r: number) => {
    const edge = Math.min(w, h) * 0.08;
    const svg = `<svg xmlns="${SVG_NS}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs>
        <linearGradient id="x" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#000"/><stop offset="100%" stop-color="#f00"/></linearGradient>
        <linearGradient id="y" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#000"/><stop offset="100%" stop-color="#00f"/></linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="#000"/>
      <rect width="${w}" height="${h}" rx="${r}" fill="url(#x)"/>
      <rect width="${w}" height="${h}" rx="${r}" fill="url(#y)" style="mix-blend-mode:difference"/>
      <rect x="${edge}" y="${edge}" width="${w - edge * 2}" height="${h - edge * 2}" rx="${Math.max(r - edge, 0)}" fill="hsl(0 0% 50% / 0.94)" style="filter:blur(${Math.max(edge * 0.9, 4)}px)"/>
    </svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  };

  // One displacement per colour channel, each a little stronger, then screened back together.
  const channel = (scale: number, matrix: string, name: string) => `
    <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale}" xChannelSelector="R" yChannelSelector="B" result="d${name}"/>
    <feColorMatrix in="d${name}" type="matrix" values="${matrix}" result="${name}"/>`;

  let count = 0;
  const apply = (el: HTMLElement) => {
    const { width, height } = el.getBoundingClientRect();
    if (width < 2 || height < 2) return;
    const w = Math.round(width);
    const h = Math.round(height);
    const radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2);
    const strength = Number(el.dataset.glass) || 60;
    const id = el.dataset.glassId ?? `liquid-glass-${count++}`;
    el.dataset.glassId = id;

    host.querySelector(`#${id}`)?.remove();
    const filter = document.createElementNS(SVG_NS, 'filter');
    filter.id = id;
    filter.setAttribute('color-interpolation-filters', 'sRGB');
    filter.setAttribute('x', '0');
    filter.setAttribute('y', '0');
    filter.setAttribute('width', '100%');
    filter.setAttribute('height', '100%');
    filter.innerHTML = `
      <feImage href="${map(w, h, radius)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/>
      ${channel(-strength, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', 'r')}
      ${channel(-strength - 6, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', 'g')}
      ${channel(-strength - 12, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0', 'b')}
      <feBlend in="r" in2="g" mode="screen" result="rg"/>
      <feBlend in="rg" in2="b" mode="screen" result="rgb"/>
      <feGaussianBlur in="rgb" stdDeviation="0.5"/>`;
    host.append(filter);

    const value = `url(#${id}) blur(3px) saturate(165%) brightness(1.06)`;
    el.style.backdropFilter = value;
    el.style.setProperty('-webkit-backdrop-filter', value);
  };

  const all = () => [...document.querySelectorAll<HTMLElement>('[data-glass]')];
  // Size changes (resize, the mobile menu opening) rebuild that element's filter.
  const ro = new ResizeObserver((entries) => entries.forEach((e) => apply(e.target as HTMLElement)));
  all().forEach((el) => ro.observe(el));
  document.documentElement.classList.add('liquid-glass');
}
