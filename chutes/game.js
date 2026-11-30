'use strict';

const BOARD={width:3600,height:3600};
// Grid edges exactly match the isolated artwork frame (source 1254px square).
const GRID={left:101*3600/1254,top:131*3600/1254,width:1054*3600/1254,height:1014*3600/1254,tileWidth:105.4*3600/1254,tileHeight:101.4*3600/1254};
const DISPLAY_CAL_WIDTH=1823;
const BU_PER_PX=BOARD.width/DISPLAY_CAL_WIDTH;

const ASSETS={
 pits:[{src:'imgs/pit1.png',w:268,h:274},{src:'imgs/pit2.png',w:266,h:276},{src:'imgs/pit3.png',w:282,h:273}],
 pitExit:{src:'imgs/pit_exit.png',w:284,h:289},
 diag1:{src:'imgs/diag1.png',w:353,h:315},diag2:{src:'imgs/diag2.png',w:316,h:312},
 tree2:{src:'imgs/2lvl_tree.png',w:293,h:417,levels:2,dxPx:0,dyPx:10},
 tree3:{src:'imgs/3lvl_tree.png',w:288,h:585,levels:3,dxPx:5,dyPx:4},
 tree4:{src:'imgs/4lvl_tree.png',w:370,h:713,levels:4,dxPx:37,dyPx:-7},
 pieces:[{src:'imgs/green_piece.png',w:259,h:489},{src:'imgs/yellow_piece.png',w:265,h:485},{src:'imgs/red_piece.png',w:268,h:490},{src:'imgs/blue_piece.png',w:270,h:490}],
 dice:[{"src":"data:image/svg+xml;charset=utf-8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20260%20275%22%20width%3D%22260%22%20height%3D%22275%22%3E%0A%20%3Ctitle%3EDice%20result%201%3C%2Ftitle%3E%0A%20%3Cdefs%3E%0A%20%20%3ClinearGradient%20id%3D%22top-stripes%22%20x1%3D%220%25%22%20y1%3D%2210%25%22%20x2%3D%2298%25%22%20y2%3D%2275%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91617%22%2F%3E%3Cstop%20offset%3D%2232%25%22%20stop-color%3D%22%23da2623%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2236%25%22%20stop-color%3D%22%23e8a21a%22%2F%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23f0c52a%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%23299e48%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230c783e%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22red-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%2290%25%22%20y2%3D%2280%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91612%22%2F%3E%3Cstop%20offset%3D%2247%25%22%20stop-color%3D%22%23a51e13%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2253%25%22%20stop-color%3D%22%23c58b1d%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a57215%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22green-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23308949%22%2F%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23146c38%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2307401f%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3CradialGradient%20id%3D%22pip-dark%22%20cx%3D%2231%25%22%20cy%3D%2226%25%22%20r%3D%2277%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233c4140%22%2F%3E%3Cstop%20offset%3D%2235%25%22%20stop-color%3D%22%23131a18%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23030707%22%2F%3E%0A%20%20%3C%2FradialGradient%3E%0A%20%20%3Cfilter%20id%3D%22soft-shadow%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%224%22%2F%3E%3C%2Ffilter%3E%0A%20%20%3Cfilter%20id%3D%22wear%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%0A%20%20%20%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.16%22%20numOctaves%3D%222%22%20seed%3D%229%22%20result%3D%22noise%22%2F%3E%0A%20%20%20%3CfeColorMatrix%20type%3D%22saturate%22%20values%3D%220%22%2F%3E%0A%20%20%20%3CfeComponentTransfer%3E%3CfeFuncA%20type%3D%22linear%22%20slope%3D%22.12%22%2F%3E%3C%2FfeComponentTransfer%3E%0A%20%20%3C%2Ffilter%3E%0A%20%20%3CclipPath%20id%3D%22cube%22%3E%3Cpath%20d%3D%22M126%2012%20Q133%2011%20140%2015%20L237%2064%20Q242%2067%20242%2073%20L242%20194%20Q242%20200%20236%20204%20L145%20255%20Q141%20258%20136%20256%20L19%20203%20Q12%20199%2012%20191%20L12%2099%20Q12%2094%2017%2089%20L119%2016%20Q122%2013%20126%2012Z%22%2F%3E%3C%2FclipPath%3E%0A%20%3C%2Fdefs%3E%0A%20%0A%20%3Cpath%20d%3D%22M12%2093L140%20155L140%20258L12%20202Z%22%20fill%3D%22url(%23red-face)%22%20stroke%3D%22%23593716%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M140%20155L242%2070L242%20200L140%20258Z%22%20fill%3D%22url(%23green-face)%22%20stroke%3D%22%23224b21%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M126%2012L242%2070L140%20155L12%2093Z%22%20fill%3D%22url(%23top-stripes)%22%20stroke%3D%22%23bc8a3f%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cg%20clip-path%3D%22url(%23cube)%22%3E%3Crect%20x%3D%2212%22%20y%3D%2212%22%20width%3D%22235%22%20height%3D%22247%22%20filter%3D%22url(%23wear)%22%20opacity%3D%22.8%22%2F%3E%3C%2Fg%3E%0A%20%3C!--%20Consistent%20orthogonal%20side%20faces%2C%20following%20a%20standard%20die%20with%20opposite%20faces%201%2F6%2C%202%2F5%20and%203%2F4.%20--%3E%0A%20%3Cg%20id%3D%22left-side%22%20data-pips%3D%222%22%3E%3Cg%20transform%3D%22translate(43.36%20134.00)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(108.64%20219.21)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22right-side%22%20data-pips%3D%223%22%3E%3Cg%20transform%3D%22translate(164.99%20160.48)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(191.00%20170.75)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(217.01%20184.60)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22roll-result%22%20data-pips%3D%221%22%3E%3Cg%20transform%3D%22translate(130.00%2082.50)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cpath%20d%3D%22M19%2090L123%2017Q126%2015%20130%2017L235%2068%22%20fill%3D%22none%22%20stroke%3D%22%23fff1ba%22%20stroke-width%3D%223.5%22%20opacity%3D%22.67%22%20stroke-linecap%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M15%20103L15%20192Q15%20195%2021%20199%22%20fill%3D%22none%22%20stroke%3D%22%23e7b56a%22%20stroke-width%3D%223%22%20opacity%3D%22.6%22%2F%3E%0A%20%3Cpath%20d%3D%22M141%20159L141%20248L234%20199%22%20fill%3D%22none%22%20stroke%3D%22%23c0eb86%22%20stroke-width%3D%222.1%22%20opacity%3D%22.53%22%2F%3E%0A%20%3Cpath%20d%3D%22M237%2078L237%20192%22%20fill%3D%22none%22%20stroke%3D%22%23c6fbb0%22%20stroke-width%3D%222.1%22%20opacity%3D%22.42%22%2F%3E%0A%3C%2Fsvg%3E","w":260,"h":275},{"src":"data:image/svg+xml;charset=utf-8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20260%20275%22%20width%3D%22260%22%20height%3D%22275%22%3E%0A%20%3Ctitle%3EDice%20result%202%3C%2Ftitle%3E%0A%20%3Cdefs%3E%0A%20%20%3ClinearGradient%20id%3D%22top-stripes%22%20x1%3D%220%25%22%20y1%3D%2210%25%22%20x2%3D%2298%25%22%20y2%3D%2275%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91617%22%2F%3E%3Cstop%20offset%3D%2232%25%22%20stop-color%3D%22%23da2623%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2236%25%22%20stop-color%3D%22%23e8a21a%22%2F%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23f0c52a%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%23299e48%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230c783e%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22red-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%2290%25%22%20y2%3D%2280%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91612%22%2F%3E%3Cstop%20offset%3D%2247%25%22%20stop-color%3D%22%23a51e13%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2253%25%22%20stop-color%3D%22%23c58b1d%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a57215%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22green-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23308949%22%2F%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23146c38%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2307401f%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3CradialGradient%20id%3D%22pip-dark%22%20cx%3D%2231%25%22%20cy%3D%2226%25%22%20r%3D%2277%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233c4140%22%2F%3E%3Cstop%20offset%3D%2235%25%22%20stop-color%3D%22%23131a18%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23030707%22%2F%3E%0A%20%20%3C%2FradialGradient%3E%0A%20%20%3Cfilter%20id%3D%22soft-shadow%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%224%22%2F%3E%3C%2Ffilter%3E%0A%20%20%3Cfilter%20id%3D%22wear%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%0A%20%20%20%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.16%22%20numOctaves%3D%222%22%20seed%3D%229%22%20result%3D%22noise%22%2F%3E%0A%20%20%20%3CfeColorMatrix%20type%3D%22saturate%22%20values%3D%220%22%2F%3E%0A%20%20%20%3CfeComponentTransfer%3E%3CfeFuncA%20type%3D%22linear%22%20slope%3D%22.12%22%2F%3E%3C%2FfeComponentTransfer%3E%0A%20%20%3C%2Ffilter%3E%0A%20%20%3CclipPath%20id%3D%22cube%22%3E%3Cpath%20d%3D%22M126%2012%20Q133%2011%20140%2015%20L237%2064%20Q242%2067%20242%2073%20L242%20194%20Q242%20200%20236%20204%20L145%20255%20Q141%20258%20136%20256%20L19%20203%20Q12%20199%2012%20191%20L12%2099%20Q12%2094%2017%2089%20L119%2016%20Q122%2013%20126%2012Z%22%2F%3E%3C%2FclipPath%3E%0A%20%3C%2Fdefs%3E%0A%20%0A%20%3Cpath%20d%3D%22M12%2093L140%20155L140%20258L12%20202Z%22%20fill%3D%22url(%23red-face)%22%20stroke%3D%22%23593716%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M140%20155L242%2070L242%20200L140%20258Z%22%20fill%3D%22url(%23green-face)%22%20stroke%3D%22%23224b21%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M126%2012L242%2070L140%20155L12%2093Z%22%20fill%3D%22url(%23top-stripes)%22%20stroke%3D%22%23bc8a3f%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cg%20clip-path%3D%22url(%23cube)%22%3E%3Crect%20x%3D%2212%22%20y%3D%2212%22%20width%3D%22235%22%20height%3D%22247%22%20filter%3D%22url(%23wear)%22%20opacity%3D%22.8%22%2F%3E%3C%2Fg%3E%0A%20%3C!--%20Consistent%20orthogonal%20side%20faces%2C%20following%20a%20standard%20die%20with%20opposite%20faces%201%2F6%2C%202%2F5%20and%203%2F4.%20--%3E%0A%20%3Cg%20id%3D%22left-side%22%20data-pips%3D%226%22%3E%3Cg%20transform%3D%22translate(43.36%20134.00)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(108.64%20164.88)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(43.36%20189.91)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(108.64%20219.21)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(43.36%20161.95)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(108.64%20192.05)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22right-side%22%20data-pips%3D%223%22%3E%3Cg%20transform%3D%22translate(164.99%20160.48)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(191.00%20170.75)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(217.01%20184.60)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22roll-result%22%20data-pips%3D%222%22%3E%3Cg%20transform%3D%22translate(127.77%2045.89)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(133.83%20119.65)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cpath%20d%3D%22M19%2090L123%2017Q126%2015%20130%2017L235%2068%22%20fill%3D%22none%22%20stroke%3D%22%23fff1ba%22%20stroke-width%3D%223.5%22%20opacity%3D%22.67%22%20stroke-linecap%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M15%20103L15%20192Q15%20195%2021%20199%22%20fill%3D%22none%22%20stroke%3D%22%23e7b56a%22%20stroke-width%3D%223%22%20opacity%3D%22.6%22%2F%3E%0A%20%3Cpath%20d%3D%22M141%20159L141%20248L234%20199%22%20fill%3D%22none%22%20stroke%3D%22%23c0eb86%22%20stroke-width%3D%222.1%22%20opacity%3D%22.53%22%2F%3E%0A%20%3Cpath%20d%3D%22M237%2078L237%20192%22%20fill%3D%22none%22%20stroke%3D%22%23c6fbb0%22%20stroke-width%3D%222.1%22%20opacity%3D%22.42%22%2F%3E%0A%3C%2Fsvg%3E","w":260,"h":275},{"src":"data:image/svg+xml;charset=utf-8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20260%20275%22%20width%3D%22260%22%20height%3D%22275%22%3E%0A%20%3Ctitle%3EDice%20result%203%3C%2Ftitle%3E%0A%20%3Cdefs%3E%0A%20%20%3ClinearGradient%20id%3D%22top-stripes%22%20x1%3D%220%25%22%20y1%3D%2210%25%22%20x2%3D%2298%25%22%20y2%3D%2275%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91617%22%2F%3E%3Cstop%20offset%3D%2232%25%22%20stop-color%3D%22%23da2623%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2236%25%22%20stop-color%3D%22%23e8a21a%22%2F%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23f0c52a%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%23299e48%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230c783e%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22red-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%2290%25%22%20y2%3D%2280%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91612%22%2F%3E%3Cstop%20offset%3D%2247%25%22%20stop-color%3D%22%23a51e13%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2253%25%22%20stop-color%3D%22%23c58b1d%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a57215%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22green-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23308949%22%2F%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23146c38%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2307401f%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3CradialGradient%20id%3D%22pip-dark%22%20cx%3D%2231%25%22%20cy%3D%2226%25%22%20r%3D%2277%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233c4140%22%2F%3E%3Cstop%20offset%3D%2235%25%22%20stop-color%3D%22%23131a18%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23030707%22%2F%3E%0A%20%20%3C%2FradialGradient%3E%0A%20%20%3Cfilter%20id%3D%22soft-shadow%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%224%22%2F%3E%3C%2Ffilter%3E%0A%20%20%3Cfilter%20id%3D%22wear%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%0A%20%20%20%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.16%22%20numOctaves%3D%222%22%20seed%3D%229%22%20result%3D%22noise%22%2F%3E%0A%20%20%20%3CfeColorMatrix%20type%3D%22saturate%22%20values%3D%220%22%2F%3E%0A%20%20%20%3CfeComponentTransfer%3E%3CfeFuncA%20type%3D%22linear%22%20slope%3D%22.12%22%2F%3E%3C%2FfeComponentTransfer%3E%0A%20%20%3C%2Ffilter%3E%0A%20%20%3CclipPath%20id%3D%22cube%22%3E%3Cpath%20d%3D%22M126%2012%20Q133%2011%20140%2015%20L237%2064%20Q242%2067%20242%2073%20L242%20194%20Q242%20200%20236%20204%20L145%20255%20Q141%20258%20136%20256%20L19%20203%20Q12%20199%2012%20191%20L12%2099%20Q12%2094%2017%2089%20L119%2016%20Q122%2013%20126%2012Z%22%2F%3E%3C%2FclipPath%3E%0A%20%3C%2Fdefs%3E%0A%20%0A%20%3Cpath%20d%3D%22M12%2093L140%20155L140%20258L12%20202Z%22%20fill%3D%22url(%23red-face)%22%20stroke%3D%22%23593716%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M140%20155L242%2070L242%20200L140%20258Z%22%20fill%3D%22url(%23green-face)%22%20stroke%3D%22%23224b21%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M126%2012L242%2070L140%20155L12%2093Z%22%20fill%3D%22url(%23top-stripes)%22%20stroke%3D%22%23bc8a3f%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cg%20clip-path%3D%22url(%23cube)%22%3E%3Crect%20x%3D%2212%22%20y%3D%2212%22%20width%3D%22235%22%20height%3D%22247%22%20filter%3D%22url(%23wear)%22%20opacity%3D%22.8%22%2F%3E%3C%2Fg%3E%0A%20%3C!--%20Consistent%20orthogonal%20side%20faces%2C%20following%20a%20standard%20die%20with%20opposite%20faces%201%2F6%2C%202%2F5%20and%203%2F4.%20--%3E%0A%20%3Cg%20id%3D%22left-side%22%20data-pips%3D%222%22%3E%3Cg%20transform%3D%22translate(43.36%20134.00)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(108.64%20219.21)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22right-side%22%20data-pips%3D%226%22%3E%3Cg%20transform%3D%22translate(164.99%20160.48)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(217.01%20120.44)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(164.99%20217.48)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(217.01%20184.60)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(164.99%20188.98)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(217.01%20152.52)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22roll-result%22%20data-pips%3D%223%22%3E%3Cg%20transform%3D%22translate(127.77%2045.89)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(130.00%2082.50)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(133.83%20119.65)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cpath%20d%3D%22M19%2090L123%2017Q126%2015%20130%2017L235%2068%22%20fill%3D%22none%22%20stroke%3D%22%23fff1ba%22%20stroke-width%3D%223.5%22%20opacity%3D%22.67%22%20stroke-linecap%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M15%20103L15%20192Q15%20195%2021%20199%22%20fill%3D%22none%22%20stroke%3D%22%23e7b56a%22%20stroke-width%3D%223%22%20opacity%3D%22.6%22%2F%3E%0A%20%3Cpath%20d%3D%22M141%20159L141%20248L234%20199%22%20fill%3D%22none%22%20stroke%3D%22%23c0eb86%22%20stroke-width%3D%222.1%22%20opacity%3D%22.53%22%2F%3E%0A%20%3Cpath%20d%3D%22M237%2078L237%20192%22%20fill%3D%22none%22%20stroke%3D%22%23c6fbb0%22%20stroke-width%3D%222.1%22%20opacity%3D%22.42%22%2F%3E%0A%3C%2Fsvg%3E","w":260,"h":275},{"src":"data:image/svg+xml;charset=utf-8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20260%20275%22%20width%3D%22260%22%20height%3D%22275%22%3E%0A%20%3Ctitle%3EDice%20result%204%3C%2Ftitle%3E%0A%20%3Cdefs%3E%0A%20%20%3ClinearGradient%20id%3D%22top-stripes%22%20x1%3D%220%25%22%20y1%3D%2210%25%22%20x2%3D%2298%25%22%20y2%3D%2275%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91617%22%2F%3E%3Cstop%20offset%3D%2232%25%22%20stop-color%3D%22%23da2623%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2236%25%22%20stop-color%3D%22%23e8a21a%22%2F%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23f0c52a%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%23299e48%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230c783e%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22red-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%2290%25%22%20y2%3D%2280%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91612%22%2F%3E%3Cstop%20offset%3D%2247%25%22%20stop-color%3D%22%23a51e13%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2253%25%22%20stop-color%3D%22%23c58b1d%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a57215%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22green-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23308949%22%2F%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23146c38%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2307401f%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3CradialGradient%20id%3D%22pip-dark%22%20cx%3D%2231%25%22%20cy%3D%2226%25%22%20r%3D%2277%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233c4140%22%2F%3E%3Cstop%20offset%3D%2235%25%22%20stop-color%3D%22%23131a18%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23030707%22%2F%3E%0A%20%20%3C%2FradialGradient%3E%0A%20%20%3Cfilter%20id%3D%22soft-shadow%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%224%22%2F%3E%3C%2Ffilter%3E%0A%20%20%3Cfilter%20id%3D%22wear%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%0A%20%20%20%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.16%22%20numOctaves%3D%222%22%20seed%3D%229%22%20result%3D%22noise%22%2F%3E%0A%20%20%20%3CfeColorMatrix%20type%3D%22saturate%22%20values%3D%220%22%2F%3E%0A%20%20%20%3CfeComponentTransfer%3E%3CfeFuncA%20type%3D%22linear%22%20slope%3D%22.12%22%2F%3E%3C%2FfeComponentTransfer%3E%0A%20%20%3C%2Ffilter%3E%0A%20%20%3CclipPath%20id%3D%22cube%22%3E%3Cpath%20d%3D%22M126%2012%20Q133%2011%20140%2015%20L237%2064%20Q242%2067%20242%2073%20L242%20194%20Q242%20200%20236%20204%20L145%20255%20Q141%20258%20136%20256%20L19%20203%20Q12%20199%2012%20191%20L12%2099%20Q12%2094%2017%2089%20L119%2016%20Q122%2013%20126%2012Z%22%2F%3E%3C%2FclipPath%3E%0A%20%3C%2Fdefs%3E%0A%20%0A%20%3Cpath%20d%3D%22M12%2093L140%20155L140%20258L12%20202Z%22%20fill%3D%22url(%23red-face)%22%20stroke%3D%22%23593716%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M140%20155L242%2070L242%20200L140%20258Z%22%20fill%3D%22url(%23green-face)%22%20stroke%3D%22%23224b21%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M126%2012L242%2070L140%20155L12%2093Z%22%20fill%3D%22url(%23top-stripes)%22%20stroke%3D%22%23bc8a3f%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cg%20clip-path%3D%22url(%23cube)%22%3E%3Crect%20x%3D%2212%22%20y%3D%2212%22%20width%3D%22235%22%20height%3D%22247%22%20filter%3D%22url(%23wear)%22%20opacity%3D%22.8%22%2F%3E%3C%2Fg%3E%0A%20%3C!--%20Consistent%20orthogonal%20side%20faces%2C%20following%20a%20standard%20die%20with%20opposite%20faces%201%2F6%2C%202%2F5%20and%203%2F4.%20--%3E%0A%20%3Cg%20id%3D%22left-side%22%20data-pips%3D%222%22%3E%3Cg%20transform%3D%22translate(43.36%20134.00)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(108.64%20219.21)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22right-side%22%20data-pips%3D%221%22%3E%3Cg%20transform%3D%22translate(191.00%20170.75)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22roll-result%22%20data-pips%3D%224%22%3E%3Cg%20transform%3D%22translate(127.77%2045.89)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(188.39%2075.95)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(70.01%2088.51)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(133.83%20119.65)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cpath%20d%3D%22M19%2090L123%2017Q126%2015%20130%2017L235%2068%22%20fill%3D%22none%22%20stroke%3D%22%23fff1ba%22%20stroke-width%3D%223.5%22%20opacity%3D%22.67%22%20stroke-linecap%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M15%20103L15%20192Q15%20195%2021%20199%22%20fill%3D%22none%22%20stroke%3D%22%23e7b56a%22%20stroke-width%3D%223%22%20opacity%3D%22.6%22%2F%3E%0A%20%3Cpath%20d%3D%22M141%20159L141%20248L234%20199%22%20fill%3D%22none%22%20stroke%3D%22%23c0eb86%22%20stroke-width%3D%222.1%22%20opacity%3D%22.53%22%2F%3E%0A%20%3Cpath%20d%3D%22M237%2078L237%20192%22%20fill%3D%22none%22%20stroke%3D%22%23c6fbb0%22%20stroke-width%3D%222.1%22%20opacity%3D%22.42%22%2F%3E%0A%3C%2Fsvg%3E","w":260,"h":275},{"src":"data:image/svg+xml;charset=utf-8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20260%20275%22%20width%3D%22260%22%20height%3D%22275%22%3E%0A%20%3Ctitle%3EDice%20result%205%3C%2Ftitle%3E%0A%20%3Cdefs%3E%0A%20%20%3ClinearGradient%20id%3D%22top-stripes%22%20x1%3D%220%25%22%20y1%3D%2210%25%22%20x2%3D%2298%25%22%20y2%3D%2275%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91617%22%2F%3E%3Cstop%20offset%3D%2232%25%22%20stop-color%3D%22%23da2623%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2236%25%22%20stop-color%3D%22%23e8a21a%22%2F%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23f0c52a%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%23299e48%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230c783e%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22red-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%2290%25%22%20y2%3D%2280%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91612%22%2F%3E%3Cstop%20offset%3D%2247%25%22%20stop-color%3D%22%23a51e13%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2253%25%22%20stop-color%3D%22%23c58b1d%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a57215%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22green-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23308949%22%2F%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23146c38%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2307401f%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3CradialGradient%20id%3D%22pip-dark%22%20cx%3D%2231%25%22%20cy%3D%2226%25%22%20r%3D%2277%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233c4140%22%2F%3E%3Cstop%20offset%3D%2235%25%22%20stop-color%3D%22%23131a18%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23030707%22%2F%3E%0A%20%20%3C%2FradialGradient%3E%0A%20%20%3Cfilter%20id%3D%22soft-shadow%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%224%22%2F%3E%3C%2Ffilter%3E%0A%20%20%3Cfilter%20id%3D%22wear%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%0A%20%20%20%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.16%22%20numOctaves%3D%222%22%20seed%3D%229%22%20result%3D%22noise%22%2F%3E%0A%20%20%20%3CfeColorMatrix%20type%3D%22saturate%22%20values%3D%220%22%2F%3E%0A%20%20%20%3CfeComponentTransfer%3E%3CfeFuncA%20type%3D%22linear%22%20slope%3D%22.12%22%2F%3E%3C%2FfeComponentTransfer%3E%0A%20%20%3C%2Ffilter%3E%0A%20%20%3CclipPath%20id%3D%22cube%22%3E%3Cpath%20d%3D%22M126%2012%20Q133%2011%20140%2015%20L237%2064%20Q242%2067%20242%2073%20L242%20194%20Q242%20200%20236%20204%20L145%20255%20Q141%20258%20136%20256%20L19%20203%20Q12%20199%2012%20191%20L12%2099%20Q12%2094%2017%2089%20L119%2016%20Q122%2013%20126%2012Z%22%2F%3E%3C%2FclipPath%3E%0A%20%3C%2Fdefs%3E%0A%20%0A%20%3Cpath%20d%3D%22M12%2093L140%20155L140%20258L12%20202Z%22%20fill%3D%22url(%23red-face)%22%20stroke%3D%22%23593716%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M140%20155L242%2070L242%20200L140%20258Z%22%20fill%3D%22url(%23green-face)%22%20stroke%3D%22%23224b21%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M126%2012L242%2070L140%20155L12%2093Z%22%20fill%3D%22url(%23top-stripes)%22%20stroke%3D%22%23bc8a3f%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cg%20clip-path%3D%22url(%23cube)%22%3E%3Crect%20x%3D%2212%22%20y%3D%2212%22%20width%3D%22235%22%20height%3D%22247%22%20filter%3D%22url(%23wear)%22%20opacity%3D%22.8%22%2F%3E%3C%2Fg%3E%0A%20%3C!--%20Consistent%20orthogonal%20side%20faces%2C%20following%20a%20standard%20die%20with%20opposite%20faces%201%2F6%2C%202%2F5%20and%203%2F4.%20--%3E%0A%20%3Cg%20id%3D%22left-side%22%20data-pips%3D%221%22%3E%3Cg%20transform%3D%22translate(76.00%20177.00)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22right-side%22%20data-pips%3D%223%22%3E%3Cg%20transform%3D%22translate(164.99%20160.48)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(191.00%20170.75)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(217.01%20184.60)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22roll-result%22%20data-pips%3D%225%22%3E%3Cg%20transform%3D%22translate(127.77%2045.89)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(188.39%2075.95)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(130.00%2082.50)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(70.01%2088.51)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(133.83%20119.65)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cpath%20d%3D%22M19%2090L123%2017Q126%2015%20130%2017L235%2068%22%20fill%3D%22none%22%20stroke%3D%22%23fff1ba%22%20stroke-width%3D%223.5%22%20opacity%3D%22.67%22%20stroke-linecap%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M15%20103L15%20192Q15%20195%2021%20199%22%20fill%3D%22none%22%20stroke%3D%22%23e7b56a%22%20stroke-width%3D%223%22%20opacity%3D%22.6%22%2F%3E%0A%20%3Cpath%20d%3D%22M141%20159L141%20248L234%20199%22%20fill%3D%22none%22%20stroke%3D%22%23c0eb86%22%20stroke-width%3D%222.1%22%20opacity%3D%22.53%22%2F%3E%0A%20%3Cpath%20d%3D%22M237%2078L237%20192%22%20fill%3D%22none%22%20stroke%3D%22%23c6fbb0%22%20stroke-width%3D%222.1%22%20opacity%3D%22.42%22%2F%3E%0A%3C%2Fsvg%3E","w":260,"h":275},{"src":"data:image/svg+xml;charset=utf-8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20260%20275%22%20width%3D%22260%22%20height%3D%22275%22%3E%0A%20%3Ctitle%3EDice%20result%206%3C%2Ftitle%3E%0A%20%3Cdefs%3E%0A%20%20%3ClinearGradient%20id%3D%22top-stripes%22%20x1%3D%220%25%22%20y1%3D%2210%25%22%20x2%3D%2298%25%22%20y2%3D%2275%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91617%22%2F%3E%3Cstop%20offset%3D%2232%25%22%20stop-color%3D%22%23da2623%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2236%25%22%20stop-color%3D%22%23e8a21a%22%2F%3E%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%23f0c52a%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2265%25%22%20stop-color%3D%22%23299e48%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230c783e%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22red-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%2290%25%22%20y2%3D%2280%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23a91612%22%2F%3E%3Cstop%20offset%3D%2247%25%22%20stop-color%3D%22%23a51e13%22%2F%3E%0A%20%20%20%3Cstop%20offset%3D%2253%25%22%20stop-color%3D%22%23c58b1d%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a57215%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3ClinearGradient%20id%3D%22green-face%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23308949%22%2F%3E%3Cstop%20offset%3D%2255%25%22%20stop-color%3D%22%23146c38%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2307401f%22%2F%3E%0A%20%20%3C%2FlinearGradient%3E%0A%20%20%3CradialGradient%20id%3D%22pip-dark%22%20cx%3D%2231%25%22%20cy%3D%2226%25%22%20r%3D%2277%25%22%3E%0A%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233c4140%22%2F%3E%3Cstop%20offset%3D%2235%25%22%20stop-color%3D%22%23131a18%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23030707%22%2F%3E%0A%20%20%3C%2FradialGradient%3E%0A%20%20%3Cfilter%20id%3D%22soft-shadow%22%20x%3D%22-20%25%22%20y%3D%22-20%25%22%20width%3D%22140%25%22%20height%3D%22140%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%224%22%2F%3E%3C%2Ffilter%3E%0A%20%20%3Cfilter%20id%3D%22wear%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%25%22%20height%3D%22100%25%22%3E%0A%20%20%20%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.16%22%20numOctaves%3D%222%22%20seed%3D%229%22%20result%3D%22noise%22%2F%3E%0A%20%20%20%3CfeColorMatrix%20type%3D%22saturate%22%20values%3D%220%22%2F%3E%0A%20%20%20%3CfeComponentTransfer%3E%3CfeFuncA%20type%3D%22linear%22%20slope%3D%22.12%22%2F%3E%3C%2FfeComponentTransfer%3E%0A%20%20%3C%2Ffilter%3E%0A%20%20%3CclipPath%20id%3D%22cube%22%3E%3Cpath%20d%3D%22M126%2012%20Q133%2011%20140%2015%20L237%2064%20Q242%2067%20242%2073%20L242%20194%20Q242%20200%20236%20204%20L145%20255%20Q141%20258%20136%20256%20L19%20203%20Q12%20199%2012%20191%20L12%2099%20Q12%2094%2017%2089%20L119%2016%20Q122%2013%20126%2012Z%22%2F%3E%3C%2FclipPath%3E%0A%20%3C%2Fdefs%3E%0A%20%0A%20%3Cpath%20d%3D%22M12%2093L140%20155L140%20258L12%20202Z%22%20fill%3D%22url(%23red-face)%22%20stroke%3D%22%23593716%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M140%20155L242%2070L242%20200L140%20258Z%22%20fill%3D%22url(%23green-face)%22%20stroke%3D%22%23224b21%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M126%2012L242%2070L140%20155L12%2093Z%22%20fill%3D%22url(%23top-stripes)%22%20stroke%3D%22%23bc8a3f%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%3Cg%20clip-path%3D%22url(%23cube)%22%3E%3Crect%20x%3D%2212%22%20y%3D%2212%22%20width%3D%22235%22%20height%3D%22247%22%20filter%3D%22url(%23wear)%22%20opacity%3D%22.8%22%2F%3E%3C%2Fg%3E%0A%20%3C!--%20Consistent%20orthogonal%20side%20faces%2C%20following%20a%20standard%20die%20with%20opposite%20faces%201%2F6%2C%202%2F5%20and%203%2F4.%20--%3E%0A%20%3Cg%20id%3D%22left-side%22%20data-pips%3D%225%22%3E%3Cg%20transform%3D%22translate(43.36%20134.00)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(108.64%20164.88)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(76.00%20177.00)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(43.36%20189.91)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(108.64%20219.21)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22right-side%22%20data-pips%3D%223%22%3E%3Cg%20transform%3D%22translate(164.99%20160.48)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(191.00%20170.75)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(217.01%20184.60)%22%3E%0A%20%3Cellipse%20rx%3D%2213.1%22%20ry%3D%2213.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2210.6%22%20ry%3D%2211.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-2.8%22%20cy%3D%22-3.3%22%20rx%3D%223.3%22%20ry%3D%222.5%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cg%20id%3D%22roll-result%22%20data-pips%3D%226%22%3E%3Cg%20transform%3D%22translate(127.77%2045.89)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(188.39%2075.95)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(70.01%2088.51)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(133.83%20119.65)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(98.89%2067.20)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(161.11%2097.80)%22%3E%0A%20%3Cellipse%20rx%3D%2214.0%22%20ry%3D%2210.9%22%20fill%3D%22%23745326%22%20opacity%3D%22.7%22%2F%3E%0A%20%3Cellipse%20rx%3D%2211.5%22%20ry%3D%228.5%22%20fill%3D%22url(%23pip-dark)%22%20stroke%3D%22%23281d13%22%20stroke-width%3D%221.6%22%2F%3E%0A%20%3Cellipse%20cx%3D%22-3.0%22%20cy%3D%22-2.5%22%20rx%3D%223.6%22%20ry%3D%221.9%22%20fill%3D%22%23ced6d4%22%20opacity%3D%22.46%22%2F%3E%0A%20%3C%2Fg%3E%3C%2Fg%3E%0A%20%3Cpath%20d%3D%22M19%2090L123%2017Q126%2015%20130%2017L235%2068%22%20fill%3D%22none%22%20stroke%3D%22%23fff1ba%22%20stroke-width%3D%223.5%22%20opacity%3D%22.67%22%20stroke-linecap%3D%22round%22%2F%3E%0A%20%3Cpath%20d%3D%22M15%20103L15%20192Q15%20195%2021%20199%22%20fill%3D%22none%22%20stroke%3D%22%23e7b56a%22%20stroke-width%3D%223%22%20opacity%3D%22.6%22%2F%3E%0A%20%3Cpath%20d%3D%22M141%20159L141%20248L234%20199%22%20fill%3D%22none%22%20stroke%3D%22%23c0eb86%22%20stroke-width%3D%222.1%22%20opacity%3D%22.53%22%2F%3E%0A%20%3Cpath%20d%3D%22M237%2078L237%20192%22%20fill%3D%22none%22%20stroke%3D%22%23c6fbb0%22%20stroke-width%3D%222.1%22%20opacity%3D%22.42%22%2F%3E%0A%3C%2Fsvg%3E","w":260,"h":275}],
 plaque:{src:'imgs/plaque.png',w:1207,h:662},
 startBG:{src:'imgs/premium-countdown.svg'}
};
const CAL={
 pit:{scale:1.30,anchorX:50,anchorY:50,dx:0,dy:0},
 pitExit:{scale:1.30,anchorX:50,anchorY:50,dx:0,dy:0},
 diag:{scale:1.30,anchorX:0,anchorY:100,dx:-100.7131102578,dy:0},
 tree:{scale:2.0,anchorX:40.45,anchorY:94.45,dx:-23.6972024136,dy:-43.4448710916},
 piece:{scale:.40},die:{width:470}
};

