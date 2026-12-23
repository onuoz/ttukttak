/* 뚝딱 (ttukttak) — share what you made with AI */
{
const SB_URL='https://ghfmhgneqpxdbaicjkma.supabase.co';
const SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdoZm1oZ25lcXB4ZGJhaWNqa21hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5NTQyNzAsImV4cCI6MjExMTUzMDI3MH0.WTucf9vh3IiE4I1zjpzSc-1CXhK403lKDDz9se1MsSY';
const THUMB_PUB=SB_URL+'/storage/v1/object/public/tt-thumbs/';
const THUMB_RE=/^(assets\/[a-z0-9._-]+|https:\/\/ghfmhgneqpxdbaicjkma\.supabase\.co\/storage\/v1\/object\/public\/tt-thumbs\/[A-Za-z0-9\/._-]+)$/;

const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={ko:{quick_ph:'작품 주소를 붙여넣으세요',paste:'붙여넣기',up_id:'내 아이디 (처음 한 번만)',up_login:'Google 로그인하고 올리기',nl_h:'아직 주소가 없어요',
nl_claude_t:'Claude로 만들었다면',nl_claude_d:'만든 아티팩트에서 게시(Publish)나 공유를 눌러 누구나 볼 수 있게 한 뒤, 그 링크를 복사해 오세요. 새 탭에서 열릴 수 있어요.',
nl_file_t:'HTML 파일이나 폴더가 있다면',nl_file_d:'시작 파일 이름을 index.html로 하고 폴더째 끌어다 놓으면 주소가 생겨요. 1시간 안에 Netlify에 가입해서 내 것으로 등록해야 계속 남아요.',nl_file_btn:'Netlify Drop 열기',
nl_gh_t:'GitHub에 올렸다면',nl_gh_d:'저장소 Settings의 Pages를 켠 다음 저장소 주소를 붙여넣으세요. 게임 주소로 자동으로 바꿔드려요.',
fix_gh:'GitHub 저장소 주소를 게임 주소로 바꿨어요',paste_fail:'붙여넣기가 막혀 있어요. 입력칸을 길게 누르거나 ⌘V로 붙여넣으세요',nav_rank:'랭킹',nav_explore:'둘러보기',nav_upload:'올리기',profile_make:'프로필 만들기',login:'로그인',
hero_a:'AI로 뚝딱 만든 거,',hero_b:'링크 하나로 자랑하세요',hero_p:'게임, 앱, 웹사이트 뭐든 좋아요. 주소만 붙여넣으면 바로 올라가고, 누르면 뚝딱 안에서 바로 플레이돼요.',hero_cta:'내 작품 올리기',hero_cta2:'구경하기',
st_works:'작품',st_makers:'제작자',st_countries:'참여 국가',art_t:'시상대 위에 게임, 앱, 웹사이트 창이 1등, 2등, 3등으로 올라가 있는 그림',
rank_h:'랭킹',tab_works:'작품',tab_makers:'제작자',tab_countries:'국가 대항전',cty_sub:'나라별로 제작자 점수를 모두 더했어요',
p_today:'오늘',p_week:'이번 주',p_month:'이번 달',p_all:'전체',
rank_note:'점수는 좋아요 × 3 + 로그인해서 플레이한 사람 수예요. 한 계정은 작품마다 좋아요를 한 번만 누를 수 있고, 내 작품엔 누를 수 없어요.',
empty_rank:'이 기간엔 아직 순위가 없어요',empty_rank_sub:'작품이 좋아요를 받으면 여기에 올라와요.',empty_cty:'국가를 고른 제작자가 점수를 받으면 여기서 나라끼리 겨뤄요.',
exp_h:'둘러보기',search_ph:'제목, 소개, 아이디로 찾기',cat_all:'전체',cat_game:'게임',cat_app:'앱',cat_web:'웹사이트',cat_tool:'도구',cat_art:'그림·음악',cat_etc:'기타',
sort_hot:'인기순',sort_rise:'급상승',sort_new:'최신순',empty_exp:'첫 번째 작품을 기다리고 있어요',empty_exp_sub:'지금 올리면 바로 1등이에요.',no_match:'찾는 작품이 없어요',
how_h:'올리는 건 세 단계면 끝나요',how1_t:'주소 붙여넣기',how1_d:'GitHub Pages, Vercel, Claude처럼 인터넷에 올라간 주소면 돼요.',how2_t:'제목이랑 한 줄 소개',how2_d:'제목은 사이트에서 알아서 가져와요. 한 줄 소개는 적고 싶으면 적어주세요.',how3_t:'올리기 누르면 끝',how3_d:'누르면 뚝딱 안에서 바로 플레이되고, 좋아요를 받으면 랭킹에 올라가요.',
safe_h:'모두가 안심하고 누를 수 있게',safe1:'https 주소만 받고, 올리기 전에 실제로 열리는지 확인해요',safe2:'exe, apk 같은 설치 파일 링크는 막아요',safe3:'단축 주소는 막아요. 어디로 가는지 보여야 하니까요',safe4:'신고가 3건 쌓이면 자동으로 가려져요',
foot:'뚝딱은 AI로 만든 작품을 누구나 나누는 곳이에요.',foot_p:'베타',
loading:'불러오는 중이에요',offline:'데이터를 불러오지 못했어요. 잠시 후 다시 열어주세요.',
pf_h:'프로필 만들기',pf_h2:'내 프로필',pf_id:'아이디',pf_id_hint:'2~16자, 한글·영문·숫자·밑줄(_)',pf_c:'국가/지역',pf_c_hint:'랭킹에서 아이디 옆에 표시돼요. 원하지 않으면 선택 안 함을 고르세요.',pf_save:'저장',pf_mine:'내 작품',pf_none:'아직 올린 작품이 없어요',logged_as:'{e} 계정으로 로그인했어요',logout:'로그아웃',
err_id_bad:'아이디는 2~16자의 한글, 영문, 숫자, 밑줄만 쓸 수 있어요',err_id_taken:'이미 누가 쓰고 있는 아이디예요',
login_h:'로그인',login_p:'게임은 로그인 없이 바로 할 수 있어요. 좋아요를 누르거나 작품을 올리려면 로그인해 주세요.',login_btn:'Google로 계속하기',login_hint:'아이디랑 국가는 다음 화면에서 정해요.',err_login:'로그인을 시작하지 못했어요. 잠시 후 다시 해주세요',claimed:'Jay 계정이 연결됐어요. 이제 관리자예요',
up_h:'작품 올리기',up_h2:'작품 고치기',up_url:'작품 주소',up_url_hint:'주소나 공유 메시지를 통째로 붙여넣어도 돼요',
chk_https:'https 주소',chk_format:'올바른 주소',chk_dl:'설치 파일 아님',chk_short:'단축 주소 아님',chk_ip:'IP 주소 아님',chk_dupe:'처음 올라오는 주소',host_known:'검증된 호스팅',host_other:'일반 웹사이트',
live_wait:'사이트를 직접 열어보는 중이에요',live_ok:'사이트가 잘 열려요',live_embed:'뚝딱 안에서 바로 플레이돼요',live_noembed:'이 사이트는 다른 곳 안에서 열리는 걸 막아둬서 새 탭으로 열려요',live_skip:'사이트를 확인하지 못했어요. 그래도 올릴 수 있어요',
live_broken:'주소가 열리지 않아요. 주소를 다시 확인해주세요',live_download:'파일을 내려받는 링크예요. 웹에서 열리는 주소만 받아요',live_unreachable:'사이트에 연결할 수 없어요',live_short:'단축 주소예요',live_https:'https 주소가 아니에요',live_ip:'IP 주소나 내부 주소예요',live_format:'올바른 주소가 아니에요',
up_title:'제목',up_desc:'한 줄 소개',up_desc_ph:'예) 친구랑 같이 하는 조선 시대 타워 디펜스',up_cat:'종류',up_more:'만든 과정도 자랑하기 (선택)',up_ai:'사용한 AI',up_time:'걸린 시간',t_none:'선택 안 함',t_h:'한두 시간',t_d:'하루',t_w:'일주일',t_m:'그 이상',ai_etc:'기타',
up_tip:'팁이나 프롬프트',up_tip_ph:'처음에 쓴 프롬프트나 막혔던 부분을 적어주면 다른 사람에게 큰 도움이 돼요',up_thumb:'대표 이미지',up_thumb_hint:'안 올리면 표지를 자동으로 만들어줘요',up_thumb_rm:'이미지 빼기',up_go:'올리기',up_save:'저장하기',
err_link:'주소 검사를 통과하지 못했어요',err_title:'제목을 적어주세요',err_img:'8MB 이하 이미지 파일만 올릴 수 있어요',err_wait:'사이트를 확인하는 중이에요. 잠깐만 기다려주세요',err_dupe:'이미 누가 올린 주소예요',err_limit:'하루에 10개까지 올릴 수 있어요',need_pf:'먼저 프로필을 만들어주세요',
d_open:'새 탭으로',play_now:'바로 하기',d_like:'좋아요',d_copy:'링크 복사',d_copied:'링크를 복사했어요. 받은 사람은 누르자마자 바로 플레이해요',d_report:'신고',d_edit:'고치기',d_del:'삭제',d_hide:'숨기기',d_unhide:'다시 보이기',d_how:'만든 과정',d_hidden:'신고가 쌓이거나 관리자가 가려서 다른 사람에겐 안 보이는 작품이에요',d_pass:'자동 검사 통과',d_made:'{d} 올림',d_inside:'뚝딱 안에서 바로 실행',d_outside:'새 탭에서 열리는 작품',
p_back:'뒤로',p_full:'전체화면',p_ext:'새 탭으로 열기',p_info:'작품 정보',p_noembed:'이 작품은 만든 사이트에서 다른 곳 안에 띄우는 걸 막아뒀어요.',p_noembed_btn:'새 탭으로 열기',p_hint:'화면이 안 뜨면 오른쪽 위 새 탭 버튼을 눌러주세요',
rp_h:'왜 신고하나요?',rp_spam:'스팸이나 광고',rp_bad:'위험하거나 수상한 사이트',rp_broken:'열리지 않아요',rp_other:'기타',rp_done:'신고했어요. 고마워요',
del_q:'이 작품을 삭제할까요? 받은 좋아요도 함께 사라지고 되돌릴 수 없어요.',cancel:'취소',yes_del:'삭제',
toast_saved:'저장했어요',toast_posted:'올라갔어요!',toast_del:'삭제했어요',toast_out:'로그아웃했어요',err_save:'저장하지 못했어요. 다시 시도해주세요',self_like:'내 작품엔 좋아요를 누를 수 없어요',gone:'찾을 수 없는 작품이에요',
pts:'점',opens:'플레이',makers_n:'제작자 {n}명',works_n:'작품 {n}개',close:'닫기',copy_hint:'아래 링크를 복사해서 보내세요',lang:'EN'},
en:{quick_ph:'Paste your link',paste:'Paste',up_id:'Your ID (just once)',up_login:'Log in with Google and share',nl_h:'I don’t have a link yet',
nl_claude_t:'Made it with Claude',nl_claude_d:'Publish or share your artifact so anyone can view it, then copy that link. It may open in a new tab.',
nl_file_t:'Have an HTML file or folder',nl_file_d:'Name the start file index.html and drag the whole folder in to get a link. Sign up to Netlify and claim it within an hour to keep it.',nl_file_btn:'Open Netlify Drop',
nl_gh_t:'Put it on GitHub',nl_gh_d:'Turn on Pages in the repository settings, then paste the repository address. We turn it into the game address.',
fix_gh:'Turned the GitHub repository address into the game address',paste_fail:'Pasting is blocked here. Long press the box or use ⌘V',nav_rank:'Rankings',nav_explore:'Explore',nav_upload:'Share',profile_make:'Create profile',login:'Log in',
hero_a:'Made something with AI?',hero_b:'Show it off with one link',hero_p:'Games, apps, websites, anything goes. Paste the address and it goes live, and anyone can play it right here with one tap.',hero_cta:'Share my work',hero_cta2:'Look around',
st_works:'works',st_makers:'makers',st_countries:'countries',art_t:'A podium with game, app and website windows placed first, second and third',
rank_h:'Rankings',tab_works:'Works',tab_makers:'Makers',tab_countries:'Country battle',cty_sub:'Every maker’s points, added up by country',
p_today:'Today',p_week:'This week',p_month:'This month',p_all:'All time',
rank_note:'Score is likes × 3 plus the number of signed in people who played it. Each account can like a work once, and never its own.',
empty_rank:'No rankings for this period yet',empty_rank_sub:'Works show up here once they get likes.',empty_cty:'Countries compete here once makers who picked one start scoring.',
exp_h:'Explore',search_ph:'Search titles, descriptions, IDs',cat_all:'All',cat_game:'Games',cat_app:'Apps',cat_web:'Websites',cat_tool:'Tools',cat_art:'Art & music',cat_etc:'Other',
sort_hot:'Popular',sort_rise:'Rising',sort_new:'Newest',empty_exp:'Waiting for the very first work',empty_exp_sub:'Share now and you’re number one.',no_match:'Nothing matches that',
how_h:'Sharing takes three steps',how1_t:'Paste the link',how1_d:'Any address that’s live on the web, like GitHub Pages, Vercel or Claude.',how2_t:'Title and one line',how2_d:'We pull the title from the site. Add one line about it if you like.',how3_t:'Hit share',how3_d:'People play it right here in one tap, and it climbs the rankings as it gets likes.',
safe_h:'Safe for everyone to click',safe1:'Only https links, and we open each one before it goes live',safe2:'Installer links such as exe or apk are blocked',safe3:'Short links are blocked so you can see where you’re going',safe4:'Three reports hide a work automatically',
foot:'뚝딱 (ttukttak) is where anyone shares what they made with AI.',foot_p:'Beta',
loading:'Loading',offline:'Couldn’t load the data. Please try again in a moment.',
pf_h:'Create your profile',pf_h2:'My profile',pf_id:'ID',pf_id_hint:'2 to 16 letters, numbers or _',pf_c:'Country or region',pf_c_hint:'Shown next to your ID in rankings. Pick Prefer not to say to leave it out.',pf_save:'Save',pf_mine:'My works',pf_none:'You haven’t shared anything yet',logged_as:'Signed in as {e}',logout:'Log out',
err_id_bad:'IDs use 2 to 16 letters, numbers or _',err_id_taken:'Someone already uses that ID',
login_h:'Log in',login_p:'Playing needs no account. Log in to like works or share your own.',login_btn:'Continue with Google',login_hint:'You’ll pick an ID and country next.',err_login:'Couldn’t start the login. Please try again',claimed:'Jay’s account is linked. You’re an admin now',
up_h:'Share your work',up_h2:'Edit your work',up_url:'Link',up_url_hint:'A link or a whole share message both work',
chk_https:'https link',chk_format:'Valid address',chk_dl:'Not an installer',chk_short:'Not a short link',chk_ip:'Not a raw IP',chk_dupe:'Not posted before',host_known:'Known host',host_other:'Regular website',
live_wait:'Opening the site to check it',live_ok:'The site opens fine',live_embed:'Plays right here on 뚝딱',live_noembed:'This site doesn’t allow being shown inside other pages, so it opens in a new tab',live_skip:'Couldn’t check the site, but you can still share it',
live_broken:'That address doesn’t open. Please check it',live_download:'That’s a download link. Only pages that open on the web are allowed',live_unreachable:'Couldn’t reach that site',live_short:'That’s a short link',live_https:'That isn’t an https link',live_ip:'That’s an IP or internal address',live_format:'That isn’t a valid address',
up_title:'Title',up_desc:'One line about it',up_desc_ph:'e.g. A Joseon era tower defense to play with a friend',up_cat:'Type',up_more:'Show how you made it (optional)',up_ai:'AI used',up_time:'Time it took',t_none:'Prefer not to say',t_h:'An hour or two',t_d:'A day',t_w:'A week',t_m:'Longer',ai_etc:'Other',
up_tip:'Tips or prompts',up_tip_ph:'The prompt you started with or where you got stuck helps others a lot',up_thumb:'Cover image',up_thumb_hint:'Skip it and we’ll make a cover for you',up_thumb_rm:'Remove image',up_go:'Share',up_save:'Save',
err_link:'The link didn’t pass the check',err_title:'Add a title',err_img:'Images up to 8 MB only',err_wait:'Still checking the site. One moment',err_dupe:'Someone already shared that link',err_limit:'You can share up to 10 a day',need_pf:'Create a profile first',
d_open:'New tab',play_now:'Play now',d_like:'Like',d_copy:'Copy link',d_copied:'Link copied. It opens straight into the game',d_report:'Report',d_edit:'Edit',d_del:'Delete',d_hide:'Hide',d_unhide:'Unhide',d_how:'How it was made',d_hidden:'Hidden from others after reports or by a moderator',d_pass:'Passed the auto check',d_made:'Shared {d}',d_inside:'Plays right here',d_outside:'Opens in a new tab',
p_back:'Back',p_full:'Full screen',p_ext:'Open in a new tab',p_info:'About this work',p_noembed:'The site that hosts this work doesn’t allow it to be shown inside other pages.',p_noembed_btn:'Open in a new tab',p_hint:'If nothing shows up, use the new tab button at the top right',
rp_h:'Why are you reporting this?',rp_spam:'Spam or ads',rp_bad:'Dangerous or suspicious',rp_broken:'Doesn’t open',rp_other:'Something else',rp_done:'Reported. Thank you',
del_q:'Delete this work? Its likes go too, and this can’t be undone.',cancel:'Cancel',yes_del:'Delete',
toast_saved:'Saved',toast_posted:'It’s live!',toast_del:'Deleted',toast_out:'Logged out',err_save:'Couldn’t save. Please try again',self_like:'You can’t like your own work',gone:'That work isn’t here',
pts:'pts',opens:'plays',makers_n:'{n} makers',works_n:'{n} works',close:'Close',copy_hint:'Copy the link below and send it',lang:'한국어'}};
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}}};
let L=(()=>{const s=store.get('tt-lang');if(s==='ko'||s==='en')return s;return /^ko/i.test(navigator.language||'')?'ko':'en'})();
const t=(k,v)=>{let s=T[L][k]??T.ko[k]??k;if(v)for(const x in v)s=s.replace('{'+x+'}',v[x]);return s};
const CC=[['KR','대한민국','South Korea'],['SG','싱가포르','Singapore'],['US','미국','United States'],['JP','일본','Japan'],['CN','중국','China'],['TW','대만','Taiwan'],['HK','홍콩','Hong Kong'],['MY','말레이시아','Malaysia'],['ID','인도네시아','Indonesia'],['TH','태국','Thailand'],['VN','베트남','Vietnam'],['PH','필리핀','Philippines'],['IN','인도','India'],['AU','호주','Australia'],['NZ','뉴질랜드','New Zealand'],['GB','영국','United Kingdom'],['DE','독일','Germany'],['FR','프랑스','France'],['CA','캐나다','Canada'],['BR','브라질','Brazil'],['OT','기타 지역','Somewhere else']];
const okC=c=>!!c&&CC.some(x=>x[0]===c);
const cname=c=>{const r=CC.find(x=>x[0]===c);return r?(L==='ko'?r[1]:r[2]):''};
const CATS=['game','app','web','tool','art','etc'],AIS=['Claude','ChatGPT','Gemini','Cursor','Lovable','Replit','v0','Bolt','etc'],TIMES=['h','d','w','m'];
const I={heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.6-4.5-9.4-9.3C1.3 7.8 3.4 4.5 7 4.5c2 0 3.6 1.1 5 2.9 1.4-1.8 3-2.9 5-2.9 3.6 0 5.7 3.3 4.4 6.7-1.8 4.8-9.4 9.3-9.4 9.3z"/></svg>',
play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
no:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
full:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
info:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
user:'<svg class="av" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6z" fill="currentColor"/></svg>',
mallet:'<svg viewBox="0 0 32 32" aria-hidden="true"><g transform="rotate(-35 16 16)"><rect x="14" y="13" width="4.5" height="17" rx="2.2" fill="currentColor"/><rect x="5" y="4" width="22" height="11" rx="3.5" fill="currentColor"/></g><path d="M26.5 21.5l3-1.2M25.5 25.5l2.8 2M22 27.5l.8 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'};
const PAL=[['#ffd23f','#16141a'],['#2f5bff','#fff'],['#ff5a36','#fff'],['#16141a','#ffd23f'],['#8fd3ff','#16141a'],['#ffb3c7','#16141a']];
const ART={game:'<rect x="10" y="10" width="16" height="16" rx="4"/><rect x="30" y="10" width="16" height="16" rx="4"/><rect x="10" y="30" width="16" height="16" rx="4"/><circle cx="138" cy="76" r="12"/><rect x="104" y="88" width="50" height="6" rx="3"/>',
app:'<rect x="122" y="10" width="26" height="44" rx="6"/><rect x="10" y="70" width="44" height="8" rx="4"/><rect x="10" y="84" width="28" height="8" rx="4"/>',
web:'<rect x="10" y="10" width="140" height="14" rx="5"/><rect x="10" y="80" width="40" height="10" rx="4"/><rect x="56" y="80" width="94" height="10" rx="4"/>',
tool:'<circle cx="24" cy="24" r="13"/><rect x="120" y="62" width="26" height="26" rx="6" transform="rotate(45 133 75)"/>',
art:'<circle cx="134" cy="24" r="13"/><path d="M0 86c20-14 40-14 60 0s40 14 60 0 40-10 40-10v24H0z"/>',
etc:'<path d="M24 8l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><circle cx="136" cy="78" r="11"/>'};
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.codePointAt(0))>>>0;return h};
const S={sb:null,uid:null,email:'',me:null,admin:false,profiles:{},works:[],st:{per:{lk:{},pl:{},op:{}},all:{lk:{},pl:{},op:{}},rise:{lk:{},pl:{},op:{}}},myLikes:new Set(),loaded:false,err:false,
tab:'works',period:'week',cat:'all',sort:'hot',q:'',modal:null,detail:null,edit:null,reporting:false,copyUrl:null,thumbFile:null,thumbRm:false,after:null,back:null,confirmFn:null,check:null,checkSeq:0,titleTouched:false,player:null,played:new Set(),loginIntent:null,routedW:false};
const device=(()=>{let d=store.get('tt-dev');if(!d||!/^[a-z0-9]{16,40}$/.test(d)){d=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(36).padStart(2,'0')).join('');store.set('tt-dev',d)}return d})();
const first=s=>esc([...String(s||'?').trim()][0]||'?');
const flag=c=>okC(c)?`<span class="fl" title="${esc(cname(c))}">${esc(c)}</span>`:'';
const avatar=(u,h,big)=>{const[bg,fg]=PAL[hsh(u)%PAL.length];return `<span class="av${big?' lg':''}" style="background:${bg};color:${fg}">${first(h)}</span>`};
function cover(w,cls){if(w.th&&THUMB_RE.test(w.th))return `<div class="cv ${cls}"><img src="${esc(w.th)}" alt="" loading="lazy"></div>`;const[bg,fg]=PAL[hsh(w.id)%PAL.length];return `<div class="cv ${cls}" style="background:${bg};color:${fg}"><svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="currentColor" opacity=".3">${ART[w.c]||ART.etc}</g></svg><b>${first(w.t)}</b></div>`}
const safeUrl=u=>/^https:\/\//i.test(u||'');
const pageUrl=()=>location.origin+location.pathname;

