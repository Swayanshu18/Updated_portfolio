/** inline script for <head>: applies the saved theme before paint (no flash) */
export const themeInitScript = `try{if(localStorage.getItem('theme')==='terminal')document.documentElement.dataset.theme='terminal'}catch(e){}`;