let boardDesign=null;
const players=ASSETS.pieces.map((asset,index)=>({asset,index,square:1,hidden:false,finished:false,finishPlace:null}));
let currentPlayer=0,rolling=false,gameStarted=false;
let finishCount=0;
const CAMERA={minZoom:1,maxZoom:1,padding:260,leadMs:500};

function pct(v,axis=3600){return v/axis*100}
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}
async function assetMoveTo(player,target){player.square=target;renderPieces();await sleep(420)}
function rand(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function squareToCell(square){const rb=Math.floor((square-1)/10),i=(square-1)%10,col=rb%2===0?i:9-i;return{rowFromBottom:rb,rowFromTop:9-rb,col}}
function cellToSquare(rowFromBottom,col){if(rowFromBottom<0||rowFromBottom>9||col<0||col>9)return null;const i=rowFromBottom%2===0?col:9-col;return rowFromBottom*10+i+1}
function squareCenter(s){const c=squareToCell(s);return{x:GRID.left+c.col*GRID.tileWidth+GRID.tileWidth/2,y:GRID.top+c.rowFromTop*GRID.tileHeight+GRID.tileHeight/2}}
function squareBottomLeft(s){const c=squareToCell(s);return{x:GRID.left+c.col*GRID.tileWidth,y:GRID.top+(c.rowFromTop+1)*GRID.tileHeight}}
function squareBottomRight(s){const c=squareToCell(s);return{x:GRID.left+(c.col+1)*GRID.tileWidth,y:GRID.top+(c.rowFromTop+1)*GRID.tileHeight}}
function squareBottomCenter(s){const p=squareBottomLeft(s);return{x:p.x+GRID.tileWidth/2,y:p.y}}
function treeTarget(square,levels){const c=squareToCell(square);return cellToSquare(c.rowFromBottom+levels,c.col)}
function diagTarget(square,vertical,horizontal){
 const c=squareToCell(square);
 const nr=c.rowFromBottom+(vertical==='up'?1:-1);
 const nc=c.col+(horizontal==='right'?2:-2);
 if(nr<0||nr>9||nc<0||nc>9)return null;
 return cellToSquare(nr,nc);
}
function diagVisualAnchor(diag){
 const from=squareToCell(diag.square),to=squareToCell(diag.target);
 const lower=from.rowFromBottom<to.rowFromBottom?from:to;
 const midCol=(from.col+to.col)/2;
 const anchorSquare=cellToSquare(lower.rowFromBottom,midCol);
 const lowerToUpperRight=(to.rowFromBottom>from.rowFromBottom?to.col>from.col:from.col>to.col);
 return{anchorSquare,mirror:!lowerToUpperRight};
}
function pitExitSquare(square){const c=squareToCell(square),row=c.rowFromBottom-3;if(row<0)return null;return cellToSquare(row,Math.floor(Math.random()*10))}

function rectForAsset(asset,cal,point,extraDx=0,extraDy=0){const w=asset.w*cal.scale,h=asset.h*cal.scale;return{x:point.x+cal.dx+extraDx-w*cal.anchorX/100,y:point.y+cal.dy+extraDy-h*cal.anchorY/100,w,h}}
function padded(r,pad){return{x:r.x-pad,y:r.y-pad,w:r.w+pad*2,h:r.h+pad*2}}
function intersects(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function insideGrid(r){return r.x>=GRID.left&&r.y>=GRID.top&&r.x+r.w<=GRID.left+GRID.width&&r.y+r.h<=GRID.top+GRID.height}

// Generate once on the host; the resulting layout is shared with every client.
function generateBoard(){
 const available=Array.from({length:98},(_,i)=>i+2);
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function trace(from,to,snake){
  const a=squareCenter(from),b=squareCenter(to),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
  if(!snake){const steps=Math.ceil(len/45);return Array.from({length:steps+1},(_,i)=>({x:a.x+dx*i/steps,y:a.y+dy*i/steps}))}
  return snakeTrace(from,to,12);
 }
 for(let attempt=0;attempt<300;attempt++){
  const used=new Set(),paths=[],trees=[],diags=[];
  function place(snake,high=false){
   const starts=mix(high?[96,97,98,99]:available.filter(n=>snake?n>=24&&n<=95:n<=79));
   for(const from of starts){
    if(used.has(from))continue;
    const a=squareToCell(from);
    const targets=mix(available.filter(to=>{
     if(used.has(to)||to===from||(!snake&&to>92))return false;
     const b=squareToCell(to),rows=snake?a.rowFromBottom-b.rowFromBottom:b.rowFromBottom-a.rowFromBottom;
     return rows>=1&&rows<=4&&Math.abs(a.col-b.col)<=3&&Math.abs(to-from)>=10;
    }));
    for(const to of targets){
     const points=trace(from,to,snake);
     if(paths.some(path=>points.some(p=>path.some(q=>distance(p,q)<190))))continue;
     paths.push(points);used.add(from);used.add(to);
     (snake?diags:trees).push({square:from,target:to});return true;
    }
   }
   return false;
  }
  if(!place(true,true))continue;
  let ok=true;
  // Interleave types to distribute their available space fairly.
  for(let i=0;i<6;i++){if(!place(false)||(i<5&&!place(true))){ok=false;break}}
  if(ok)return {traditional:true,layoutVersion:2,pits:[],trees,diags};
 }
 throw new Error('Unable to generate a collision-free traditional board.');
}
function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
function playerBounds(player,squareOverride=null){
 const s=squareOverride??player.square,c=squareToCell(s),a=player.asset,w=a.w*CAL.piece.scale,h=a.h*CAL.piece.scale;
 const x=GRID.left+c.col*GRID.tileWidth+GRID.tileWidth*.5;
 const y=GRID.top+(c.rowFromTop+1)*GRID.tileHeight-GRID.tileHeight*.035;
 return{x:x-w/2,y:y-h,w,h};
}
function cameraTarget(overrides=null){
 const visible=players.filter(p=>!p.hidden&&!p.finished);
 if(!visible.length)visible.push(...players.filter(p=>!p.hidden));
 if(!visible.length)return{zoom:1,left:0,top:0};
 let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
 visible.forEach(p=>{
  const override=overrides&&overrides.has(p.index)?overrides.get(p.index):null;
  const r=playerBounds(p,override);
  minX=Math.min(minX,r.x);minY=Math.min(minY,r.y);maxX=Math.max(maxX,r.x+r.w);maxY=Math.max(maxY,r.y+r.h);
 });
 minX=clamp(minX-CAMERA.padding,0,BOARD.width);minY=clamp(minY-CAMERA.padding,0,BOARD.height);
 maxX=clamp(maxX+CAMERA.padding,0,BOARD.width);maxY=clamp(maxY+CAMERA.padding,0,BOARD.height);
 const spanX=Math.max(1,maxX-minX),spanY=Math.max(1,maxY-minY);
 let zoom=Math.min(CAMERA.maxZoom,BOARD.width/spanX,BOARD.height/spanY);
 zoom=clamp(zoom,CAMERA.minZoom,CAMERA.maxZoom);
 const viewW=BOARD.width/zoom,viewH=BOARD.height/zoom;
 const centerX=(minX+maxX)/2,centerY=(minY+maxY)/2;
 const left=clamp(centerX-viewW/2,0,BOARD.width-viewW);
 const top=clamp(centerY-viewH/2,0,BOARD.height-viewH);
 return{zoom,left,top};
}
function applyCamera(target,instant=false){
 const world=document.getElementById('boardWorld');
 if(!world)return;
 const old=world.style.transition;
 if(instant)world.style.transition='none';
 const tx=-target.left*target.zoom/BOARD.width*100;
 const ty=-target.top*target.zoom/BOARD.height*100;
 world.style.transform=`translate(${tx}%,${ty}%) scale(${target.zoom})`;
 if(instant)requestAnimationFrame(()=>{world.style.transition=old||''});
}
let cameraLocked=false;
function updateCamera(overrides=null,instant=false,force=false){
 if(cameraLocked&&!force)return;
 applyCamera(cameraTarget(overrides),instant);
}
async function beginActionCamera(overrides=null){
 cameraLocked=false;
 updateCamera(overrides);
 cameraLocked=true;
 await sleep(CAMERA.leadMs);
}
function endActionCamera(){
 cameraLocked=false;
 updateCamera();
}

function makeImg(layer,asset,r,cls='board-asset'){const img=document.createElement('img');img.className=cls;img.src=asset.src;img.alt='';img.style.left=`${pct(r.x)}%`;img.style.top=`${pct(r.y)}%`;img.style.width=`${pct(r.w)}%`;img.style.height=`${pct(r.h)}%`;layer.appendChild(img);return img}
/* Exact textures and isolated head from the approved artwork. */
const ART_TILES='data:image/jpeg;base64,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';
const ART_HEAD='data:image/webp;base64,UklGRtoHAABXRUJQVlA4WAoAAAAQAAAAWQAAMQAAQUxQSEUDAAABoAVJtmnb6jHGnOfZtm3btm3btm3btm3btm3vtSb6Y6/NdfX+ImIC8D+lmHPeOWcyiDHvDS3Nex10mAOA8WZbaadDNltkfABwbpAgBmDOPc6+45UvS5K/vnrncRuOC8BUaqYG2Iq3/sjmVBaBJIvPrll9BABm0hPz3nrhgPG3fD6RMYSYcmZOMYRMpo9PXnwMwHntQbN1TQYw4lafkUyZ7eccSfK53WcGxEuXBCudctyCUOmOCua7lwyRXU0hkl9fsvoIgElXFGeR328E1W4YRj70e4bIrudQkv+9sM9ogEkXBGPfylAcpuI6M8z5EhkyexrLTH602fCAk46gGPNuNnjZGHCdKCZ7lyGx5zlG8tm1RoO6jmAY6142+OiUcO2pjv4UA/szR/KB5QAvncAw5l0s+O7CcKrSQsRdwci+jYGNm+cBrBMoRj6T//KXjdCs5sxsQBb8M6X+IUPmj0eMALEOYIIz+A/T4TNOOtZIDs0mm4WU+4kpkK+t7uGlPajiDEaSv7zzwKWHbb78vNNMgt0Z+ovMibx8Rpi0B/V2UiMWIbLy749fvOZ9JvZ9CvxyF5i0IaYAxniFlbH8rwisbUmeBkiVeQAjrHTXjz89vfc6R9z0xt8FSaZGWQ/GkqfDaQUwMN8JP/36yrGzolknX3zPSx776OfAuqbAAzFck8x14HP/PHfs/ACgZorKcRbZ5FbmejClxrYAINj5/SMWdoA5Q6Wadw7A2J8x1YMp/7MbmocfBdABJ2hb1I2Io2vDxFABeKfooup438RcE+ZcIYIuGw5jqAurui8y1tsMdWGPoJjjM4ZBEzyW+4Vh0ASP1QqGQRMcdviJRR4kQbHQQ2TMgyI4jL7j72RMedADD8xy/a9kKlNnOaWU6wQxYNpj38hkGXKrHENZhpxzKIuyjHUB1ICxNrnpRzKHyhgTm//9629WphBzPQDzgM6x10OBrb965sKD111w/gXW2vTgo2/8mpUpxRhTZR8B6hUYZZ4jzz/59D023GSd2ScY3dB6+AmXPPqJ30Nku30FiBnaF3Nm5pyZAJCJ5l9i693Ov+TBF597/vnnn+8zAKKmVqkiaFfUMChXM+ecM60ctLSU6kHSMHcAVlA4IG4EAACQFACdASpaADIAPtFUoUuoJKMhsBqqqQAaCWwAyYAmkPkAOlfqe5V6gNuP5jfPe9EW8Qc/L7IX9/wADbfrtWpFvPkt3x+JPSBM2ftt7BO2ko/WI2ewc8CaPTxbyiP/0OdAepyPt+qte8z9WI0KApqABOPE7Y+6YwNpcC7lUinhNVPLwes/yaLjKbKdeoa3vM1p3RtardRFqrAoOOVyP7llQAkQyPpSkTkdKBEvAAD+3zDHP+GIqmBzj8//BwTUSv5MacN/UxNIzmFv5Ot2Iw4bavzBYgH5Xey0ZbO9wOgUN0pgeeewVOxt4Ob87QhPoQpT5I8IW7GcP5VLsMlCi5oUm+jlhRBgpsU9N70t5d0oZHBkmk756LZD+0LXOv7Zcr+W1KO0Uerpm6RIeqA4oix+qhzUCbJY5uY9NQa50lo8BbO4T08UjBdUu3AuQipkhGsvjZeTRvTGKlitZsoPZSeu3WK1GA8NR/f8Haq0IFYjF1fUtI4ecbwYcKEj1ho3tKHZhgG821ehWLXugj9Lwm+KsOnu/Tf4bvZONAdoTvSXlBm4vVFxmdFkVfEG0q7yq5ZtrvD+l51klRUS4U9j0ZEIm+aL9Lv8ROQUm62jwNv93XXP2bPQ3nddW0QB2dcEAB2Ym5h1xfm8usBTsKbgaK1mJ3X/W3Xh+AJ7q+IqZU1yLlzbUu8+2CQ03z5OXTSmFG/mKMJBXD/BYqhNuJy/YSDx5t4CY8psbNiV19+likmHKH/IHeLKNP/oy5qACm2EvbAT5WVJrf0P0tZzFFlp6mQXy1yAdqjTb9RAb/xlHBr5jE7CzqhVJNnwsZSn/7NheQ6U3XSgfYPXXzpexOo/LcDnrN/kpv2JNh8E+vYfM6zwA+ckVXmkt4OmB+AJv6pFQuTY6t3nJyYAE0F1x/hwrxSJYGTqTFpnVGjCytj3C7AMNKfsUMMHjHOhZnR0fvLLH6kWa4kEvNf7w4DUlfaPZx9UIHK+jvPDH0Fqk53a1HiMBCA8YVUWsU9TJiV5wIl9cS38G1fDXQC8jS8S5T0dHX+6BobKDfXs7v92AVLxC79GOTvO1xAZuXLK+6XlT372N40dqMsjhslmNygpo7ISj4loqBNPo1KCl32uhIkv2DM6DoWL7CNShOHbzJs2hHDCzp0BIgGZAsuyUea5iMECemTRTqumzEaat/Oaz5l/84paUyK86JUNbzNqNIEJWej55lg6FUWYILUX+RkH+XLstXB7BUcONy+jiPan0tPtfzlTzjB8MK2Zd/qwqd/jlsbPkrA2uSmxdu1TARdFiGM6Q+6miom2dDqW/0zRnMGWaPai2W3IaGXSWY/ePQnAg6WrgXl8aL4JtnGtlXM0qdTqxagiPb5+5fVEVCEuCgIMcKq6xxBW7gPOudAnJkOPdP4VMQulmUsFZssqYvFNjYGQ8LdPW120SYkhMnKIrSwbcVtKZ7vOpihsR0kEIsWSrdfCywOREFwxKXLv2NZ2ycxeFgmINlrXYW+DtthiWlIEAAA=';

function snakeTrace(from,to,stepsPerSegment=16){
 const a=squareCenter(from),b=squareCenter(to),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
 const count=Math.max(3,Math.round(len/240)),amp=Math.min(115,len/count*.65),points=[];
 for(let i=0;i<count;i++)for(let k=0;k<stepsPerSegment;k++){
  const t=k/stepsPerSegment,q=(i+t)/count,bend=3*t*(1-t)*amp*(i%2?1:-1);
  points.push({x:a.x+dx*q+nx*bend,y:a.y+dy*q+ny*bend});
 }
 points.push(b);return points;
}
// Native-resolution, lossless art is loaded independently of the game logic.
// The existing compressed assets remain a fallback if a deployment is incomplete.
const hdArt={
 frame:{url:'imgs/premium-frame-hd.webp',ready:false},
 countdown:{url:'imgs/premium-countdown-hd.webp',ready:false},
 tiles:{url:'imgs/premium-tiles-hd.png',ready:false},
 head:{url:'imgs/premium-snake-head-hd.png',ready:false}
};
function loadHdArt(){
 for(const [key,asset] of Object.entries(hdArt)){
  const img=new Image();
  img.onload=()=>{
   asset.ready=true;
   if(key==='frame'){const board=document.getElementById('boardImage');if(board)board.src=asset.url}
   if(key==='countdown'){const splash=document.querySelector('#startOverlay .start-screen');if(splash)splash.src=asset.url}
   if(key==='tiles'||key==='head'){
    document.querySelectorAll('#pitDiagLayer [data-art="'+key+'"]').forEach(node=>node.setAttribute('href',asset.url));
   }
  };
  img.src=asset.url;
 }
}
function renderDesign(){
 const f=document.getElementById('pitDiagLayer'),t=document.getElementById('treeLayer');f.replaceChildren();t.replaceChildren();
 const frame=document.getElementById('boardImage');const frameSrc=hdArt.frame.ready?hdArt.frame.url:'imgs/premium-frame.svg';if(frame.getAttribute('src')!==frameSrc)frame.src=frameSrc;frame.style.visibility='visible';frame.style.objectFit='fill';
 const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');
 svg.setAttribute('viewBox','0 0 3600 3600');svg.setAttribute('width','100%');svg.setAttribute('height','100%');svg.style.cssText='position:absolute;inset:0;pointer-events:none';
 f.appendChild(svg);
 function el(tag,attrs={},parent=svg){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));parent.appendChild(n);return n}
 const defs=el('defs');
 function gradient(id,stops,axis='x'){const g=el('linearGradient',{id,x1:0,y1:0,x2:axis==='x'?'100%':0,y2:axis==='y'?'100%':0},defs);stops.forEach(([offset,color])=>el('stop',{offset,'stop-color':color},g));return g}
 const colors=['#ddbb78','#ac3825','#3c742b','#d39921'];
 for(let i=0;i<4;i++){
  const pat=el('pattern',{id:'artTile'+i,width:1,height:1,patternUnits:'objectBoundingBox',viewBox:(i*64)+' 0 64 64',preserveAspectRatio:'none'},defs);
  el('image',{href:hdArt.tiles.ready?hdArt.tiles.url:ART_TILES,'data-art':'tiles',x:0,y:0,width:256,height:64,preserveAspectRatio:'none'},pat);
 }
 gradient('artRail',[[0,'#52300d'],[.13,'#9b611d'],[.3,'#df9e36'],[.42,'#ffe6a0'],[.55,'#e9ad46'],[.75,'#a86418'],[1,'#492306']]);
 gradient('artRung',[[0,'#6a3b0c'],[.18,'#e3a23c'],[.35,'#fff0b0'],[.55,'#e9b04b'],[.83,'#98601e'],[1,'#4e2a0b']],'y');
 gradient('artRope',[[0,'#513011'],[.24,'#b5833a'],[.45,'#f2d59a'],[.68,'#aa6e28'],[1,'#57300d']]);
 const filter=el('filter',{id:'artObjectShadow',x:'-40%',y:'-40%',width:'180%',height:'180%','color-interpolation-filters':'sRGB'},defs);
 el('feDropShadow',{dx:12,dy:22,stdDeviation:10,'flood-color':'#130e04','flood-opacity':.62},filter);
 const labels=[];
 el('rect',{x:GRID.left,y:GRID.top,width:GRID.width,height:GRID.height,fill:'#392b16'});
 for(let n=1;n<=100;n++){
  const c=squareToCell(n),x=GRID.left+c.col*GRID.tileWidth,y=GRID.top+c.rowFromTop*GRID.tileHeight;
  const i=(c.col+c.rowFromTop*3)%4,w=GRID.tileWidth-6,h=GRID.tileHeight-6;
  el('rect',{x:x+3,y:y+3,width:w,height:h,rx:6,fill:colors[i],stroke:'#3b2815','stroke-width':4});
  el('rect',{x:x+5,y:y+5,width:w-4,height:h-4,rx:5,fill:'url(#artTile'+i+')'});
  el('path',{d:'M '+(x+8)+' '+(y+h-3)+' V '+(y+8)+' H '+(x+w-3),fill:'none',stroke:'#fff0bd','stroke-opacity':.38,'stroke-width':6,'stroke-linejoin':'round'});
  el('path',{d:'M '+(x+w-1)+' '+(y+8)+' V '+(y+h-1)+' H '+(x+8),fill:'none',stroke:'#24140a','stroke-opacity':.42,'stroke-width':7,'stroke-linejoin':'round'});
  labels.push({n,x,y,i});
 }
 function line(parent,x1,y1,x2,y2,stroke,w){return el('line',{x1,y1,x2,y2,stroke,'stroke-width':w,'stroke-linecap':'round'},parent)}
 function ladderAsset(ladder){
  const a=squareCenter(ladder.square),b=squareCenter(ladder.target),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)*180/Math.PI-90;
  const outer=el('g',{filter:'url(#artObjectShadow)'});
  const g=el('g',{transform:'translate('+a.x+' '+a.y+') rotate('+angle+')'},outer);
  const rail=51,thickness=31;
  const count=Math.max(3,Math.round(len/98));
  for(let j=0;j<=count;j++){
   const y=14+(len-28)*j/count;
   el('rect',{x:-rail-11,y:y-13,width:rail*2+22,height:26,rx:13,fill:'url(#artRung)',stroke:'#6e3b0e','stroke-width':2},g);
   line(g,-rail+9,y-5,rail-9,y-5,'#fff0b7',2.5);
  }
  for(const x of [-rail,rail]){
   el('rect',{x:x-thickness/2,y:-20,width:thickness,height:len+40,rx:13,fill:'url(#artRail)',stroke:'#55310a','stroke-width':2.4},g);
   el('ellipse',{cx:x,cy:-19,rx:14,ry:6,fill:'#b87b25',stroke:'#edba5b','stroke-width':2},g);
   el('ellipse',{cx:x,cy:len+19,rx:14,ry:6,fill:'#8e5512',stroke:'#f0c574','stroke-width':2},g);
   for(let j=0;j<=count;j++){
    const y=14+(len-28)*j/count;
    for(let k=-2;k<=2;k++)el('rect',{x:x-18,y:y+k*5-3,width:36,height:6,rx:3,fill:'url(#artRope)',stroke:'#684018','stroke-width':.9},g);
    line(g,x-15,y-14,x+15,y+14,'#724516',5);
    line(g,x-15,y-15,x+15,y+13,'#ebcc84',2.4);
    line(g,x+15,y-14,x-15,y+14,'#714616',5);
    line(g,x+15,y-15,x-15,y+13,'#deb772',2.4);
   }
  }
 }
 for(const l of boardDesign.trees)ladderAsset(l);
 function snakeAsset(snake,index){
  const points=snakeTrace(snake.square,snake.target,18),total=points.length-1;
  const ns=points.map((p,i)=>{
   const a=points[Math.max(0,i-1)],b=points[Math.min(total,i+1)],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,q=i/total;
   return {x:p.x,y:p.y,nx:-dy/d,ny:dx/d,angle:Math.atan2(dy,dx)*180/Math.PI,r:Math.max(2,(42+10*Math.sin(Math.PI*q))*Math.pow(1-q,.45))};
  });
  const g=el('g',{filter:'url(#artObjectShadow)'});
  const coord=(p,v)=>[(p.x+p.nx*p.r*v).toFixed(2),(p.y+p.ny*p.r*v).toFixed(2)].join(' ');
  const strip=(lo,hi)=>'M '+ns.map(p=>coord(p,hi)).join(' L ')+' L '+ns.slice().reverse().map(p=>coord(p,lo)).join(' L ')+' Z';
  el('path',{d:strip(-1.03,1.03),fill:'#152d0e'},g);
  const bands=[[-1,-.79,'#795211'],[-.79,-.60,'#d8aa24'],[-.60,-.40,'#a9b637'],[-.40,-.15,'#56852b'],[-.15,.10,'#779f32'],[.10,.30,'#a8c658'],[.30,.50,'#6f9c35'],[.50,.72,'#3c6d24'],[.72,.90,'#254e1b'],[.90,1,'#163510']];
  for(const [lo,hi,color] of bands)el('path',{d:strip(lo,hi),fill:color},g);
  // Selected snakes carry the red and gold bands seen in the original jungle art.
  if(index%3!==0){
   const patch=(from,to,lo,hi)=>{const section=ns.slice(Math.round(total*from),Math.round(total*to)+1);return 'M '+section.map(p=>coord(p,hi)).join(' L ')+' L '+section.slice().reverse().map(p=>coord(p,lo)).join(' L ')+' Z'};
   for(const [from,to] of [[.28,.38],[.62,.72]]){
    el('path',{d:patch(from-.035,to+.035,-.77,.76),fill:'#d6a52b',opacity:.76},g);
    el('path',{d:patch(from,to,-.65,.69),fill:'#a92a20',opacity:.87},g);
    el('path',{d:patch(from,to,-.19,.24),fill:'#e26f3b',opacity:.82},g);
   }
  }
  let scaleOutline='',scaleLight='',belly='';
  for(let i=2;i<total-1;i+=2){
   const p=ns[i],r=p.r;
   if(r<4)continue;
   const tangent={x:p.ny,y:-p.nx},step=Math.max(3,Math.min(8,r*.25));
   for(const v of [-.52,-.23,.06,.35,.64]){
    const x=p.x+p.nx*r*v,y=p.y+p.ny*r*v,shift=(i%4===0?1:-1)*step*.38;
    const c={x:x+tangent.x*shift,y:y+tangent.y*shift};
    const pt=(u,vv)=>[+(c.x+tangent.x*u+p.nx*vv).toFixed(1),+(c.y+tangent.y*u+p.ny*vv).toFixed(1)].join(' ');
    const a=pt(-step,0),b=pt(0,step*.58),c2=pt(step,0),d=pt(0,-step*.58);
    scaleOutline+='M '+a+' Q '+b+' '+c2+' Q '+d+' '+a+' Z ';
    if(v<.4)scaleLight+='M '+pt(-step*.60,-step*.12)+' Q '+pt(0,-step*.48)+' '+pt(step*.5,-step*.13)+' ';
   }
   belly+='M '+coord(p,-.97)+' L '+coord(p,-.62)+' ';
  }
  el('path',{d:scaleOutline,fill:'none',stroke:'#1c3b16','stroke-width':1.8,opacity:.72},g);
  el('path',{d:scaleLight,fill:'none',stroke:'#e2ef94','stroke-width':1.65,opacity:.72,'stroke-linecap':'round'},g);
  el('path',{d:belly,fill:'none',stroke:'#7a5113','stroke-width':2.5,opacity:.65},g);
  const a=points[0],b=points[Math.min(5,total)],angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
  const hg=el('g',{transform:'translate('+a.x+' '+a.y+') rotate('+angle+')'},g);
  el('image',{href:hdArt.head.ready?hdArt.head.url:ART_HEAD,'data-art':'head',x:-112,y:-57,width:198,height:110,preserveAspectRatio:'none'},hg);
 }
 boardDesign.diags.forEach(snakeAsset);
 for(const {n,x,y,i} of labels){
  const dark=i===0||i===3;
  const label=el('text',{x:x+15,y:y+78,fill:dark?'#302014':'#fff2bf',stroke:dark?'#f1d79d':'#321e11','stroke-width':3.8,'paint-order':'stroke fill','font-size':84,'font-weight':900,'font-family':'Georgia,serif','stroke-linejoin':'round'});
  label.textContent=n;
 }
}