/* data */
const toW=r=>({id:r.id,by:r.user_id,t:r.title||'',d:r.descr||'',u:r.url||'',c:r.category,ai:r.ai||'',h:r.time_spent||'',tip:r.tip||'',th:r.thumb||'',embed:r.embed||'unknown',at:Date.parse(r.created_at)||0,hidden:!!r.hidden,approved:!!r.approved,rc:r.report_count||0});
const find=id=>S.works.find(w=>w.id===id);
const isHidden=w=>w.hidden||(w.rc>=3&&!w.approved);
const shown=()=>S.works.filter(w=>!isHidden(w));
function since(p){if(p==='today'){const d=new Date();d.setHours(0,0,0,0);return d.getTime()}return p==='week'?Date.now()-7*864e5:p==='month'?Date.now()-30*864e5:p==='rise'?Date.now()-3*864e5:0}
async function loadAll(){const[p,w]=await Promise.all([S.sb.from('tt_profiles').select('id,handle,country,is_admin'),S.sb.from('tt_works').select('*').order('created_at',{ascending:false}).limit(1000)]);if(p.error)throw p.error;if(w.error)throw w.error;const pr={};for(const r of p.data||[])pr[r.id]={h:r.handle,c:r.country,admin:!!r.is_admin};S.profiles=pr;S.works=(w.data||[]).map(toW);S.me=S.uid?pr[S.uid]||null:null;S.admin=!!S.me?.admin}
async function statsFrom(ms){const{data,error}=await S.sb.rpc('tt_stats',{p_since:new Date(ms).toISOString()});if(error)throw error;const o={lk:{},pl:{},op:{}};for(const r of data||[]){o.lk[r.work_id]=r.likes;o.pl[r.work_id]=r.plays;o.op[r.work_id]=r.opens}return o}
async function loadStats(){const[a,b,c]=await Promise.all([statsFrom(since(S.period)),statsFrom(0),statsFrom(since('rise'))]);S.st={per:a,all:b,rise:c}}
async function loadLikes(){if(!S.uid){S.myLikes=new Set();return}const{data,error}=await S.sb.from('tt_likes').select('work_id').eq('user_id',S.uid);if(!error)S.myLikes=new Set((data||[]).map(r=>r.work_id))}
async function refresh(){try{await Promise.all([loadAll(),loadStats(),loadLikes()]);S.loaded=true;S.err=false}catch(e){console.warn('load failed',e);if(!S.loaded)S.err=true}render();route()}
function rankAll(){const st=S.st.per;return shown().map(w=>{const l=st.lk[w.id]||0,p=st.pl[w.id]||0;return{w,l,p,s:l*3+p}}).filter(r=>r.s>0).sort((a,b)=>b.s-a.s||b.l-a.l||a.w.at-b.w.at)}
function rankMakers(rows){const m={};for(const r of rows){const u=r.w.by;if(!S.profiles[u])continue;const o=m[u]||(m[u]={u,s:0,l:0});o.s+=r.s;o.l+=r.l}const n={};for(const w of shown())n[w.by]=(n[w.by]||0)+1;return Object.values(m).map(o=>({...o,n:n[o.u]||0})).sort((a,b)=>b.s-a.s||b.l-a.l)}
function rankCountries(mk){const m={};for(const o of mk){const c=S.profiles[o.u]?.c;if(!okC(c)||c==='OT')continue;const x=m[c]||(m[c]={c,s:0,m:0});x.s+=o.s;x.m++}return Object.values(m).sort((a,b)=>b.s-a.s||b.m-a.m)}

