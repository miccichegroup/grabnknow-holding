/* where a scanned code sends people: iPhone/iPad to the App Store (with ct=<code>), everyone else to /app. */
var GNK_APPLE="https://apps.apple.com/app/id6837541245",GNK_PT="";
function gnkDest(code){var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(!GNK_APPLE)return '/';
if(ios)return GNK_APPLE+(GNK_APPLE.indexOf('?')<0?'?':'&')+(GNK_PT?'pt='+encodeURIComponent(GNK_PT)+'&':'')+'ct='+encodeURIComponent(code);
return '/app';}
