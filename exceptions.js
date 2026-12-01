/* v5: source-linked exceptions, not a determination of a violation. */
const v5Sources={scope:'https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1032747167',rule:'https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&chrClsCd=010202&efYd=20260701&lsiSeq=287033&urlMode=lsInfoP',sewage:'https://www.law.go.kr/LSW/lsSideInfoP.do?docCls=jo&joBrNo=00&joNo=0014&lsiSeq=287033&urlMode=lsScJoRltInfoR',safety:'https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032442435',safetyEx:'https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029902091',sample:'https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=157506087&gubun=',bunker:'https://www.law.go.kr/lsLawLinkInfo.do?chrClsCd=010202&lsJoLnkSeq=1000395703',bunkerRule:'https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=65980',grb:'https://law.go.kr/LSW/lsLinkCommonInfo.do?lspttninfSeq=65860',sopep:'https://law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1030391711',port:'https://www.law.go.kr/법령/선박의입항및출항등에관한법률',fish:'https://www.law.go.kr/법령/어선법',ship:'https://www.law.go.kr/법령/선박법',air:'https://www.law.go.kr/법령/항만지역등대기질개선에관한특별법'};
const positive=x=>x!=null&&x!==''&&Number.isFinite(Number(x))&&Number(x)>0;
const effectiveShip=s=>s._effective?s:{...s,_effective:true,gt:s.voyage==='international'?(positive(s.igt)?s.igt:''):s.voyage==='domestic'?s.gt:''};
const effectiveGT=s=>effectiveShip(s).gt;
const res=(status,reason,links=[],extra='')=>({status,reason,links,extra});
const tri=t=>t===true?'yes':t===false?'no':'review';
const isIntlForeign=s=>s.flag==='foreign'&&s.voyage==='international';
const oldClass5=classify,oldForm5=formStatus,oldRecommend5=formFor,oldCapacity5=capacity,oldMissing5=missingInfo;
const docLink=(title,key)=>[title,v5Sources[key]];
const sewageLinks=[docLink('규칙 제14조','sewage'),docLink('규칙 제정 부칙 제5조','rule'),docLink('선박안전법 제8조','safety'),docLink('어선법','fish')];
function sewageDecision(s){const t=or(and(ge(s.gt,400),not(and(barge(s),not(ge(s.people,16))))),ge(s.people,16));
 if(s.toilet==='no')return res('no','규칙 제14조제1항 단서: 대변용 위생설비 미설치. 설비 설치 자체의 적법성은 선박안전법·어선법 별도 확인.',sewageLinks);
 if(t===false)return res('no','규칙 제14조제1항의 톤수·최대승선인원 기준 미충족(부선 예외 포함).',sewageLinks);
 if(t===null||s.toilet!=='yes'||!s.built)return res('review','최대승선인원, 대변용 위생설비, 용골거치일/동등 건조단계 확인 필요.',sewageLinks);
 if(s.built<='1993-05-02'&&n(s.people)===null)return res('review','1993.5.2. 이전 건조 선박: 증서상 최대승선인원 확인 필요.',sewageLinks);
 if(s.built<='1993-05-02'&&+s.people<50){if(s.voyage!=='domestic')return res('unverified','제정 부칙 제5조제1항 국내 특례에 해당할 수 있으나 국제협약의 별도 의무 확인 필요.',sewageLinks);return res('no','제정 부칙 제5조제1항: 1993.5.2. 이전 건조 및 증서상 50명 미만. 설치하지 않을 수 있음. 설치된 설비의 유지·작동은 별도 확인.',sewageLinks);}
 if(s.built<'2008-03-14'||s.contract&&s.contract<'2008-03-14'){if(s.built<='1993-05-02'&&s.sewageApproval==='yes')return res('yes','제정 부칙 제5조제2항: 관할청 인정에 따른 이동식저장탱크 대체 가능. 다른 특례와 국제협약도 확인.',sewageLinks);return res('unverified','2008년 제정 부칙 제5조제3항 등 구선박·건조계약 특례 전체 검증 미완료. 면제 여부 확정하지 않음.',sewageLinks);}
 const extra=positive(s.length)&&+s.length<24?(s.shoreSewage==='yes'?'길이 24m 미만 및 외부배출관 없이 수용시설 배출 가능: 제14조제2항제2호 외부배출관만 생략 가능. 분뇨설비 자체는 대상.':'길이 24m 미만: 외부배출관 없이 수용시설에 배출할 수 있는지 확인.'):'';
 return res('yes','규칙 제14조제1항 기준 충족, 입력 조건상 확인된 제외 사유 없음.',sewageLinks,extra);}