/* link check, same rules the database enforces */
const SHORT=['bit.ly','tinyurl.com','t.co','goo.gl','is.gd','ow.ly','buff.ly','cutt.ly','rebrand.ly','shorturl.at','rb.gy','t.ly','tiny.cc','me2.do','han.gl','vo.la','url.kr','s.id'];
const KNOWN=['github.io','vercel.app','netlify.app','pages.dev','streamlit.app','replit.app','repl.co','lovable.app','glitch.me','itch.io','claude.ai','claude.site','web.app','firebaseapp.com','surge.sh','onrender.com','fly.dev','hf.space','huggingface.co','codepen.io','codesandbox.io','stackblitz.com','bolt.host','gitlab.io','framer.website','webflow.io'];
const DL=/\.(exe|msi|apk|ipa|dmg|pkg|zip|rar|7z|tar|gz|bat|cmd|sh|jar|scr|deb|rpm|iso|bin)$/i;
const norm=x=>{try{const v=new URL(String(x).trim());return(v.hostname.replace(/^www\./,'')+v.pathname.replace(/\/+$/,'')+v.search).toLowerCase()}catch(e){return ''}};
function checkUrl(raw,selfId){const s=String(raw||'').trim();let u=null;try{u=new URL(s)}catch(e){}
const https=/^https:\/\//i.test(s),fmt=!!u&&u.protocol==='https:'&&/\.[a-z]{2,}$/i.test(u.hostname)&&!u.username&&!u.password&&s.length<=500&&!/\s/.test(s);
const host=u?u.hostname.toLowerCase().replace(/^www\./,''):'';const dl=!!u&&DL.test(u.pathname),short=SHORT.includes(host),ip=/^[\d.]+$/.test(host)||host.includes(':')||host.includes('[')||host==='localhost';
const n=norm(s),dupe=!!n&&S.works.some(w=>w.id!==selfId&&norm(w.u)===n);
const items=[['chk_https',https],['chk_format',fmt],['chk_dl',fmt&&!dl],['chk_short',fmt&&!short],['chk_ip',fmt&&!ip],['chk_dupe',fmt&&!dupe]];
return{ok:items.every(x=>x[1]),items,host,known:KNOWN.some(k=>host===k||host.endsWith('.'+k))}}