function pieceSlots(n){return n===1?[.5]:n===2?[.34,.66]:n===3?[.2,.5,.8]:[.14,.38,.62,.86]}
function pieceRectAtSquare(player,square,slot=.5){const c=squareToCell(square),a=player.asset,w=a.w*CAL.piece.scale,h=a.h*CAL.piece.scale;return{x:GRID.left+c.col*GRID.tileWidth+GRID.tileWidth*slot,y:GRID.top+(c.rowFromTop+1)*GRID.tileHeight-GRID.tileHeight*.035,w,h}}
function pieceRect(player,slot=.5){return pieceRectAtSquare(player,player.square,slot)}
function renderPieces(){const l=document.getElementById('pieceLayer');l.replaceChildren();const groups=new Map();players.filter(p=>!p.hidden).forEach(p=>{if(!groups.has(p.square))groups.set(p.square,[]);groups.get(p.square).push(p)});for(const [s,g] of groups){const slots=pieceSlots(g.length);g.forEach((p,i)=>{const r=pieceRect(p,slots[i]),img=document.createElement('img');img.className='player-piece';img.dataset.player=String(p.index);img.src=p.asset.src;img.style.left=`${pct(r.x)}%`;img.style.top=`${pct(r.y)}%`;img.style.width=`${pct(r.w)}%`;img.style.height=`${pct(r.h)}%`;l.appendChild(img)})}}
function playerElement(player){return document.querySelector(`#pieceLayer .player-piece[data-player="${player.index}"]`)}
function slotForPlayerOnSquare(player,square){const group=players.filter(p=>!p.hidden&&p.square===square).sort((a,b)=>a.index-b.index),i=group.indexOf(player);return pieceSlots(Math.max(1,group.length))[Math.max(0,i)]??.5}
async function slidePlayerStep(player,nextSquare,duration=205){let img=playerElement(player);if(!img){renderPieces();img=playerElement(player)}const slot=slotForPlayerOnSquare(player,player.square),r=pieceRectAtSquare(player,nextSquare,slot);img.style.transition=`left ${duration}ms linear, top ${duration}ms linear`;requestAnimationFrame(()=>{img.style.left=`${pct(r.x)}%`;img.style.top=`${pct(r.y)}%`});await sleep(duration);player.square=nextSquare;renderPieces()}
async function slideDirect(player,target,duration=480){let img=playerElement(player);if(!img){renderPieces();img=playerElement(player)}const r=pieceRectAtSquare(player,target,.5);img.style.transition=`left ${duration}ms ease-in-out, top ${duration}ms ease-in-out`;requestAnimationFrame(()=>{img.style.left=`${pct(r.x)}%`;img.style.top=`${pct(r.y)}%`});await sleep(duration);player.square=target;renderPieces()}
async function moveTo(player,target){const dir=target>player.square?1:-1;while(player.square!==target)await slidePlayerStep(player,player.square+dir)}
async function assetMoveTo(player,target){await slideDirect(player,target)}
function createDie(face){const a=ASSETS.dice[face-1],w=CAL.die.width,h=w*a.h/a.w,img=document.createElement('img');img.className='die';img.src=a.src;img.style.width=`${pct(w)}%`;img.style.height=`${pct(h)}%`;return img}
async function throwDie(finalFace){
 const layer=document.getElementById('dieLayer');layer.replaceChildren();
 const img=createDie(finalFace);
 const shadow=document.createElement('div');shadow.className='die-ground-shadow';
 shadow.style.cssText='position:absolute;width:12%;height:3%;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.66),rgba(0,0,0,0) 72%);transform:translate(-50%,-50%);pointer-events:none';
 layer.appendChild(shadow);
 // dieLayer is a fixed screen/viewport layer, outside the zoomed boardWorld.
 // These are viewport percentages, so the die is always visible regardless of camera pan/zoom.
 const startX=14+Math.random()*18,startY=18+Math.random()*24;
 const endX=42+Math.random()*20,endY=42+Math.random()*18;
 img.style.left=`${startX}%`;img.style.top=`${startY}%`;shadow.style.left=`${startX+1}%`;shadow.style.top=`${startY+6}%`;
 img.style.transform='translate(-50%,-50%) rotate(0deg) scale(.82)';layer.appendChild(img);
 const duration=1550,start=performance.now(),turns=4+Math.floor(Math.random()*3);
 return new Promise(resolve=>{let lastFace=0;function frame(now){
  const t=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-t,3),arc=-Math.sin(Math.PI*t)*14;
  const x=startX+(endX-startX)*ease,groundY=startY+(endY-startY)*ease,y=groundY+arc;
  const lift=-arc/14;shadow.style.left=`${x+1+lift*2}%`;shadow.style.top=`${groundY+6+lift}%`;shadow.style.opacity=String(1-lift*.65);shadow.style.transform=`translate(-50%,-50%) scale(${1+lift*.55})`;
  img.style.left=`${x}%`;img.style.top=`${y}%`;
  img.style.transform=`translate(-50%,-50%) rotate(${turns*360*ease}deg) scale(${.82+.18*ease})`;
  if(now-lastFace>80&&t<.88){img.src=ASSETS.dice[Math.floor(Math.random()*6)].src;lastFace=now}
  if(t<1)requestAnimationFrame(frame);else{img.src=ASSETS.dice[finalFace-1].src;img.style.transform=`translate(-50%,-50%) rotate(${Math.round(turns)*360}deg) scale(1)`;resolve()}
 }requestAnimationFrame(frame)})
}
async function pitAnimation(player,pitSquare,exitSquare=null,resolveLanding=true){
 const low=document.getElementById('pitPieceLayer'),exitLayer=document.getElementById('pitExitLayer');
 const dest=exitSquare??pitExitSquare(pitSquare);
 const current=playerElement(player);
 const startRect=pieceRectAtSquare(player,pitSquare,slotForPlayerOnSquare(player,pitSquare));
 player.hidden=true;renderPieces();low.replaceChildren();exitLayer.replaceChildren();

 // FALL: start exactly where the piece was standing. The pit itself never moves.
 const a=player.asset,w=a.w*CAL.piece.scale,h=a.h*CAL.piece.scale;
 const fall=document.createElement('img');
 fall.className='player-piece pit-fall';fall.src=a.src;fall.alt='';
 fall.style.left=`${pct(startRect.x)}%`;fall.style.top=`${pct(startRect.y)}%`;
 fall.style.width=`${pct(w)}%`;fall.style.height=`${pct(h)}%`;
 low.appendChild(fall);
 requestAnimationFrame(()=>{
  fall.style.top=`${pct(startRect.y+GRID.tileHeight*.20)}%`;
  fall.style.transform='translate(-50%,-100%) rotate(540deg) scale(.10)';
  fall.style.opacity='0';
 });
 await sleep(1050);
 low.replaceChildren();

 // Pick the random exit. The turn camera was framed and locked before this action began.
 player.square=dest;

 const ea=ASSETS.pitExit,er=rectForAsset(ea,CAL.pitExit,squareCenter(dest));
 makeImg(exitLayer,ea,er);

 // TEMPORARY MASK: clip the piece to the destination square while it slides
 // down from the physical square above. The clip lives below the pit-exit layer.
 const dc=squareToCell(dest);
 const clip=document.createElement('div');clip.className='pit-emerge-mask';
 clip.style.left=`${pct(GRID.left+dc.col*GRID.tileWidth)}%`;
 clip.style.top=`${pct(GRID.top+dc.rowFromTop*GRID.tileHeight)}%`;
 clip.style.width=`${pct(GRID.tileWidth)}%`;clip.style.height=`${pct(GRID.tileHeight)}%`;
 low.appendChild(clip);

 const rise=document.createElement('img');rise.className='pit-emerge-piece';rise.src=a.src;rise.alt='';
 rise.style.width=`${w/GRID.tileWidth*100}%`;rise.style.height=`${h/GRID.tileHeight*100}%`;
 rise.style.left='50%';
 // Feet begin one whole physical square above the destination and slide to normal feet position.
 rise.style.top='-3.5%';
 clip.appendChild(rise);
 requestAnimationFrame(()=>{rise.style.top='96.5%'});
 await sleep(820);

 low.replaceChildren();exitLayer.replaceChildren();
 player.hidden=false;renderPieces();
 if(resolveLanding)await handleLanding(player);
}
async function handleLanding(player){
 const design=boardDesign;
 const jump=[...design.trees,...design.diags].find(x=>x.square===player.square);
 if(jump){await window.CHUTES_MP?.broadcastAnimation?.({type:'direct',seat:window.CHUTES_MP.seat,target:jump.target});await assetMoveTo(player,jump.target)}
}

