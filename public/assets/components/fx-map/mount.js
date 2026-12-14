// Monte le plan des rues (fx-map du kit) : init(root) de component.js, comme le prévoit le kit.
const roots = document.querySelectorAll('.cx-map');
if (roots.length) import('./component.js').then(({ default: init }) => roots.forEach((root) => init(root)));