/* accept whatever people paste: a share message, a bare domain, a GitHub repo */
function tidyUrl(raw){let s=String(raw||'').trim();if(!s)return{url:'',gh:false};const m=s.match(/https?:\/\/[^\s<>"'`]+/i);if(m)s=m[0].replace(/[),.!?\]]+$/,'');else if(/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(s)&&!/\.html?$/i.test(s.split('/')[0]))s='https://'+s;
s=s.replace(/^http:\/\//i,'https://');const g=s.match(/^https:\/\/(?:www\.)?github\.com\/([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+?)(?:\.git)?\/?$/i);if(g){const user=g[1].toLowerCase(),repo=g[2];return{url:'https://'+user+'.github.io/'+(repo.toLowerCase()===user+'.github.io'?'':repo+'/'),gh:true}}return{url:s,gh:false}}

/* render */
function renderHeader(){const el=$('#me');if(S.me){el.dataset.act='profile';el.innerHTML=`${avatar(S.uid,S.me.h)}<span>${esc(S.me.h)}</span>${flag(S.me.c)}`;el.setAttribute('aria-label',S.me.h)}else if(S.uid){el.dataset.act='profile';el.innerHTML=`${I.user}<span>${esc(t('profile_make'))}</span>`;el.setAttribute('aria-label',t('profile_make'))}else{el.dataset.act='login';el.innerHTML=`${I.user}<span>${esc(t('login'))}</span>`;el.setAttribute('aria-label',t('login'))}el.hidden=!S.sb}
function renderNote(){const n=$('#note');const m=S.err?t('offline'):'';n.textContent=m;n.hidden=!m}
function renderStats(){const ws=shown(),mk=new Set(ws.map(w=>w.by)),cs=new Set([...mk].map(u=>S.profiles[u]?.c).filter(c=>okC(c)&&c!=='OT'));const r=S.loaded;$('#s-w').textContent=r?ws.length:'·';$('#s-m').textContent=r?mk.size:'·';$('#s-c').textContent=r?cs.size:'·'}
const emptyBox=(a,b,cta)=>`<div class="eb">${I.mallet}<b>${esc(a)}</b><span>${esc(b)}</span>${cta?`<button class="btn" data-act="upload">${esc(t('hero_cta'))}</button>`:''}</div>`;
function rowWork(r,i){const w=r.w,p=S.profiles[w.by]||{};return `<li><button class="rr" data-act="detail" data-id="${esc(w.id)}"><span class="no${i<3?' n'+(i+1):''}">${i+1}</span>${cover(w,'xs')}<span class="rt"><b>${esc(w.t)}</b><small>${esc(p.h||'?')} ${flag(p.c)}</small></span><span class="rs"><span class="ic">${I.heart}${r.l}</span><span class="ic">${I.play}${r.p}</span><b>${r.s}<i>${esc(t('pts'))}</i></b></span></button></li>`}
function rowMaker(o,i){const p=S.profiles[o.u]||{};return `<li><button class="rr" data-act="maker" data-id="${esc(o.u)}"><span class="no${i<3?' n'+(i+1):''}">${i+1}</span><span style="display:grid;place-items:center">${avatar(o.u,p.h,true)}</span><span class="rt"><b>${esc(p.h||'?')}</b><small>${flag(p.c)} ${esc(cname(p.c))} · ${esc(t('works_n',{n:o.n}))}</small></span><span class="rs"><span class="ic">${I.heart}${o.l}</span><b>${o.s}<i>${esc(t('pts'))}</i></b></span></button></li>`}
function renderRank(){for(const b of document.querySelectorAll('[data-act=period]'))b.setAttribute('aria-pressed',String(b.dataset.v===S.period));for(const b of document.querySelectorAll('[data-act=tab]'))b.setAttribute('aria-pressed',String(b.dataset.v===S.tab));
const box=$('#rlist'),cb=$('#clist');if(!S.loaded){const m=esc(S.err?t('offline'):t('loading'));box.innerHTML=`<li class="empty">${m}</li>`;cb.innerHTML=`<li class="ce">${m}</li>`;return}
const rows=rankAll(),mk=rankMakers(rows),cs=rankCountries(mk);
if(S.tab==='works')box.innerHTML=rows.length?rows.slice(0,20).map(rowWork).join(''):`<li>${emptyBox(t('empty_rank'),t('empty_rank_sub'),false)}</li>`;
else box.innerHTML=mk.length?mk.slice(0,20).map(rowMaker).join(''):`<li>${emptyBox(t('empty_rank'),t('empty_rank_sub'),false)}</li>`;
const max=cs[0]?.s||1;cb.innerHTML=cs.length?cs.slice(0,12).map((c,i)=>`<li><span class="cn">${i+1}</span>${flag(c.c)}<span class="cnm">${esc(cname(c.c))}<small>${esc(t('makers_n',{n:c.m}))}</small></span><b>${c.s}</b><span class="bar"><i style="width:${Math.max(4,Math.round(c.s/max*100))}%"></i></span></li>`).join(''):`<li class="ce">${esc(t('empty_cty'))}</li>`}
function playTarget(w,inner,cls,label){if(w.embed==='no'&&safeUrl(w.u))return `<a class="${cls}" href="${esc(w.u)}" target="_blank" rel="noopener noreferrer" data-act="ext" data-id="${esc(w.id)}" aria-label="${esc(label)}">${inner}</a>`;return `<button class="${cls}" data-act="play" data-id="${esc(w.id)}" aria-label="${esc(label)}">${inner}</button>`}
function card(w){const p=S.profiles[w.by]||{},liked=S.myLikes.has(w.id),st=S.st.all;const badge=`<span class="pb">${w.embed==='no'?I.ext:I.play}${esc(t('play_now'))}</span>`;
return `<article class="cd${isHidden(w)?' hid':''}">${playTarget(w,cover(w,'md')+badge,'cb',t('play_now')+', '+w.t)}<div class="ci"><span class="tg">${esc(t('cat_'+(CATS.includes(w.c)?w.c:'etc')))}</span><h3><button data-act="detail" data-id="${esc(w.id)}">${esc(w.t)}</button></h3><p>${esc(w.d)}</p><div class="cf"><span class="by">${avatar(w.by,p.h)}<span class="bn">${esc(p.h||'?')}</span>${flag(p.c)}</span><span class="ic" title="${esc(t('opens'))}">${I.play}${st.op[w.id]||0}</span><button class="lkb${liked?' on':''}" data-act="like" data-id="${esc(w.id)}" aria-pressed="${liked}" aria-label="${esc(t('d_like'))}">${I.heart}<span>${st.lk[w.id]||0}</span></button></div></div></article>`}
function renderCats(){$('#cats').innerHTML=['all',...CATS].map(c=>`<button class="pl" data-act="cat" data-v="${c}" aria-pressed="${S.cat===c}">${esc(t('cat_'+c))}</button>`).join('')}
function renderExplore(){renderCats();const box=$('#grid');if(!S.loaded){box.innerHTML=`<p class="empty">${esc(S.err?t('offline'):t('loading'))}</p>`;return}
const all=S.works;if(!all.length){box.innerHTML=emptyBox(t('empty_exp'),t('empty_exp_sub'),true);return}
let ws=all.filter(w=>S.cat==='all'||w.c===S.cat||(S.cat==='etc'&&!CATS.includes(w.c)));const q=S.q.trim().toLowerCase();if(q)ws=ws.filter(w=>[w.t,w.d,S.profiles[w.by]?.h].some(x=>String(x||'').toLowerCase().includes(q)));
if(S.sort==='new')ws.sort((a,b)=>b.at-a.at);else{const s2=S.sort==='rise'?S.st.rise:S.st.all;const sc=w=>(s2.lk[w.id]||0)*3+(s2.pl[w.id]||0);ws.sort((a,b)=>sc(b)-sc(a)||b.at-a.at)}
box.innerHTML=ws.length?ws.map(card).join(''):`<p class="empty">${esc(t('no_match'))}</p>`}
function renderDetail(){if(!S.detail)return;const box=$('#dt'),w=find(S.detail);if(!w){box.innerHTML=`<h2 id="dt-h" style="font-size:22px;margin:6px 50px 0 0">${esc(S.loaded?t('gone'):t('loading'))}</h2>`;return}
const p=S.profiles[w.by]||{},st=S.st.all,l=st.lk[w.id]||0,op=st.op[w.id]||0,liked=S.myLikes.has(w.id),mine=!!S.uid&&w.by===S.uid,safe=safeUrl(w.u),c=checkUrl(w.u,w.id),hid=isHidden(w);
const date=w.at?new Date(w.at).toLocaleDateString(L==='ko'?'ko-KR':'en-SG',{year:'numeric',month:'short',day:'numeric'}):'';
const tags=[t('cat_'+(CATS.includes(w.c)?w.c:'etc')),AIS.includes(w.ai)?(w.ai==='etc'?t('ai_etc'):w.ai):'',TIMES.includes(w.h)?t('t_'+w.h):''].filter(Boolean);
const own=mine?`<button class="gb s" data-act="edit" data-id="${esc(w.id)}">${esc(t('d_edit'))}</button><button class="gb s" data-act="del" data-id="${esc(w.id)}">${esc(t('d_del'))}</button>`:'';
const rep=!mine&&S.uid?`<button class="gb s" data-act="report" aria-expanded="${S.reporting}">${esc(t('d_report'))}</button>`:'';
const mod=S.admin?(hid?`<button class="gb s" data-act="unhide" data-id="${esc(w.id)}">${esc(t('d_unhide'))}</button>`:`<button class="gb s" data-act="hide" data-id="${esc(w.id)}">${esc(t('d_hide'))}</button>`):'';
const playBtn=safe?playTarget(w,`${w.embed==='no'?I.ext:I.play}${esc(t('play_now'))}`,'btn',t('play_now')):'';
const extBtn=safe&&w.embed!=='no'?`<a class="gb s" href="${esc(w.u)}" target="_blank" rel="noopener noreferrer" data-act="ext" data-id="${esc(w.id)}">${esc(t('d_open'))}${I.ext}</a>`:'';
box.innerHTML=`<div class="dv">${hid?`<p class="warn">${esc(t('d_hidden'))}</p>`:''}${cover(w,'lg')}<div class="tags">${tags.map(x=>`<span class="tg">${esc(x)}</span>`).join('')}</div><h2 id="dt-h">${esc(w.t)}</h2>
<div class="dby">${avatar(w.by,p.h)}<b>${esc(p.h||'?')}</b>${flag(p.c)}<span>${esc(cname(p.c))}</span><span aria-hidden="true">·</span><span>${esc(t('d_made',{d:date}))}</span></div>${w.d?`<p class="dd">${esc(w.d)}</p>`:''}
<div class="acts">${playBtn}<button class="lkb big${liked?' on':''}" data-act="like" data-id="${esc(w.id)}" aria-pressed="${liked}">${I.heart}<span>${esc(t('d_like'))} ${l}</span></button><span class="ic mut">${I.play}${esc(t('opens'))} ${op}</span></div>
<div class="meta">${c.ok?`<span class="ok">${I.check}${esc(t('d_pass'))}</span>`:''}<span class="tg">${esc(w.embed==='no'?t('d_outside'):t('d_inside'))}</span><span class="tg">${esc(c.known?t('host_known'):t('host_other'))}</span><span class="host">${esc(c.host)}</span></div>
${w.tip?`<h3 class="h3">${esc(t('d_how'))}</h3><div class="how2">${esc(w.tip)}</div>`:''}
<div class="acts sm"><button class="gb s" data-act="copy" data-id="${esc(w.id)}">${esc(t('d_copy'))}</button>${extBtn}${own}${rep}${mod}</div>
${S.copyUrl?`<p class="hint" style="margin-top:12px">${esc(t('copy_hint'))}</p><input class="cpy" readonly value="${esc(S.copyUrl)}" aria-label="${esc(t('d_copy'))}">`:''}
${S.reporting&&!mine?`<div class="rp"><b>${esc(t('rp_h'))}</b><div class="chips2">${['spam','bad','broken','other'].map(k=>`<button class="gb s" data-act="rp" data-id="${esc(w.id)}" data-v="${k}">${esc(t('rp_'+k))}</button>`).join('')}</div></div>`:''}</div>`}
function renderMine(){$('#mine-wrap').hidden=!S.me;$('#acct').textContent=S.email?t('logged_as',{e:S.email}):'';const ws=S.works.filter(w=>w.by===S.uid);$('#mine').innerHTML=ws.length?ws.map(w=>`<li>${cover(w,'xs')}<span>${esc(w.t)}</span><button class="gb s" data-act="edit" data-id="${esc(w.id)}">${esc(t('d_edit'))}</button><button class="gb s" data-act="del" data-id="${esc(w.id)}">${esc(t('d_del'))}</button></li>`).join(''):`<li class="mut">${esc(t('pf_none'))}</li>`}
function renderPlayerBar(){if(!S.player)return;const w=find(S.player);if(!w)return;const p=S.profiles[w.by]||{},liked=S.myLikes.has(w.id),l=S.st.all.lk[w.id]||0;$('#p-title').textContent=w.t;$('#p-by').textContent=p.h||'';const b=$('#p-like');b.dataset.id=w.id;b.classList.toggle('on',liked);b.setAttribute('aria-pressed',String(liked));b.innerHTML=`${I.heart}<span>${l}</span>`}
function render(){renderHeader();renderNote();renderStats();renderRank();renderExplore();renderPlayerBar();if(S.modal==='m-detail')renderDetail();if(S.modal==='m-profile')renderMine()}

/* upload form helpers */
function renderCheck(){const v=$('#up-url').value.trim(),box=$('#chk'),lv=$('#live');const r=v?checkUrl(v,S.edit?.id):null;
$('#up-rest').hidden=!S.edit&&!(r&&r.ok);$('#nolink').hidden=!!(r&&r.ok)||!!S.edit;
box.innerHTML=r&&!r.ok?r.items.filter(x=>!x[1]).slice(0,1).map(([k])=>`<li class="n">${I.no}${esc(t(k))}</li>`).join(''):'';
const c=S.check;if(!r||!r.ok||!c){lv.innerHTML='';return}
if(c.state==='wait'){lv.className='live';lv.innerHTML=`<i class="spin"></i>${esc(t('live_wait'))}`;return}
if(c.ok===true){lv.className='live y';lv.innerHTML=`${I.check}${esc(t('live_ok'))} · ${esc(c.embed==='no'?t('live_noembed'):t('live_embed'))}`;return}
if(c.ok===false){lv.className='live n';lv.innerHTML=`${I.no}${esc(t('live_'+(['broken','download','unreachable','short','https','ip','format'].includes(c.reason)?c.reason:'broken')))}`;return}
lv.className='live';lv.textContent=t('live_skip')}
let chkTimer;function onUrlInput(){clearTimeout(chkTimer);const v=$('#up-url').value.trim();S.check=null;const r=checkUrl(v,S.edit?.id);if(!r.ok||(S.edit&&S.edit.u===v)){renderCheck();return}
S.check={state:'wait'};renderCheck();const seq=++S.checkSeq;chkTimer=setTimeout(async()=>{let res;try{const{data,error}=await S.sb.functions.invoke('tt-check',{body:{url:v}});if(error)throw error;res=data&&typeof data==='object'?data:{ok:null}}catch(e){res={ok:null}}
if(seq!==S.checkSeq)return;S.check={state:'done',ok:res.ok,reason:res.reason||'',embed:res.embed==='no'?'no':res.embed==='yes'?'yes':'unknown',title:String(res.title||'')};
const ti=$('#up-title');if(S.check.ok&&S.check.title&&!S.titleTouched&&!ti.value.trim())ti.value=S.check.title.slice(0,40);renderCheck()},450)}
let prevUrl=null;function renderPrev(){const b=$('#prev');if(prevUrl){URL.revokeObjectURL(prevUrl);prevUrl=null}let src='';if(S.thumbFile){prevUrl=URL.createObjectURL(S.thumbFile);src=prevUrl}else if(S.edit?.th&&!S.thumbRm&&THUMB_RE.test(S.edit.th))src=S.edit.th;if(!src){b.hidden=true;b.innerHTML='';return}b.hidden=false;b.innerHTML=`<img src="${esc(src)}" alt=""><button type="button" class="gb s" data-act="thumb-rm">${esc(t('up_thumb_rm'))}</button>`}

function fixUrlBox(){const el=$('#up-url'),fx=tidyUrl(el.value);if(fx.url&&fx.url!==el.value.trim()){el.value=fx.url;if(fx.gh)toast(t('fix_gh'));onUrlInput()}}
async function pasteUrl(){try{const v=await navigator.clipboard.readText();if(!v)throw 0;$('#up-url').value=v;onUrlInput();fixUrlBox()}catch(e){toast(t('paste_fail'));$('#up-url').focus()}}
function syncUploadUser(){$('#up-idf').hidden=!(S.uid&&!S.me);$('#thumb-f').hidden=!S.uid;$('#up-go').textContent=t(S.edit?'up_save':S.uid?'up_go':'up_login')}
const DRAFT=['url','title','desc','ai','time','tip'];
function saveDraft(){const d={};for(const k of DRAFT)d[k]=$('#up-'+k).value;d.cat=document.querySelector('input[name=up-cat]:checked')?.value;ss.set('tt-draft',JSON.stringify(d))}
function restoreDraft(){let d=null;try{d=JSON.parse(ss.get('tt-draft'))}catch(e){}ss.del('tt-draft');if(!d)return;for(const k of DRAFT)$('#up-'+k).value=d[k]||'';S.titleTouched=!!d.title;const r=document.querySelector(`input[name=up-cat][value="${CATS.includes(d.cat)?d.cat:'game'}"]`);if(r)r.checked=true;if(d.ai||d.time||d.tip)$('#up-more').open=true;onUrlInput()}

/* language */
function buildSelects(){const pc=$('#pf-c'),cv=pc.value;pc.innerHTML=`<option value="">${esc(t('t_none'))}</option>`+CC.map(c=>`<option value="${c[0]}">${esc(L==='ko'?c[1]:c[2])}</option>`).join('');pc.value=cv;
const ai=$('#up-ai'),av=ai.value;ai.innerHTML=`<option value="">${esc(t('t_none'))}</option>`+AIS.map(a=>`<option value="${a}">${esc(a==='etc'?t('ai_etc'):a)}</option>`).join('');ai.value=av;
const uc=$('#up-cats'),cur=uc.querySelector('input:checked')?.value||'game';uc.innerHTML=CATS.map(c=>`<label><input type="radio" name="up-cat" value="${c}"${c===cur?' checked':''}><span>${esc(t('cat_'+c))}</span></label>`).join('')}
function applyLang(){document.documentElement.lang=L;for(const el of document.querySelectorAll('[data-t]'))el.textContent=t(el.dataset.t);for(const el of document.querySelectorAll('[data-tp]'))el.placeholder=t(el.dataset.tp);for(const el of document.querySelectorAll('[data-ta]')){el.setAttribute('aria-label',t(el.dataset.ta));el.title=t(el.dataset.ta)}$('#lang').textContent=t('lang');for(const b of document.querySelectorAll('.x'))b.innerHTML=I.x;$('#p-back').innerHTML=I.back;$('#p-full').innerHTML=I.full;$('#p-ext').innerHTML=I.ext;$('#p-info').innerHTML=I.info;buildSelects();if(S.modal==='m-upload'){renderCheck();syncUploadUser()}render()}
function setLang(l){L=l;store.set('tt-lang',l);applyLang()}

/* modals */
function open(id){const ov=$('#ov');if(ov.hidden)S.lastFocus=document.activeElement;ov.hidden=false;for(const s of ov.querySelectorAll('.sheet'))s.hidden=s.id!==id;S.modal=id;document.documentElement.classList.add('lock');const sh=$('#'+id);const el=id==='m-profile'||id==='m-upload'?sh.querySelector(id==='m-upload'?'#up-url':'input[type=text]'):sh;setTimeout(()=>(el||sh).focus(),20)}
function close(){$('#ov').hidden=true;S.modal=null;S.detail=null;S.reporting=false;S.copyUrl=null;if(!S.player)document.documentElement.classList.remove('lock');try{S.lastFocus?.focus()}catch(e){}}
let tt;function toast(m){const el=$('#toast');el.textContent=m;el.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{el.hidden=true},2800)}
function ask(msg,fn){S.back=S.modal;S.confirmFn=fn;$('#cf-msg').textContent=msg;open('m-confirm')}
function fail(e){console.warn(e);toast(t('err_save'))}

/* auth */
function setSession(ses){S.uid=ses?.user?.id||null;S.email=ses?.user?.email||''}
function needLogin(intent){if(S.uid)return true;S.loginIntent=intent||null;open('m-login');return false}
async function login(){if(S.loginIntent)ss.set('tt-intent',S.loginIntent);const{error}=await S.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:pageUrl()}});if(error)toast(t('err_login'))}
async function logout(){await S.sb.auth.signOut();close();toast(t('toast_out'))}
async function afterLogin(){if(!S.uid)return;const code=ss.get('tt-claim');if(code){ss.del('tt-claim');const{data}=await S.sb.rpc('tt_claim',{p_code:code});if(data){await refresh();toast(t('claimed'))}}
const intent=ss.get('tt-intent');ss.del('tt-intent');if(!intent)return;resume(intent)}
function resume(intent){if(intent==='upload')openUpload();else if(intent==='profile')openProfile();else if(intent&&intent.startsWith('like:'))toggleLike(intent.slice(5))}

