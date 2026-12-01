/* 2026-12-02 review layer. User-provided guidance is reference, not automatic disposition. */
const refDocs={checks:'reference-checks.pdf',guide:'reference-guidance.pdf',reduction:'reference-reduction.pdf'};
const ruleArticle=a=>'https://www.law.go.kr/법령/선박에서의오염방지에관한규칙/'+a;
const lawArticle=a=>'https://www.law.go.kr/법령/해양환경관리법/'+a;
const update=(id,o)=>Object.assign(lookupRule(id),o);
const standardShip=s=>s.flag==='kr'&&['oil','chemical','cargo','container','passenger','fishing','tug','barge'].includes(s.type)&&Number.isFinite(+s.gt)&&s.gt!==''&&s.gt!=null&&+s.gt>0;
const materialTest=s=>or(and(tanker(s),ge(s.gt,100)),and(not(tanker(s)),ge(s.gt,10000),yes(s.propulsion)));
const sewageTest=s=>{let t=or(and(ge(s.gt,400),not(and(barge(s),not(ge(s.people,16))))),ge(s.people,16));if(t===false||s.toilet==='no')return false;if(t===null||s.toilet!=='yes'||!s.built)return null;return s.built>='2008-03-14'?true:null;};
const oilGearTest=s=>{if(s.oilFuel==='no')return false;if(s.oilFuel!=='yes'||!s.built||s.built<'1993-07-06'||s.type==='barge')return null;let g=+s.gt;if(g<400)return g<(s.type==='oil'?50:100)?false:null;return s.oilAlternative==='yes'?false:s.oilAlternative==='no'?true:null;};
const incineratorTest=s=>s.incinerator==='yes'||(+s.gt>=400&&s.burnSludge==='yes')?true:s.incinerator==='no'&&(+s.gt<400||s.burnSludge==='no')?false:null;
const garbagePlanTest=s=>or(ge(s.gt,100),ge(s.people,15));
update('material',{basis:'법 제66조 · 선박오염방지규칙 제53조 및 별표 30',source:'material',condition:'100 GT 이상 유조선 또는 추진기관이 설치된 10,000 GT 이상 유조선 외 선박. 제53조제4항의 배치·위탁에 따른 비치 간주 적용.',check:'별표 30 종류·수량과 실물 대조. 유처리제·유흡착재·유겔화제는 기준량 10% 이상 선내 비치 및 나머지 보관시설 증빙 확인. 법 제67조에 따른 방제선등 배치·위탁 시 비치한 것으로 간주.',test:materialTest,pen:[crime('자재·약제 미비치 또는 미보관','제129조제2항제10호',1,500)]});
LINKS.material='https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=66037';
update('sewage',{basis:'법 제25조 · 규칙 제14조 및 별표 6',condition:'400 GT 이상(최대승선인원 16명 미만 부선 제외) 또는 검사증서상 16명 이상. 대변용 위생설비 미설치 선박 제외. 건조일·부칙 확인.',test:sewageTest,check:'분뇨처리장치, 마쇄소독장치 또는 저장탱크 및 외부배출관 확인. 선박 길이 24m 미만 등 외부배출관 예외 검토.'});
update('oilgear',{basis:'법 제26조 · 규칙 제15조 및 별표 7·8',condition:'기관구역: 유조선 50 GT 이상 또는 일반선 100 GT 이상 기본 설비 대상. 400 GT 미만은 저장탱크 또는 여과장치 선택 가능. 400 GT 이상 원칙적으로 여과장치·유성찌꺼기탱크·배출관. 10,000 GT 이상 또는 국제특별해역 전용 400 GT 이상은 농도경보장치 추가. 부선·무기름연료·육상 전량 인계 등 별표 예외 및 경과조치 확인.',test:oilGearTest});
update('incinerator',{condition:'설치된 소각기 점검. 400 GT 이상 선박이 유성찌꺼기를 선내 소각하려면 설치(규칙 별표 7 제1호 비고 나목). 미설치만으로 일반 선박 위반 아님.',test:incineratorTest,pen:[...lookupRule('incinerator').pen,fine('소각설비 설치·유지·작동 기준 위반','제3항제4호',200,200),fine('금지해역에서 주·보조기관 또는 보일러로 소각','제3항제5호',200,200)]});
update('garbageplan',{basis:'선박오염방지규칙 제8조제2호 및 별표 3 제5호 (원문 추가 검증 필요)',condition:'100 GT 이상 또는 최대승선인원 15명 이상 기준 참고. 기록부의 단시간 항해 제외를 그대로 적용하지 않음. 별표 3 원문 적용·예외 검증 보류.',test:()=>null});
update('nlsbook',{test:s=>nls(s),condition:'법 제30조제1항제3호: 유해액체물질 산적운송 선박. 실제 화물 분류 확인.'});
update('electronic',{test:s=>yes(s.electronic)});
update('cert',{pen:[...lookupRule('cert').pen,fine('해양오염방지검사증서등 미비치','제4항제12호',30)]});
update('bunker',{basis:'법 제45조제2~4항 · 규칙 제35조',condition:'공급서 사본 제공·보관 대상은 공급업자 및 소형선박 예외 확인. 견본은 공급일부터 소모 시까지, 1년 미만 소모 시 국내 정기항로 3개월·국내 기타 6개월·그 외 1년 기준.',check:'공급서 사본 3년, 견본의 봉인·식별번호 및 보관기간 대조. 국내항해 특례와 실제 소모일 확인.'});
update('response',{condition:'법 제67조제1항: 유조선 500 GT 이상 또는 유조선 외 10,000 GT 이상. 규칙 제54조 지정해역 및 배치 기준 확인.'});
// Guidance table 3: exact substantive inspection points, separately from applicability.
const recordChecks={
 oilbook:{title:'기름기록부',docs:'항해일지, 기관일지, 인도·인수증, 해양오염방지증서, 전자기록부 적합확인서(해당 시)',checks:['배출해역·기준·방법 준수','유조선 화물창 물밸러스트 배출 시 세정도','기름오염방지설비 설치 및 유지·작동','물밸러스트 또는 기름 적재제한 준수','선박발생 폐유 적법처리','기관·화물구역 기록사항 기재','그 밖의 해양오염 방지 사항']},
 garbage:{title:'폐기물기록부',docs:'항해일지, 인도·인수증, 해양오염방지증서, 전자기록부 적합확인서(해당 시)',checks:['해양배출 위치·폐기물 종류 준수','해양배출 및 육상 수용시설 처리 기록','사고 배출 기록','소각기 설치·유지·작동(해당 시)','폐기물관리계획서 비치(해당 시)','폐기물 처리 안내표시판 게시(해당 시)','그 밖의 해양오염 방지 사항']},
 nlsbook:{title:'유해액체물질 기록부',docs:'항해일지, 기관일지, 배출방법 및 설비에 관한 지침서, 인도·인수증, 해양오염방지증서, 전자기록부 적합확인서(해당 시)',checks:['배출해역·사전처리·배출방법 준수','물밸러스트 배출 시 화물창 정화방법','유해액체물질 오염방지설비 설치·유지·작동','화물창 설치기준 적합 여부','배출방법 및 설비 지침서 이행','그 밖의 해양오염 방지 사항']},
 ods:{title:'오존층파괴물질 기록부',docs:'항해일지, 기관일지, 설비제거·수리내역서, 해양오염방지증서, 전자기록부 적합확인서(해당 시)',checks:['오존층파괴물질 설치 여부','설비 목록 작성·관리','충전 및 대기 배출','설비 제거·수리·정비','육상 수용시설 이송','그 밖의 해양오염 방지 사항']}
};
// User-provided tables 4 and 5: numbers are transcribed reference amounts, not unconditional final fines.
const guidance=[
[1,['container'],'폐유저장용기','선명·선박번호·용도 미표기; 소유자 변경 또는 사고로 멸실 후 3개월 미경과 미비치; 기준용량 미달'],
[2,['oilgear','sewage'],'설비 유지·작동','정상 작동하나 계기판 단순 고장; 고장 기록 후 입항하여 수리 중'],
[3,['oilbook','garbage','nlsbook'],'기록부','변경·사고 멸실 후 3개월 미경과 미비치; 기록 요인 발생 후 1개월 미경과 미기록; 서명 누락; 단순 착오이나 정상 처리 인정'],
[4,['sopep'],'비상계획서','변경·사고 멸실 후 3개월 미경과 미비치'],
[5,['pa'],'유해액체물질 지침서','변경·사고 멸실 후 10일 미경과 미비치'],
[6,['cert'],'해양오염방지증서','변경·사고 멸실 후 10일 미경과 미비치'],
[7,['material'],'방제자재·약제','사고 방제로 사용 후 방제완료일부터 3개월 미경과'],
[8,['manager','appointment'],'관리인','면직 후 1개월 미경과; 소유자·운영자 변경 또는 사고 후 10일 미경과 (구체 사안 확인)'],
[9,['fuel'],'기관일지(법44조)','변경·사고 멸실 후 3개월 미경과; 기록 요인 발생 후 1개월 미경과 미기록; 단순 착오 및 고의·중과실 없음 인정'],
[10,['bunker'],'연료유공급서','사고 멸실 후 3개월 미경과 미비치'],[11,['bunker'],'연료유견본','사고 등으로 멸실되어 미보관'],
[12,['discharge'],'기관일지(법22조의2)','기록 요인 발생 후 1개월 미경과 미기록'],[13,['electronic'],'전자기록부 적합확인서','변경·사고 멸실 후 3개월 미경과 미비치. 자료 본문은 절차서로 표기되어 원문 해석 확인 필요'],
[14,['fuel'],'항만대기질법 기관일지','기록 요인 발생 후 1개월 미경과 미기록'],[15,['fuel'],'항만대기질법 전환절차서','변경·사고 멸실 후 3개월 미경과 미비치']];
const reduction=[
[3,['discharge'],'기관일지 미기재(법22조의2)','30만원','기록 요인 발생 후 2개월 미경과 미기록. 자료는 제132조제4항제3호로 표기하나 현행은 제1호의2.'],
[4,['oilbook','garbage','nlsbook'],'오염물질기록부','30만원','최종 기재일부터 2년 이상 3년 이내 보존 또는 기록 요인 발생 후 2개월 미경과 미기록. 개별 기록부 법정 보존기간 확인.'],
[5,['sopep'],'비상계획서','30만원','미비치 시 사용 중인 계획서를 24시간 이내 관할 또는 인근 해경서 제시·확인'],
[6,['manager'],'관리인 미임명','50만원','선박 관리인 하선 후 2개월 미만'],
[7,['electronic'],'전자기록부 적합확인서','30만원','24시간 이내 관할 또는 인근 해경서 제시·확인. 시행령 별표 19 기본 50만원과 구분.'],
[8,['appointment'],'관리인 임명증빙','30만원','24시간 이내 관할 또는 인근 해경서 제시·확인'],
[9,['cert'],'검사증서등 미비치','30만원','선박 외 장소 보관 후 24시간 이내 관할 또는 인근 해경서 제시·확인'],
[10,['fuel'],'기관일지 미기재(법44조)','30만원','기록 요인 발생 후 2개월 미경과 미기록'],[11,['fuel'],'기관일지 미보존(법44조)','50만원','최종기재일부터 8개월 이상 1년 이내 보존(자료 기준; 법정 기산일 별도 확인)'],
[12,['bunker'],'공급서 미보존','50만원','최종 발생일부터 2년 이상 3년 이내 보존'],[13,['bunker'],'연료유견본 미보존','50만원','최종 공급일부터 8개월 이상 1년 이내(국내항해 특례 선확인)'],
[14,['fuel'],'항만대기질법 제10조제3항 기관일지 미기재','1차 30 / 2차 45 / 3차 60만원','기록 요인 발생 후 2개월 미경과 미기재'],[15,['fuel'],'항만대기질법 제10조제4항 기관일지 미보존','1차 50 / 2차 75 / 3차 100만원','최종기재일부터 8개월 이상 1년 이내 보존'],[16,['fuel'],'항만대기질법 제10조제5항 전환절차서','1차 30 / 2차 45 / 3차 60만원','24시간 이내 관할 또는 인근 해경서 제시·확인']];
function referenceKeys(row){let k=row.ids.slice();if(row.kind==='capacity')k.push('container');if(row.id.endsWith('-pa'))k=['pa'];if(row.id.endsWith('-appointment'))k=['appointment'];if(row.id.endsWith('-manager'))k=['manager'];if(row.id.endsWith('-training')||row.id.endsWith('-deputy'))k=[];if(k.some(x=>['oilbook','garbage','nlsbook','ods'].includes(x)))k.push('electronic');return k;}
// status semantics: yes/no based on source-reviewed condition; review means missing data; unverified means rule coverage incomplete.
const checkedRules=new Set(['garbage','oilbook','sopep','manager','nlsbook','electronic','sewage','oilgear','incinerator','material']);
const previousClassify=classify;
classify=function(r,s){if(!checkedRules.has(r.id))return 'unverified';if(!standardShip(s))return 'unverified';let t=r.test(s);return t===true?'yes':t===false?'no':'review';};
const oldFormFor=formFor;
formFor=function(s){if(s.type==='chemical'&&standardShip(s))return +s.gt<100?'5':'4';return oldFormFor(s);};
const previousFormStatus=formStatus;
formStatus=function(row,s){if(row.kind==='report')return 'record';if(!standardShip(s))return 'unverified';if(row.id==='f4-response')return responseStatus(s);if(row.kind==='cargo'||row.kind==='cargo4')return previousFormStatus(row,s);if(row.kind==='capacity'){const c=capacity(s);if(!c)return 'review';return (c.engine||c.cargo)?'yes':'no';}if(row.id==='f4-material')return classify(lookupRule('material'),s);if(row.id==='f4-oilgear')return classify(lookupRule('oilgear'),s);if(row.id==='f4-incinerator')return classify(lookupRule('incinerator'),s);if(row.id.endsWith('-sewage'))return classify(lookupRule('sewage'),s);if(row.id.endsWith('-fuel')||row.id.endsWith('-waste')||row.id.endsWith('-other'))return 'record';if(row.id==='f4-drill')return classify(lookupRule('sopep'),s);if(row.id==='f4-deputy'){let t=lookupRule('manager').test(s);return t===false?'no':t===true&&s.managerAbsent==='yes'?'yes':t===true&&s.managerAbsent==='no'?'no':'review';}if(row.id==='f4-training')return 'unverified';if(row.id==='f4-pa'||row.id==='f4-nlsgear')return nls(s)===false?'no':'unverified';if(row.kind==='review')return 'unverified';let r=lookupRule(row.ids[0]);return r?classify(r,s):'unverified';};
// Correct the form text without changing coordinates.
for(const row of [...form4,...form5]){if(row.id.endsWith('-sewage'))row.check='설비 종류, 형식, 용량, 배관 및 유지·작동. 400 GT 또는 16명 기준, 위생설비 예외·부칙 확인.';if(row.id==='f4-material')row.check=lookupRule('material').check;if(row.id.endsWith('-gplan')||row.id.endsWith('-gperson'))row.check='폐기물 수집·저장·처리 절차, 선원 사용 언어 및 책임자 지정. 별표 3 기준의 원문 추가 검증 필요.';}
function guidanceHTML(row){const keys=referenceKeys(row),has=a=>a[1].some(k=>keys.includes(k));const rec=keys.filter(k=>recordChecks[k]).map(k=>recordChecks[k]);const g=guidance.filter(has),f=reduction.filter(has);return `<section class="review-source"><h3>실무 점검 참고 · 사용자 제공 별표</h3>${rec.map(r=>`<h4>${esc(r.title)} — 별표 3</h4><p><b>대조 확인:</b> ${esc(r.docs)}</p><ul>${r.checks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`).join('')}${g.length?`<h4>지도조치 검토 · 별표 5</h4>${g.map(x=>`<p><b>${x[0]}. ${esc(x[2])}</b><br>${esc(x[3])}</p>`).join('')}<p class="muted">동일 의무자·동일 행위 사안 연 2회 초과 발부 불가(제공 자료). 복수 경미사안은 한 장에 기록. 담당자 판단 사항이며 자동 면제 아님.</p>`:''}${f.length?`<h4>과태료 감경 검토 · 별표 4</h4>${f.map(x=>`<p><b>${x[0]}. ${esc(x[2])} — 자료 표기 ${esc(x[3])}</b><br>${esc(x[4])}</p>`).join('')}<p class="muted">자료 표의 과태료 금액은 감경기준 표기액이며 자동 감경 후 금액으로 확정하지 않음. 항만대기질법 횟수별 금액은 제공 자료 기준으로 최신 시행령 별표 별도 확인. 지도조치·감경·법정 처벌은 별개.</p>`:''}${!rec.length&&!g.length&&!f.length?'<p>제공 별표에서 이 항목에 직접 연결된 사안 없음. 관련 개별 법령 확인.</p>':''}<p><a href="${asset(refDocs.checks)}" target="_blank" rel="noopener">별표 3 원본</a> · <a href="${asset(refDocs.guide)}" target="_blank" rel="noopener">별표 5 원본</a> · <a href="${asset(refDocs.reduction)}" target="_blank" rel="noopener">별표 4 원본</a></p></section>`;}
function missingInfo(row,s){if(row.id==='f4-response')return '법정 배치해역 여부';if(row.id==='f4-material')return '추진기관 설치 여부';if(row.id.endsWith('-sewage'))return '최대승선인원·대변용 설비·건조일(구선박 부칙은 수동 확인)';if(row.id==='f4-oilgear')return '기름연료 사용, 건조일, 여과장치 대체 또는 면제 조건(400 GT 미만 및 부선은 수동 확인)';if(row.id==='f4-incinerator')return '소각기 설치 및 유성찌꺼기 선내 소각 여부';if(row.id==='f4-deputy')return '관리인 직무 불가 여부 및 임명 대상';return '해당 항목의 적용 조건에서 미입력된 제원을 확인';}
// Further confirmed from official Appendix 3 and Article 45.
LINKS.garbageplan='https://www.law.go.kr/LSW/flDownload.do?flSeq=168067065';
update('garbageplan',{basis:'선박오염방지규칙 제8조제2호 및 별표 3 제4·5호',source:'garbageplan',condition:'100 GT 이상 또는 최대승선인원 15명 이상: 계획서 및 책임자. 길이 12m 이상: 폐기물 처리 안내표시판(국제항해 시 영문 포함).',test:garbagePlanTest,check:'선원이 실행할 수 있는 계획서, 장비 사용법 및 수집·저장·처리·처분 절차와 책임자 지정 확인. 안내표시판 별도 확인.'});checkedRules.add('garbageplan');
const oldV4Status=formStatus;
formStatus=function(row,s){if(!standardShip(s))return row.kind==='report'?'record':'unverified';if(row.id.endsWith('-gplan')||row.id.endsWith('-gperson'))return classify(lookupRule('garbageplan'),s);if(row.id==='f4-bunker'){if(+s.gt<400)return 'review';if(s.type==='barge')return 'unverified';return s.oilFuel==='yes'?'yes':s.oilFuel==='no'?'no':'review';}if(row.id.endsWith('-sewage')&&s.built&&s.built<'2008-03-14'&&sewageTest(s)===null)return 'unverified';if(row.id==='f4-oilgear'&&(s.type==='barge'||s.built&&s.built<'1993-07-06'||+s.gt<400))return 'unverified';return oldV4Status(row,s);};
for(const row of [...form4,...form5])if(row.id.endsWith('-gplan')||row.id.endsWith('-gperson'))row.check=lookupRule('garbageplan').check;
// Additional independently linked log-book checks, not hidden behind the report's existing rows.
const engineDischarge={id:'dischargeLog',cat:'기록부',title:'폐기물 배출 기관일지',en:'Engine Log Book',basis:'법 제22조의2제2항 · 제132조제4항제1호의2',source:'law',condition:'배출률 승인 대상 폐기물 배출 등 실제 적용조건 확인 필요',test:()=>null,check:'배출장소, 양 및 관련 기록을 확인. 제공 별표 4 제3호의 과태료 조문 번호는 현행법과 다름.',pen:[fine('폐기물 배출 기관일지 미기재','제4항제1호의2',30)]};rules.push(engineDischarge);
// Restrict related penalties on subrows to their own obligation; do not conflate plan, appointment and training.
function rowRules(row){let rr=row.ids.map(lookupRule).filter(Boolean);if(row.id==='f4-manager'||row.id==='f4-appointment'||row.id==='f4-deputy'||row.id==='f4-training'){const a={'f4-manager':'제4항제5호','f4-appointment':'제4항제6호','f4-deputy':'제4항제6호의2'}[row.id];rr=rr.map(r=>({...r,pen:r.pen.filter(p=>p.article==='법 제132조'+a)}));}if(row.id==='f4-pa')rr=rr.map(r=>({...r,pen:r.pen.filter(p=>p.article==='법 제132조제4항제2호')}));if(row.id==='f4-nlsgear')rr=rr.map(r=>({...r,pen:r.pen.filter(p=>p.kind==='형사벌')}));if(row.id==='f4-iee')rr=rr.map(r=>({...r,pen:r.pen.filter(p=>p.article==='법 제129조제2항제8호의2')}));if(row.id==='f4-seemp')rr=rr.map(r=>({...r,pen:r.pen.filter(p=>p.article==='법 제132조제4항제6호의8')}));if(row.id==='f4-drill')rr=rr.map(r=>({...r,pen:[],check:'계획서에 따른 조치·훈련 의무 위반 여부 개별 확인. 훈련 미실시 자체의 독립 벌칙은 확정하지 않음.'}));return rr;}
// Separate missing input from an unverified legal regime.
const hasBasic=s=>s.flag&&s.flag!=='unknown'&&s.type&&s.type!=='unknown'&&s.gt!==''&&s.gt!=null&&Number.isFinite(+s.gt)&&+s.gt>0;
const classifiedV4=classify;classify=function(r,s){return !hasBasic(s)&&checkedRules.has(r.id)?'review':classifiedV4(r,s);};
const statusV4=formStatus;formStatus=function(row,s){if(row.kind==='report')return 'record';if(!hasBasic(s))return 'review';if(standardShip(s)&&row.kind==='cargo4'){return ['oil','chemical'].includes(s.type)||s.nls==='yes'?'yes':s.nls==='no'?'no':'review';}return statusV4(row,s);};