function bunkerDecision(s){const links=[docLink('법 제45조','bunker'),docLink('규칙 제35조','bunkerRule'),docLink('별표 23 제6호','sample'),docLink('선박안전법 시행령 제2조','safetyEx')];
 if(s.oilFuel==='no')return res('no','기름연료를 사용하지 않는 것으로 입력됨. 실제 공급 내역과 다른 연료 관련 의무는 별도 확인.',links);
 if(+s.gt<400)return res('no','규칙 제35조제2항의 400톤 미만 소형선박 공급서·견본 제공 예외. 이미 제공받은 서류·견본의 보관 및 국제협약 의무는 별도 확인.',links);
 if(s.type==='barge'&&n(s.totalEngineKw)===null)return res('review','부선 내연기관 합계출력 확인 필요(130kW 미만 공급 예외).',links);
 if(s.type==='barge'&&+s.totalEngineKw<130)return res('no','규칙 제35조제2항: 내연기관 합계출력 130kW 미만 부선 공급 예외. 이미 받은 자료 및 협약 별도 확인.',links);
 if(s.oilFuel!=='yes')return res('review','연료유 사용·공급 사실 확인 필요.',links);
 let period=s.voyage==='domestic'?(s.regularRoute==='yes'?'3개월':s.regularRoute==='no'?'6개월':'정기항로 여부 입력: 3개월 또는 6개월'):'1년';
 let office=s.voyage==='domestic'||s.voyage==='international'&&s.actualCoastal==='yes';let extra='공급서 사본 3년. 견본: 공급일부터 소모까지, 1년 미만에 소모되는 경우 '+period+' 보관. ';
 extra+=office?(s.sampleDifficult==='yes'?'선내 보관 곤란 조건 입력됨: 소유자의 주된 사무실 보관 가능. 실제 견본·보관기간 확인.':s.sampleDifficult==='no'?'선내 보관 곤란 사유 없음으로 입력: 선내 보관 확인.':'선내 보관 곤란 여부 확인 후 사무실 보관 특례 검토.'):(s.actualCoastal==='no'?'국제항해 중 실제 연해구역 운항에 해당하지 않는 것으로 입력: 별표 23 제6호다목 사무실 보관 특례 미충족.':'국제항해의 실제 연해구역 운항 여부를 확인해야 사무실 보관 특례 검토 가능.');
 return res('yes','공급서 및 견본 기본 점검 대상. 견본 보관 장소·기간은 별도 특례 적용.',links,extra);}
function v5Decision(row,raw){const s=effectiveShip(raw),id=row.id,rid=row.ids?.[0];if(row.kind==='report'||['f4-fuel','f5-fuel','f4-waste','f5-waste','f4-other','f5-other'].includes(id))return res('record','서식상 기록·현장 확인 항목. 개별 법정 의무와 구별.');
 if(isIntlForeign(s)&&['f4-manager','f4-appointment','f4-training','f4-deputy'].includes(id))return res('no','해양환경관리법 제3조제3항 단서: 국제항해 외국선박에는 제32조가 적용되지 않음. 기국·협약상 의무는 별도.',[docLink('법 제3조','scope')]);
 if(isIntlForeign(s)&&['f4-cert','f5-cert','f4-afs','f4-iee','f4-seemp'].includes(id))return res('unverified','국내 검사·증서 관련 조항은 제3조제3항 단서의 적용 제외 범위를 확인. MARPOL/AFS 협약 증서·계획서 의무는 별도로 남으므로 전체 항목을 제외하지 않음.',[docLink('법 제3조','scope')]);
 if(!hasBasic(s)||!positive(s.gt))return res('review','국적·선종·항해 형태 및 해당 총톤수(국제항해는 국제총톤수) 확인 필요.',[docLink('규칙 제2조제17호','rule')]);
 if(!standardShip(s))return res('unverified','외국선박·특수선박의 국내법 적용해역, 기국·국제협약 또는 예외 검증 미완료.',[docLink('법 제3조','scope')]);
 if(s.voyage==='international'&&['sewage','oilgear','garbage','oilbook','sopep','garbageplan','bunker'].includes(rid)){// Domestic subset cannot exclude the convention duty.
   if(rid==='bunker') {let d=bunkerDecision(s);return d.status==='yes'?d:res('unverified',d.reason+' 국제협약 별도 대조 필요.',d.links,d.extra);}
   return res('unverified','국제총톤수를 사용하되 MARPOL과 국내 특례의 충돌 여부를 검증하지 않아 자동 확정하지 않음.',[docLink('규칙 제2조·관련 조항','rule')]);}
 if(rid==='sewage')return sewageDecision(s);
 if(id==='f4-bunker')return bunkerDecision(s);
 if(id==='f4-oilgear'&&s.built&&s.built<='1993-07-06'&&+s.gt<400&&s.legacySeparator==='yes')return res('yes','제정 부칙 제6조제1항: 종전 제2종유수분리장치 설치 400톤 미만 구선박은 교체 전까지 적합 간주. 기존 설비 유지·작동 점검 대상이며 전체 면제 아님.',[docLink('규칙 부칙 제6조','rule')]);
 if(id==='f4-nlsgear'&&s.built&&s.built<='1986-06-30'&&s.nls==='yes')return res('unverified','제정 부칙 제7조: Y/Z류 스트리핑 잔류량 특례 검토. 주요개조 시점 및 화물 종류에 따라 달라져 자동 확정하지 않음.',[docLink('규칙 부칙 제7조','rule')]);
 if(rid==='garbage'){if(s.wasteLedger==='yes'&&garbage(s)===true)return res('yes','법 제30조제1항제1호: 해양환경관리업자가 제72조제1항 처리대장 작성·비치하는 경우 기록부 대체 가능. 기록부 자체 대신 처리대장을 점검해야 함.',[['법 제30조','https://www.law.go.kr/LSW/lsLawLinkInfo.do?chrClsCd=010202&lsJoLnkSeq=1000360329'],docLink('규칙 제23조','grb')]);return res(tri(garbage(s)),garbage(s)===false?'규칙 제23조제1항: 100톤 기준(400톤 미만 무인 부선 예외)과 15명 기준(운항속력 1시간 이내 예외) 모두 미충족.':garbage(s)===true?'규칙 제23조제1항: 톤수 또는 승선인원·항해시간 기준 충족. 처리대장 대체 여부 별도 확인.':'최대승선인원·실제 항해시간 또는 무인 부선 조건 확인 필요.',[docLink('규칙 제23조','grb')]);}
 if(rid==='sopep'&&s.type==='barge'&&s.voyage==='domestic')return res('no','규칙 제25조제1항제1호: 국내항해에만 사용하는 부선 제외. 유해액체물질 비상계획서는 별도 의무.',[docLink('규칙 제25조','sopep')]);
 let status=oldForm5(row,s);let r=lookupRule(rid);return res(status,status==='no'?'입력 제원이 아래 적용 기준에 해당하지 않음. '+(r?.condition||'서식 비고 확인.'):status==='yes'?'입력 제원이 아래 검토 기준을 충족. '+(r?.condition||'서식 비고 확인.'):status==='review'?oldMissing5(row,s):'적용 제외·경과조치 또는 의무 범위 검증 미완료. 추정하지 않음.',r&&LINKS[r.source]?[[r.basis,LINKS[r.source]]]:[]);}
