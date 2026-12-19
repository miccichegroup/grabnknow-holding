/* where a scanned code sends people. Set apple_url in counter/codes.json and rebuild when the app is live. */
var GNK_APPLE="",GNK_PT="";
function gnkDest(code){var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(!GNK_APPLE)return '/';
if(ios)return GNK_APPLE+(GNK_APPLE.indexOf('?')<0?'?':'&')+(GNK_PT?'pt='+encodeURIComponent(GNK_PT)+'&':'')+'ct='+encodeURIComponent(code);
return '/app';}
