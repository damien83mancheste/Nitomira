'use strict';
// Only the fixed destination in this document may be opened.
const target = document.querySelector('#next').href;
const anchor = ['#android','#ios','#apple-setup','#setup'].includes(location.hash) && new URL(target).hostname==='nitomira-download.nitomira.workers.dev' ? location.hash : '';
location.replace(target+anchor);