async function showPlaqueMessage(message,duration=1350){
 const l=document.getElementById('messageLayer');l.replaceChildren();
 const img=document.createElement('img');img.className='plaque-message';img.src=ASSETS.plaque.src;img.alt='';l.appendChild(img);
 const text=document.createElement('div');text.className='plaque-text';text.textContent=message;
 const extraTurn=message.includes('Have another go');
 if(extraTurn){img.classList.add('plaque-extra');text.classList.add('plaque-extra-text')}
 l.appendChild(text);
 await sleep(duration);
 l.replaceChildren();
}
function remainingPlayers(){return players.filter(p=>!p.hidden&&!p.finished)}
function nextActivePlayer(afterIndex){
 for(let step=1;step<=players.length;step++){
  const i=(afterIndex+step)%players.length;
  if(!players[i].hidden&&!players[i].finished)return i;
 }
 return afterIndex;
}
function ordinal(n){return n===1?'1ST':n===2?'2ND':n===3?'3RD':`${n}TH`}
function updateRestartOption(){
 const b=document.getElementById('restartButton');
 if(!b)return;
 b.hidden=!players.some(p=>p.finished);
}
async function finishPlayer(player,remote=false){
 if(player.finished)return;
 if(!remote)await window.CHUTES_MP?.broadcastAnimation?.({type:'finish',seat:window.CHUTES_MP.seat});
 player.finished=true;player.finishPlace=++finishCount;
 renderPieces();updateCamera();
 const message=player.finishPlace===1?`PLAYER ${player.index+1} WINS`:`PLAYER ${player.index+1} FINISHES ${ordinal(player.finishPlace)}`;
 await showPlaqueMessage(message,1900);
 updateRestartOption();
}
async function restartGame(){
 if(window.CHUTES_MP?.active){
  const b=document.getElementById('restartButton');b.disabled=true;
  try{await window.CHUTES_MP.restart()}finally{b.disabled=false}
  return;
 }
 finishCount=0;currentPlayer=0;rolling=false;gameStarted=false;
 players.forEach(p=>{p.square=1;p.hidden=false;p.finished=false;p.finishPlace=null});
 boardDesign=generateBoard();renderDesign();renderPieces();updateCamera(null,true);
 document.getElementById('dieLayer').replaceChildren();document.getElementById('messageLayer').replaceChildren();
 document.getElementById('restartButton').hidden=true;
 startCountdown();
}
async function rollTurn(){
 if(rolling||!gameStarted)return;
 if(window.CHUTES_MP?.active && window.CHUTES_MP.seat !== window.CHUTES_MP.state?.active_turn)return;
 const active=remainingPlayers();
 if(!active.length)return;
 if(players[currentPlayer].finished)currentPlayer=nextActivePlayer(currentPlayer);
 rolling=true;const b=document.getElementById('rollButton');b.disabled=true;
 const result=1+Math.floor(Math.random()*6);
 await window.CHUTES_MP?.broadcastAnimation?.({type:'roll',seat:window.CHUTES_MP.seat,roll:result});
 await throwDie(result);await sleep(180);
 const p=players[currentPlayer];
 if(p.square+result<=100){
   await window.CHUTES_MP?.broadcastAnimation?.({type:'move',seat:window.CHUTES_MP.seat,target:p.square+result});
  // Frame the complete dice destination before anything moves, then lock the camera
  // for the entire movement + any chained tree/diagonal/pit action.
  await beginActionCamera(new Map([[p.index,p.square+result]]));
  await moveTo(p,p.square+result);
  await handleLanding(p);
  endActionCamera();
 }
 if(p.square===100){
  await finishPlayer(p);
  b.disabled=true;b.textContent='GAME OVER';rolling=false;gameStarted=false;
  document.getElementById('restartButton').hidden=false;
  document.getElementById('leaveFinishedButton').hidden=false;
  await syncMultiplayerGameOver(result,p);
  return;
 }
 
 if(result===6){
  await window.CHUTES_MP?.broadcastAnimation?.({type:'extra',seat:window.CHUTES_MP.seat});
  await showPlaqueMessage('Well done ! Have another go !');
  await syncMultiplayerTurn(result,p,true);
  rolling=false;b.disabled=!!window.CHUTES_MP?.active && window.CHUTES_MP.seat!==currentPlayer+1;return;
 }
 currentPlayer=nextActivePlayer(currentPlayer);
 await syncMultiplayerTurn(result,p);
 rolling=false;b.disabled=!!window.CHUTES_MP?.active && window.CHUTES_MP.seat!==currentPlayer+1;
}
function showCountdown(value){
 const l=document.getElementById('startOverlay');
 let frame=l.querySelector('.start-frame');
 let text=l.querySelector('.start-countdown');
 if(!frame){
  l.replaceChildren();
  frame=document.createElement('div');frame.className='start-frame';l.appendChild(frame);
  const img=document.createElement('img');img.className='start-screen';img.src=hdArt.countdown.ready?hdArt.countdown.url:ASSETS.startBG.src;img.alt='TellStream Snakes and Ladders';img.onerror=()=>{img.onerror=null;img.src=ASSETS.startBG.src};frame.appendChild(img);frame.style.background='#183c25';
  text=document.createElement('div');text.className='start-countdown';frame.appendChild(text);
 }
 text.textContent=`Game starts in ${value}`;
}
async function startCountdown(){
 const b=document.getElementById('rollButton');b.disabled=true;
 const restart=document.getElementById('restartButton');restart.hidden=true;
 const l=document.getElementById('startOverlay');l.style.display='flex';l.classList.remove('fading');
 for(let n=10;n>=0;n--){showCountdown(n);await sleep(1000)}
 const text=l.querySelector('.start-countdown');
 if(text)text.style.opacity='0';
 l.classList.add('fading');
 await sleep(900);
 l.replaceChildren();
 l.style.display='none';
 gameStarted=true;b.disabled=!!window.CHUTES_MP?.active && window.CHUTES_MP.seat!==window.CHUTES_MP.state?.active_turn;
}

