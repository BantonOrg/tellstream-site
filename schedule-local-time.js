const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function parts(date,zone){return Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(date).filter(x=>x.type!=='literal').map(x=>[x.type,Number(x.value)]))}
function utc(p){return Date.UTC(p.year,p.month-1,p.day,p.hour||0,p.minute||0,p.second||0)}
function instant(wall){const n=wall.getTime();const offsets=[-36,36].map(h=>{const t=n+h*3600000;return utc(parts(new Date(t),'Europe/London'))-t});const c=[...new Set(offsets)].map(o=>n-o).sort((a,b)=>a-b);return new Date(c.find(t=>utc(parts(new Date(t),'Europe/London'))===n)??c.find(t=>utc(parts(new Date(t),'Europe/London'))>n)??c[0])}
function minutes(value){const m=String(value??'').trim().match(/^(\d{1,2}):?(\d{2})(?::00)?$/);if(!m)return null;const h=+m[1],n=+m[2];return n<60&&(h<24||h===24&&n===0)?h*60+n:null}
export function convertWeeklySlot(row,zone=Intl.DateTimeFormat().resolvedOptions().timeZone,now=new Date()){
 const day=days.findIndex(d=>d.toLowerCase()===String(row.day_of_week||'').trim().toLowerCase()),start=minutes(row.start_time),end=minutes(row.end_time);
 if(day<0||start===null||start>=1440)return null;
 const p=parts(now,'Europe/London'),date=new Date(Date.UTC(p.year,p.month-1,p.day));date.setUTCDate(date.getUTCDate()-((date.getUTCDay()+6)%7)+day);
 const first=instant(new Date(date.getTime()+start*60000)),last=end===null?null:instant(new Date(date.getTime()+(end<=start?end+1440:end)*60000));
 const df=new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'long'}),tf=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const localDay=df.format(first),localStart=tf.format(first);
 return {day:localDay,start:localStart,end:last?tf.format(last):'',endDay:last?df.format(last):'',sort:days.indexOf(localDay)*1440+Number(localStart.slice(0,2))*60+Number(localStart.slice(-2))};
}
