window.PROJECTS = [
  { id: 'grubhub', station: 0, poster: ['Campus dining,', 'made clear'], name: 'Grubhub redesign', kind: 'Product design', short: 'Grubhub',
    line: 'Making campus dining hours, allergens, macronutrients and payment easy to find.' },
  { id: 'probe', station: 2, poster: ['Nutrition', 'past calories'], name: 'Probe', kind: 'App, in progress', short: 'Probe',
    line: 'A food journal that looks beyond calories.' },
  { id: 'faebler', station: 1, poster: ['A look for a', 'whole website'], name: 'Faebler', kind: 'Brand and images', short: 'Faebler',
    line: 'Setting the visual style and page layouts for a company website.' },
  { id: 'drawings', station: 3, poster: ['Made by hand'], name: 'Drawings', kind: 'Drawing and painting', short: 'Drawings',
    line: 'Work by hand: painting, drawing and drafting.' }
];
window.detailHTML = p => `<header class="d-head"><p class="d-kind">${p.kind}</p><h1 tabindex="-1">${p.name}</h1><p class="d-line">${p.line}</p><dl></dl></header><div class="d-next"></div>`