/* profile */
function openProfile(){if(!needLogin('profile'))return;const m=S.me;$('#pf-h').textContent=t(m?'pf_h2':'pf_h');$('#pf-id').value=m?.h||'';$('#pf-c').value=okC(m?.c)?m.c:'';$('#pf-err').textContent='';renderMine();open('m-profile')}
async function saveProfile(e){e.preventDefault();if(!needLogin('profile'))return;const h=$('#pf-id').value.trim(),c=$('#pf-c').value,err=$('#pf-err');if(!/^[A-Za-z0-9_가-힣]{2,16}$/.test(h)){err.textContent=t('err_id_bad');return}
if(Object.entries(S.profiles).some(([u,p])=>u!==S.uid&&String(p?.h||'').toLowerCase()===h.toLowerCase())){err.textContent=t('err_id_taken');return}
const old=S.me,btn=e.submitter;if(btn)btn.disabled=true;try{const q=old?S.sb.from('tt_profiles').update({handle:h,country:okC(c)?c:''}).eq('id',S.uid):S.sb.from('tt_profiles').insert({id:S.uid,handle:h,country:okC(c)?c:''});const{error}=await q;
if(error){if(error.code==='23505')err.textContent=t('err_id_taken');else fail(error);return}await refresh();toast(t('toast_saved'));const nx=S.after;S.after=null;if(nx&&nx!=='profile'){close();resume(nx)}else if(!old)close();else renderMine()}finally{if(btn)btn.disabled=false}}

