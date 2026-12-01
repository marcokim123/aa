'use strict';
// Form 5: official numbering verified from law.go.kr flSeq=132708759.
const FORM_SOURCE='https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000230618';
const FORM5_SOURCE='https://www.law.go.kr/flDownload.do?bylClsCd=200203&flSeq=132708759';
const OIL_TABLE='https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=155428285&gubun=';
function formFor(s){const g=Number(s.gt);if(s.gt===''||s.gt==null||!Number.isFinite(g)||g<=0||s.flag!=='kr'||!['oil','cargo','container','passenger','fishing','tug','barge'].includes(s.type))return 'review';return g<(s.type==='oil'?50:100)?'5':'4';}
function capacity(s){const g=Number(s.gt);if(s.gt===''||s.gt==null||!Number.isFinite(g)||g<=0||!s.type||s.type==='unknown'||s.flag!=='kr'||special(s)!==false)return null;return {engine:g<5?0:g<10?20:g<30?60:g<50?100:g<100&&s.type!=='oil'?200:0,cargo:s.type==='oil'&&g<150?400:0};}
const form5=[
{id:'f5-fuel',num:'2.1',title:'연료유 사용량',group:'2. 오염물질 처리',kind:'review',ids:['bunker','fuel'],docs:'기관일지 (Engine Log Book), 연료유 공급서 (BDN), 탱크 용량표 및 연료유 수불 기록',check:'주기관·보조기관별 유종, 탱크 수와 용량, 현 적재량, 연간 슬러지 발생량을 대조. 공급서 보관의무와 황함유량 기준은 별도 적용조건 확인.',fields:[['주기관 유종','M/E 유종'],['주기관 탱크 수·용량 (㎥)','M/E 탱크'],['주기관 적재량 (㎥)','M/E 적재'],['주기관 슬러지 발생량 (㎥/년)','M/E 슬러지'],['보조기관 유종','D/E 유종'],['보조기관 탱크 수·용량 (㎥)','D/E 탱크'],['보조기관 적재량 (㎥)','D/E 적재'],['보조기관 슬러지 발생량 (㎥/년)','D/E 슬러지']]},
{id:'f5-waste',num:'2.2',title:'슬러지, 폐유, 선저폐수 등 처분량',group:'2. 오염물질 처리',kind:'review',ids:['oilbook','discharge'],docs:'기름기록부(해당 시), 기관일지, 오염물질 수거확인증/인계인수서, 탱크 계측 기록',check:'슬러지·폐유·선저폐수별 기간(개월), 발생량, 처리량, 현 보관량을 대조. 초기 재고·이송·육상 인계 등을 함께 확인하고 수치 차이만으로 불법 배출 단정 금지.',fields:['슬러지','폐유','선저폐수'].flatMap(a=>['기간 (개월)','발생량 (㎥)','처리량 (㎥)','현 보관량 (㎥)'].map(b=>[a+' '+b,a+' '+b]))},
{id:'f5-cargo',num:'2.3',title:'화물유 적재량',group:'2. 오염물질 처리',kind:'cargo',ids:['oilbook','loading'],docs:'화물유 적재 기록, 화물창 용량표, 기름기록부(화물 관련 기록 해당 시)',check:'유종, 화물 탱크 개수 및 최대용량, 현 적재량 대조. 별지 제5호 비고상 유조선만 해당.',fields:[['유종','유종'],['탱크 개수 및 최대용량 (㎥)','탱크'],['현 적재량 (㎥)','적재량']]},
{id:'f5-container',num:'3',title:'폐유저장용기 비치여부',group:'3. 폐유저장용기',kind:'capacity',ids:[],docs:'선박검사증서·설비 목록(해당 시), 폐유저장용기 실물, 용량 표시 및 소형 기름여과장치 확인자료',check:'기관구역용 및 화물구역용을 분리하여 확인. 누유 방지 재질, 선명·선박번호·폐유 표시, 합산용량 및 대체 소형 기름여과장치 확인.',fields:[['기관구역용 확인 용량 (ℓ)','기관 용량'],['화물구역용 확인 용량 (ℓ)','화물 용량']]},
{id:'f5-orb',num:'4.1',title:'기름기록부',group:'4. 오염물질 기록부',kind:'rule',ids:['oilbook'],docs:'Oil Record Book (ORB), 오염물질 수거확인증, 기관일지',check:'비치, 기름의 처리·배출·이송 기록, 기재 내용과 증빙 대조, 최종 기재일부터 3년 보존.'},
{id:'f5-crb',num:'4.2',title:'유해액체물질 기록부',group:'4. 오염물질 기록부',kind:'rule',ids:['nlsbook'],docs:'Cargo Record Book (CRB), 화물서류 및 인계 증빙',check:'유해액체물질 산적 운반 여부 및 화물 처리·세정·배출 기록과 보존 여부 확인.'},
{id:'f5-other',num:'5',title:'기타 해양오염관련 사항',group:'5. 기타',kind:'review',ids:[],docs:'기존 법령별 검사 목록 참조',check:'간이서식에 명시되지 않은 법정 의무도 선박 제원에 따라 별도 확인. 지도점검 목적에 따라 내용을 추가할 수 있음.'},
{id:'f5-violation',num:'6.1',title:'위반사항',group:'6. 지도점검 결과',kind:'report',ids:[],docs:'확인된 객관적 사실 및 증빙',check:'확인 사실과 해당 조문을 기록. 자동 위반 확정 또는 처분 산정 없음.'},
{id:'f5-guide',num:'6.2',title:'지도사항',group:'6. 지도점검 결과',kind:'report',ids:[],docs:'지도 내용 및 개선 확인 자료',check:'지도사항과 후속 조치를 기록.'}];
const baseGroups=['방제','관리인','기름','유해액체물질','폐기물','기록부','대기','증서','에너지효율','하역','배출'];
function rowsFor(form){return form==='5'?form5:baseGroups.flatMap(cat=>rules.filter(r=>r.cat===cat).map(r=>({id:'ref-'+r.id,num:'',title:r.title,group:cat,kind:'rule',ids:[r.id],docs:r.en,check:r.check,ref:true})));}
function formStatus(row,s){if(row.kind==='report')return 'record';if(row.kind==='review')return 'review';if(s.flag!=='kr'||special(s)!==false)return 'review';if(row.kind==='cargo')return s.type==='unknown'||!s.type?'review':s.type==='oil'?'yes':'no';if(row.kind==='capacity'){const c=capacity(s);return c===null?'review':c.engine||c.cargo?'yes':'no';}const r=rules.find(r=>r.id===row.ids[0]);return r?classify(r,s):'review';}
if(typeof module!=='undefined')module.exports={formFor,capacity,form5,formStatus};
// v3: exact uploaded form numbering, including the duplicated 10.3 in form 4.
function entry(id,num,title,ids,docs,check,kind='rule',fields=[]){return {id,num,title,ids,docs,check,kind,fields};}
const grbRow=(prefix,num)=>entry(prefix+'-grb',num,'폐기물기록부',['garbage'],'Garbage Record Book (GRB), 수거확인증','폐기물 종류·양·처리 일시·위치·서명, 육상 인계 증빙, 보존기간을 대조.');
const gplanRow=(prefix,num)=>entry(prefix+'-gplan',num,'폐기물관리계획서 비치',['garbageplan'],'Garbage Management Plan','선박명, 폐기물 수집·분리·저장·처리 절차 및 선원 사용 언어 확인. 국내 적용기준 및 예외 미검증.','review');
const gpersonRow=(prefix,num)=>entry(prefix+'-gperson',num,'책임자 임명 여부',['garbageplan'],'Garbage Management Plan, 책임자 지정 기록','계획서상 책임자 지정 및 실제 업무 수행 여부 확인. 독립 벌칙은 원문 검토 필요.','review');
const sewageRow=(prefix,num)=>entry(prefix+'-sewage',num,'분뇨오염방지설비',['sewage'],'Sewage Treatment Plant / Sewage Holding Tank, 형식승인 자료, 검사증서','설비 종류·형식·용량(men/day), 배관·저장 및 작동 상태 확인. 적용 기준은 추가 확인.','review',[['설비 종류','종류'],['형식','형식'],['용량 (men/day)','용량']]);
const certRow=(prefix,num)=>entry(prefix+'-cert',num,'해양오염방지증서는 갖추었는가?',['cert'],'OPP / IOPP Certificate, 해당 증서 및 추록','선박 제원 일치, 증서 유효기간·검사 배서·추록·제한사항 확인. 증서 종류별 적용 조건 추가 확인.','review',[['증서 종류','종류'],['유효기간','기간']]);
const existing5=Object.fromEntries(form5.map(r=>[r.id,r]));
Object.assign(existing5['f5-other'],{num:'8',group:'8. 기타'});Object.assign(existing5['f5-violation'],{num:'9.1',group:'9. 지도점검 결과'});Object.assign(existing5['f5-guide'],{num:'9.2',group:'9. 지도점검 결과'});
form5.splice(0,form5.length,...['f5-fuel','f5-waste','f5-cargo','f5-container','f5-orb','f5-crb'].map(k=>existing5[k]),grbRow('f5','4.3'),gplanRow('f5','5.1'),gpersonRow('f5','5.2'),sewageRow('f5','6.1'),certRow('f5','7'),existing5['f5-other'],existing5['f5-violation'],existing5['f5-guide']);
const form4=[
{...existing5['f5-fuel'],id:'f4-fuel'},
{...existing5['f5-waste'],id:'f4-waste',title:'슬러지, 폐유, 선저폐수 처분량',fields:[...existing5['f5-waste'].fields.filter(x=>!x[0].includes('기간')),['처리업체명','처리업체명']]},
entry('f4-cargo','2.3','화물유 및 유해액체물질 적재량',['oilbook','nlsbook','loading'],'Cargo manifest, tank capacity plan, Oil Record Book / Cargo Record Book','유종·물질명·화물 탱크 수·최대용량·현 적재량 대조. 원본 비고: 유조선 및 유해액체물질 운반선만 해당.','cargo4',[['유종 / 물질명','유종'],['탱크 개수 및 최대용량','탱크'],['현 적재량','적재량']]),
entry('f4-oilgear','3.1','기름여과장치',['oilgear'],'Oil Filtering Equipment / Oily Water Separator (OWS), IOPP 추록, 형식승인서','형식·용량(㎥/h), 15ppm 장치와 경보·자동정지 해당 여부, 배관·유지관리 및 작동 확인.','review',[['형식','형식'],['용량 (㎥/h)','용량']]),
entry('f4-incinerator','3.2','소각설비',['incinerator'],'Shipboard Incinerator, 형식승인서, 사용설명서, 소각 기록','일반형/IMO형, 용량, 소각물질, 금지물질 및 작동상태 확인.','review',[['형식','형식'],['용량','용량']]),sewageRow('f4','3.3'),
entry('f4-nlsgear','3.4','유해액체물질오염방지설비',['nlsgear'],'NLS Certificate, P&A Manual, 설비 도면','스트리핑·예비세정·배출관·수면하배출·통풍세정 장치 등 화물별 기준 및 작동 확인.'),
entry('f4-air','3.5','대기오염방지설비',['air','ods','fuel'],'IAPP / EIAPP Certificate, NOx Technical File, ODS Record Book, EGCS 자료','오존층파괴물질 설비, NOx 기관·정화장치, SOx 정화장치, 유증기 수집제어장치의 해당 여부 및 증빙 대조.','review'),
entry('f4-afs-system','3.6','방오도료ㆍ방오시스템 적용여부',['afs'],'AFS Certificate / Declaration, 도료 명세 및 작업 기록','금지 방오물질 사용 여부 및 방오시스템 적용·변경 이력 확인.','review'),
entry('f4-working','3.7','해양오염방지설비 정상 작동',['oilgear','sewage','nlsgear','air'],'설비별 검사증서·정비기록·운전기록','해당 설비에 한해 안전한 방법으로 작동상태, 경보, 정비·결함 기록 확인.','review'),certRow('f4','4'),
entry('f4-afs','5','방오시스템검사증서',['afs'],'International Anti-fouling System Certificate / Declaration','증서 또는 선언서의 대상·유효성·선박정보와 방오도료 작업기록 대조.','review'),
entry('f4-iee','6','에너지효율검사증서',['energy'],'International Energy Efficiency Certificate (IEEC), 기술파일','증서 및 기술파일, 대상 선종·톤수·항해구역 확인.','review'),
entry('f4-seemp','7','에너지효율관리계획서',['energy'],'Ship Energy Efficiency Management Plan (SEEMP), 적합확인서','계획서 최신본과 적용되는 Part별 적합확인·보고 서류 확인.','review'),
entry('f4-pa','8','유해액체물질배출지침서',['nlsgear'],'Procedures and Arrangements Manual (P&A Manual)','검인 여부, 화물별 잔류물·세정·배출 절차 확인.'),
{...existing5['f5-orb'],id:'f4-orb',num:'9.1'},grbRow('f4','9.2'),{...existing5['f5-crb'],id:'f4-crb',num:'9.3'},
entry('f4-manager','10.1','해양오염방지관리인 임명여부',['manager'],'임명장, 선원명부, 자격증빙','임명·보유 여부 및 자격 대조.'),
entry('f4-appointment','10.2','임명장 비치여부',['manager'],'Certificate of Appointment, 임명증빙서류','선박에 임명증빙서류 비치 여부와 임명자 정보 확인.'),
entry('f4-training','10.3','교육이수여부',['manager'],'교육이수증, 교육대상·이수일 기록','교육 대상 및 법정 교육 이수 여부 확인. 교육 관련 별도 벌칙은 검증 필요.','review'),
entry('f4-deputy','10.3','대리자 임명여부',['manager'],'대리자 지정 기록 및 선원명부','대리자 지정이 필요한 상황과 지정 여부 확인. 원본에 10.3이 중복 기재되어 있음.','review'),
entry('f4-response','11.1','방제선등 배치 또는 대행자 지정여부',['response'],'방제선 배치 증빙, 위탁·공동배치 계약서','제67조 대상 톤수 및 제54조 배치해역을 먼저 확인. 공동배치 목록·제원 또는 위탁자/수탁자 성명·상호, 수탁기간, 통신방법을 증거서류에서 확인.','response'),
entry('f4-material','11.2','방제자재ㆍ약제 적정량 비치여부',['material'],'방제자재·약제 비치 목록, 실물, 재고 및 유효기간 자료','의무 대상, 종류·수량·보관 위치, 사용 가능 상태 확인.','review'),
entry('f4-sopep','11.3','SOPEP 비치여부',['sopep'],'Shipboard Oil Pollution Emergency Plan (SOPEP)','검인 및 변경검인, 비상연락망, 선박에 비치 여부 확인.'),
entry('f4-drill','11.4','SOPEP 교육훈련 실시여부',['sopep'],'SOPEP, 훈련일지 및 교육 기록','계획에 따른 훈련 내용·일시·참여자 확인. 훈련 미실시가 곧 독립 과태료인 것으로 보지 않음.','review'),
entry('f4-bunker','12','연료유공급서 및 연료유 샘플 비치 보관 여부',['bunker','fuel'],'Bunker Delivery Note (BDN), MARPOL fuel sample, 기관일지','공급서·견본의 선박 및 공급일·봉인번호 대조, 보관기간과 국내항해 특례 확인.','review'),
gplanRow('f4','13.1'),gpersonRow('f4','13.2'),
entry('f4-insurance','14.1 / 14.2','오염보험가입사항 (보험회사명·보험금액)',['insurance'],'Certificate of Insurance / P&I 증빙, 보험계약서','보험회사·보장금액·기간·선박정보 확인. 유류오염손해배상 보장법 대상·예외 검토.','review',[['보험회사명','보험회사명'],['보험금액','보험금액']]),
{...existing5['f5-other'],id:'f4-other',num:'15'},{...existing5['f5-violation'],id:'f4-violation',num:'16.1'},{...existing5['f5-guide'],id:'f4-guide',num:'16.2'}];
// Only source-confirmed general provisions; do not invent penalties or automatic thresholds.
LINKS.response='https://www.law.go.kr/법령/해양환경관리법/제67조';LINKS.material='https://www.law.go.kr/법령/해양환경관리법/제66조';LINKS.insurance='https://www.law.go.kr/법령/유류오염손해배상보장법/제47조';
const additionalRules=[{id:'response',title:'방제선등 배치·위탁',en:'Oil spill response vessel / arrangement',basis:'해양환경관리법 제67조 · 시행령 제51조 및 별표 8 · 선박오염방지규칙 제54조',source:'response',condition:'유조선 500 GT 이상 또는 유조선 외 선박 10,000 GT 이상. 규칙 제54조의 교통안전 특정해역 및 지정된 13개 무역항에 적용. 3시간 이내 도달 가능한 곳에 배치 가능. 외국적·특수선은 적용범위 추가 확인.',check:'직접 배치, 공동배치 또는 공단 위탁 확인. 공동배치 증빙: 목록·제원. 위탁 증빙: 양 당사자 성명/상호, 수탁기간, 통신방법. 시행령 별표 8의 기름회수능력 및 배치방법 확인.',pen:[crime('배치 의무 위반(미배치·미설치)','제128조제8호',2,2000),crime('입출항금지명령 또는 시설사용정지명령 위반','제128조제9호',2,2000)]},{id:'material',title:'방제자재·약제 비치',en:'Oil spill response materials and chemicals',basis:'해양환경관리법 제66조 · 시행규칙',source:'material',condition:'선박별 종류·수량·비치방법 및 간주 규정 확인 필요',check:'비치 목록과 실물, 보관상태 확인.',pen:[]},{id:'insurance',title:'유류오염 손해배상 보장계약',en:'Oil pollution liability insurance certificate',basis:'유류오염손해배상 보장법 제14조·제47조 등',source:'insurance',condition:'유조선과 일반선박의 별도 기준, 국적·항해 및 예외 검토',check:'계약·증명서의 유효성 및 보장범위 확인.',pen:[]}];
function lookupRule(id){return rules.find(r=>r.id===id)||additionalRules.find(r=>r.id===id);}
rowsFor=function(form){return form==='5'?form5:form4;};
const oldFormStatus=formStatus;formStatus=function(row,s){if(row.kind==='cargo4'){if(!s.type||s.type==='unknown')return 'review';return ['oil','chemical'].includes(s.type)?'yes':s.nls==='yes'?'review':'no';}if(row.id==='f4-fuel'||row.id==='f5-fuel'||row.id==='f4-waste'||row.id==='f5-waste'){return 'review';}return oldFormStatus(row,s);};

// v3.1: Article 67 threshold and Article 54 geographic applicability.
function responseStatus(s){
 const g=Number(s.gt);
 if(s.gt===''||s.gt==null||!Number.isFinite(g)||g<=0||!['oil','cargo','container','passenger','fishing','tug','barge','chemical'].includes(s.type))return 'review';
 if(g<(s.type==='oil'?500:10000))return 'no';
 if(s.flag!=='kr'||s.responseArea!=='yes'&&s.responseArea!=='no')return 'review';
 return s.responseArea==='yes'?'yes':'no';
}
const previousResponseStatus=formStatus;
formStatus=function(row,s){return row.id==='f4-response'?responseStatus(s):previousResponseStatus(row,s);};