formStatus=function(row,s){return v5Decision(row,s).status;};
formFor=function(s){return oldRecommend5(effectiveShip(s));};capacity=function(s){return oldCapacity5(effectiveShip(s));};
classify=function(r,raw){let s=effectiveShip(raw);if(isIntlForeign(s)&&r.id==='manager')return 'no';if(!hasBasic(s))return 'review';if(!standardShip(s))return 'unverified';if(r.id==='sewage')return s.voyage==='international'?'unverified':sewageDecision(s).status;if(r.id==='bunker')return bunkerDecision(s).status;if(r.id==='garbage'&&s.voyage==='domestic')return v5Decision({id:'f4-grb',ids:['garbage']},s).status;if(s.voyage==='international'&&['oilgear','garbage','oilbook','sopep','garbageplan'].includes(r.id))return 'unverified';return oldClass5(r,s);};
missingInfo=function(row,s){return v5Decision(row,s).reason;};
update('sewage',{condition:'규칙 제14조: 400 GT 이상(16명 미만 부선 제외) 또는 16명 이상. 대변용 설비 예외, 제정 부칙 제5조의 구선박 특례 및 외부배출관 조건 별도.',check:'증서상 인원·길이·용골거치일, 건조계약, 위생설비·형식승인·관할청 인정서 및 수용시설 배출 가능 여부 확인.'});
update('bunker',{condition:'법 제45조·규칙 제35조: 400톤 미만 및 내연기관 합계출력 130kW 미만 부선 공급 예외. 국내항해·정기항로 및 실제 연해구역 운항에 따른 견본 보관 특례.',check:'BDN 3년, 견본 공급일·소모일·봉인번호·안전 보관장소. 별표 23 제6호다목의 사무실 보관 조건 확인.'});
update('garbage',{condition:'규칙 제23조제1항: 100톤 이상(400톤 미만 무인 부선 제외) 또는 증서상 15명 이상(운항속력 1시간 이내 제외). 법 제30조제1항제1호 처리대장 대체 가능.'});
function decisionHTML(row,s){let d=v5Decision(row,s),g=effectiveGT(s);return `<section class="decision-v5"><h3>판정 근거 · 적용 제외 및 특례</h3><p><b>${esc(d.reason)}</b></p>${d.extra?`<p>${esc(d.extra)}</p>`:''}<p class="muted">판정 총톤수: ${esc(g||'미입력')} GT (${s.voyage==='international'?'국제총톤수':s.voyage==='domestic'?'국내총톤수':'항해 형태 미확인'}) · 증서상 항해구역: ${esc(fieldLabel('navArea',s.navArea)||'미확인')}</p>${d.links.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join(' · ')}<p class="muted">평수·연해·근해·원양 구역만으로 일괄 면제하지 않습니다. 적용 제외와 대체설비 인정, 보관 장소 특례는 서로 다릅니다.</p></section>`;}