/* upload */
function startUpload(url){openUpload();if(url){$('#up-url').value=url;onUrlInput();fixUrlBox()}}
function openUpload(w){S.edit=w||null;S.thumbFile=null;S.thumbRm=false;S.check=null;S.titleTouched=!!w;$('#up-form').reset();buildSelects();$('#up-h').textContent=t(w?'up_h2':'up_h');$('#nolink').open=false;$('#up-more').open=false;
if(w){$('#up-url').value=w.u||'';$('#up-title').value=w.t||'';$('#up-desc').value=w.d||'';const r=document.querySelector(`input[name=up-cat][value="${CATS.includes(w.c)?w.c:'etc'}"]`);if(r)r.checked=true;$('#up-ai').value=AIS.includes(w.ai)?w.ai:'';$('#up-time').value=TIMES.includes(w.h)?w.h:'';$('#up-tip').value=w.tip||'';if(w.ai||w.h||w.tip||w.th)$('#up-more').open=true}
$('#up-err').textContent='';syncUploadUser();renderPrev();renderCheck();open('m-upload');if(!w)restoreDraft()}
async function shrink(f){try{const bmp=await createImageBitmap(f),sc=Math.min(1,960/bmp.width),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(bmp.width*sc));cv.height=Math.max(1,Math.round(bmp.height*sc));cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);return await new Promise(r=>cv.toBlob(b=>r(b),'image/jpeg',.86))}catch(e){return null}}
async function uploadThumb(f){const blob=await shrink(f);if(!blob)throw new Error('image');const path=`${S.uid}/${crypto.randomUUID()}.jpg`;const{error}=await S.sb.storage.from('tt-thumbs').upload(path,blob,{contentType:'image/jpeg'});if(error)throw error;return S.sb.storage.from('tt-thumbs').getPublicUrl(path).data.publicUrl}
function dropThumb(url){if(url&&url.startsWith(THUMB_PUB))S.sb.storage.from('tt-thumbs').remove([url.slice(THUMB_PUB.length)]).catch(()=>{})}
async function submitUpload(e){e.preventDefault();fixUrlBox();const err=$('#up-err'),url=$('#up-url').value.trim(),c=checkUrl(url,S.edit?.id),was=S.edit;if(!c.ok){err.textContent=t('err_link');$('#up-url').focus();return}
const same=was&&was.u===url;if(!same){if(S.check?.state==='wait'){err.textContent=t('err_wait');return}if(S.check?.ok===false){err.textContent=t('live_'+(S.check.reason||'broken'));return}}
const title=$('#up-title').value.trim();if(!title){err.textContent=t('err_title');$('#up-title').focus();return}
if(!S.uid){saveDraft();S.loginIntent='upload';login();return}
let newId='';if(!S.me){newId=$('#up-id').value.trim();if(!/^[A-Za-z0-9_가-힣]{2,16}$/.test(newId)){err.textContent=t('err_id_bad');$('#up-id').focus();return}}
const btn=$('#up-go');btn.disabled=true;err.textContent='';try{if(newId){const{error:pe}=await S.sb.from('tt_profiles').insert({id:S.uid,handle:newId,country:''});if(pe){err.textContent=t(pe.code==='23505'?'err_id_taken':'err_save');return}await refresh();syncUploadUser()}let th=was?.th||'';if(S.thumbRm)th='';if(S.thumbFile)th=await uploadThumb(S.thumbFile);
const cat=document.querySelector('input[name=up-cat]:checked')?.value,ai=$('#up-ai').value,h=$('#up-time').value;
const embed=same?was.embed:(S.check?.ok?S.check.embed:'unknown');
const row={title:title.slice(0,40),descr:$('#up-desc').value.trim().slice(0,90),url,category:CATS.includes(cat)?cat:'etc',ai:AIS.includes(ai)?ai:'',time_spent:TIMES.includes(h)?h:'',tip:$('#up-tip').value.trim().slice(0,1200),thumb:th,embed};
const q=was?S.sb.from('tt_works').update(row).eq('id',was.id).select().single():S.sb.from('tt_works').insert({...row,user_id:S.uid}).select().single();const{data,error}=await q;
if(error){if(th&&th!==was?.th)dropThumb(th);err.textContent=error.code==='23505'?t('err_dupe'):error.code==='P0001'?t('err_limit'):error.code==='23514'?t('err_link'):t('err_save');return}
if(was?.th&&was.th!==th)dropThumb(was.th);await refresh();toast(t(was?'toast_saved':'toast_posted'));S.edit=null;openDetail(data.id)}catch(x){fail(x)}finally{btn.disabled=false}}
async function delWork(id){const w=find(id);const{error}=await S.sb.from('tt_works').delete().eq('id',id);if(error){fail(error);return}if(w?.th)dropThumb(w.th);await refresh();toast(t('toast_del'))}

