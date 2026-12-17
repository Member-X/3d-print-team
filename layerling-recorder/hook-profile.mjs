const P = [[0,0],[4,0],[4,18],[30,18],[40,28],[37.2,30.8],[28.4,22],[4,22],[4,60],[0,60]];
export const HOOK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 60" width="40mm" height="60mm"><path d="M ${P.map(([x,y])=>`${x} ${60-y}`).join(" L ")} Z" fill="#000"/></svg>`;