async function syncMultiplayerTurn(roll, movedPlayer, keepTurn=false){
 if(!window.CHUTES_MP?.active)return;
 const state=window.CHUTES_MP.state, ps=structuredClone(state.players||{});
 players.forEach((p,i)=>{if(ps['player'+(i+1)]){ps['player'+(i+1)].square=p.square;ps['player'+(i+1)].finished=p.finished;ps['player'+(i+1)].finish_place=p.finishPlace}});
 const nextSeat=keepTurn?window.CHUTES_MP.seat:(currentPlayer+1);
 await window.CHUTES_MP.update({players:ps,active_turn:nextSeat,finish_order:players.filter(p=>p.finished).sort((a,b)=>a.finishPlace-b.finishPlace).map(p=>p.index+1),last_action:{type:'roll',seat:window.CHUTES_MP.seat,roll,final_square:movedPlayer.square,at:Date.now()}});
}

async function syncMultiplayerGameOver(roll,movedPlayer){
 if(!window.CHUTES_MP?.active)return;
 const state=window.CHUTES_MP.state,ps=structuredClone(state.players||{});
 players.forEach((p,i)=>{if(ps['player'+(i+1)]){ps['player'+(i+1)].square=p.square;ps['player'+(i+1)].finished=p.finished;ps['player'+(i+1)].finish_place=p.finishPlace}});
 await window.CHUTES_MP.update({
  game_state:'finished',active_turn:0,players:ps,
  finish_order:players.filter(p=>!p.hidden&&p.finished).sort((a,b)=>a.finishPlace-b.finishPlace).map(p=>p.index+1),
  last_action:{type:'game_over',seat:window.CHUTES_MP.seat,roll,final_square:movedPlayer.square,at:Date.now()}
 });
}

function init(){
 loadHdArt();
 boardDesign=generateBoard();renderDesign();renderPieces();updateCamera(null,true);
 document.getElementById('rollButton').addEventListener('click',rollTurn);
 document.getElementById('restartButton').addEventListener('click',restartGame);
 updateRestartOption();
 // Multiplayer lobby controls when the game becomes visible and starts.
}
document.addEventListener('DOMContentLoaded',init);