/* likes, plays, reports, moderation */
function bump(id,d){for(const k of['per','all','rise']){const m=S.st[k].lk;m[id]=Math.max(0,(m[id]||0)+d)}}
async function toggleLike(id){if(!needLogin('like:'+id))return;const w=find(id);if(!w)return;if(w.by===S.uid){toast(t('self_like'));return}
const on=S.myLikes.has(id);if(on){S.myLikes.delete(id);bump(id,-1)}else{S.myLikes.add(id);bump(id,1)}render();
const{error}=on?await S.sb.from('tt_likes').delete().eq('user_id',S.uid).eq('work_id',id):await S.sb.from('tt_likes').insert({user_id:S.uid,work_id:id});
if(error&&error.code!=='23505'){if(on){S.myLikes.add(id);bump(id,1)}else{S.myLikes.delete(id);bump(id,-1)}render();fail(error)}}
function recordPlay(id){if(S.played.has(id))return;S.played.add(id);const w=find(id);if(w&&w.by!==S.uid){S.st.all.op[id]=(S.st.all.op[id]||0)+1}S.sb?.rpc('tt_play',{p_work:id,p_device:device}).then(()=>{},()=>{})}
async function sendReport(id,why){if(!needLogin())return;const{error}=await S.sb.from('tt_reports').insert({user_id:S.uid,work_id:id,reason:why});if(error&&error.code!=='23505'){fail(error);return}S.reporting=false;toast(t('rp_done'));renderDetail()}
async function moderate(id,hide){const{error}=await S.sb.rpc('tt_moderate',{p_work:id,p_hide:hide});if(error){fail(error);return}await refresh()}
async function copyLink(id){const w=find(id);if(!w)return;const url=pageUrl()+(w.embed==='no'?'#w-':'#play-')+id;try{await navigator.clipboard.writeText(url);toast(t('d_copied'))}catch(e){S.copyUrl=url;renderDetail()}}
function openDetail(id){S.detail=id;S.reporting=false;S.copyUrl=null;renderDetail();open('m-detail')}

/* player: games run inside the site */
const SANDBOX='allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-pointer-lock allow-modals allow-orientation-lock allow-presentation';
function playWork(id){const w=find(id);if(!w||!safeUrl(w.u))return;if(w.embed==='no'){window.open(w.u,'_blank','noopener');recordPlay(id);return}if(S.modal)close();history.pushState({tt:'play'},'','#play-'+id);showPlayer(id)}
function showPlayer(id){const w=find(id),pl=$('#player'),wrap=$('#p-wrap');if(!w||!safeUrl(w.u)){toast(t('gone'));history.replaceState(null,'',location.pathname+location.search);return}
S.player=id;renderPlayerBar();const ext=$('#p-ext');ext.href=w.u;ext.dataset.id=id;$('#p-full').hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
wrap.innerHTML='';if(w.embed==='no'){wrap.innerHTML=`<div class="pno">${I.ext}<p>${esc(t('p_noembed'))}</p><a class="btn" href="${esc(w.u)}" target="_blank" rel="noopener noreferrer" data-act="ext" data-id="${esc(id)}">${esc(t('p_noembed_btn'))}</a></div>`}
else{const f=document.createElement('iframe');f.title=w.t;f.setAttribute('sandbox',SANDBOX);f.setAttribute('allow','fullscreen; autoplay; gamepad; clipboard-write; screen-wake-lock');f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.addEventListener('load',()=>{try{f.focus()}catch(e){}});f.src=w.u;wrap.appendChild(f);if(w.embed!=='yes'){const h=document.createElement('p');h.className='phint';h.textContent=t('p_hint');wrap.appendChild(h)}recordPlay(id)}
pl.hidden=false;document.documentElement.classList.add('lock');setTimeout(()=>$('#p-back').focus(),30)}
function hidePlayer(){if(!S.player)return;S.player=null;const fs=document.fullscreenElement||document.webkitFullscreenElement;if(fs)(document.exitFullscreen||document.webkitExitFullscreen).call(document).catch?.(()=>{});$('#p-wrap').innerHTML='';$('#player').hidden=true;if(!S.modal)document.documentElement.classList.remove('lock');render()}
function closePlayer(){if(history.state&&history.state.tt==='play')history.back();else{history.replaceState(null,'',location.pathname+location.search);hidePlayer()}}
function fullScreen(){const el=$('#p-wrap');const fn=el.requestFullscreen||el.webkitRequestFullscreen;if(fn)Promise.resolve(fn.call(el)).catch(()=>{})}
function route(){const h=location.hash;if(h.startsWith('#claim=')){ss.set('tt-claim',h.slice(7));history.replaceState(null,'',location.pathname+location.search);if(S.uid)afterLogin();else if(S.sb)needLogin(null);return}if(h.startsWith('#play-')){if(!S.loaded)return;const id=h.slice(6);if(S.player!==id)showPlayer(id);return}if(S.player)hidePlayer();if(h.startsWith('#w-')&&S.loaded&&!S.routedW){S.routedW=true;const id=h.slice(3);if(find(id))openDetail(id)}}

/* events */
document.addEventListener('click',e=>{if(e.target.id==='ov'){close();return}const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
switch(a){case'play':playWork(id);break;case'ext':recordPlay(id);break;case'detail':openDetail(id);break;case'like':toggleLike(id);break;case'upload':startUpload();break;case'paste':pasteUrl();break;case'profile':openProfile();break;case'login':needLogin(null);break;case'google':login();break;case'logout':logout();break;case'close':close();break;case'lang':setLang(L==='ko'?'en':'ko');break;
case'tab':S.tab=b.dataset.v;renderRank();break;case'period':S.period=b.dataset.v;renderRank();if(S.sb)statsFrom(since(S.period)).then(o=>{S.st.per=o;renderRank()},()=>{});break;case'cat':S.cat=b.dataset.v;renderExplore();break;
case'maker':{const h=S.profiles[id]?.h||'';$('#q').value=h;S.q=h;S.cat='all';renderExplore();$('#explore').scrollIntoView();break}
case'edit':{const w=find(id);if(w&&w.by===S.uid)openUpload(w);break}
case'del':ask(t('del_q'),()=>delWork(id));break;case'yes':{const f=S.confirmFn;S.confirmFn=null;S.back=null;close();if(f)f();break}case'no':{const bk=S.back;S.back=null;S.confirmFn=null;if(bk==='m-profile')openProfile();else if(bk==='m-detail'&&S.detail)open('m-detail');else close();break}
case'report':S.reporting=!S.reporting;renderDetail();break;case'rp':sendReport(id,b.dataset.v);break;case'copy':copyLink(id);break;
case'hide':moderate(id,true);break;case'unhide':moderate(id,false);break;
case'pclose':closePlayer();break;case'pfull':fullScreen();break;case'pinfo':if(S.player)openDetail(S.player);break;
case'thumb-rm':S.thumbFile=null;S.thumbRm=true;$('#up-file').value='';renderPrev();break}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(S.modal)close();else if(S.player&&!(document.fullscreenElement||document.webkitFullscreenElement))closePlayer()});
$('#pf-form').addEventListener('submit',saveProfile);$('#up-form').addEventListener('submit',submitUpload);
$('#up-url').addEventListener('input',onUrlInput);$('#up-url').addEventListener('change',fixUrlBox);$('#up-url').addEventListener('paste',()=>setTimeout(fixUrlBox,0));
$('#quick').addEventListener('submit',e=>{e.preventDefault();const el=$('#quick-url'),v=el.value;el.value='';startUpload(v)});
$('#quick-url').addEventListener('paste',()=>setTimeout(()=>$('#quick').requestSubmit(),0));$('#up-title').addEventListener('input',()=>{S.titleTouched=true});
$('#up-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;if(!/^image\//.test(f.type)||f.size>8e6){$('#up-err').textContent=t('err_img');e.target.value='';return}$('#up-err').textContent='';S.thumbFile=f;S.thumbRm=false;renderPrev()});
let qt;$('#q').addEventListener('input',e=>{clearTimeout(qt);qt=setTimeout(()=>{S.q=e.target.value;renderExplore()},150)});
$('#sort').addEventListener('change',e=>{S.sort=e.target.value;renderExplore()});
addEventListener('popstate',route);addEventListener('hashchange',route);

/* boot */
async function boot(){applyLang();if(location.hash.startsWith('#claim=')){ss.set('tt-claim',location.hash.slice(7));history.replaceState(null,'',location.pathname+location.search)}
if(!window.supabase||typeof window.supabase.createClient!=='function'){S.err=true;render();return}
S.sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{storageKey:'tt-auth',flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
try{const{data}=await S.sb.auth.getSession();setSession(data?.session)}catch(e){}
await refresh();if(S.uid)afterLogin();else if(ss.get('tt-claim'))needLogin(null);
S.sb.auth.onAuthStateChange((ev,ses)=>{const was=S.uid;setSession(ses);if(was!==S.uid){if(S.uid&&S.modal==='m-login')close();refresh().then(()=>{if(S.uid)afterLogin()})}});
setInterval(()=>{if(document.visibilityState==='visible'&&!S.player&&!S.modal)refresh()},60000)}
boot();
}
