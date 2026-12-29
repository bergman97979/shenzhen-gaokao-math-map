"""从源码内容构建浏览器数据，同时验证层级、题号、卷别与解法。只需 Python 3。"""
from pathlib import Path
import json, re
from collections import Counter
root=Path(__file__).resolve().parents[1]
data=root/'data'
def lines(f):
    return [l.strip() for l in (data/f).read_text(encoding='utf-8').splitlines() if l.strip()]
groups={
'集合与代数':'集合与常用逻辑 复数 不等式与二次函数',
'函数与导数':'函数的概念与性质 指数、对数与幂函数 函数零点与方程 导数及其应用 导数综合与新定义',
'三角函数':'任意角与弧度制 三角恒等变换 三角函数的图像与性质 三角方程与综合 解三角形',
'数列与递推':'等差与等比数列 数列递推与求和',
'向量与立体几何':'平面向量 立体几何与空间向量',
'解析几何':'直线 圆 椭圆 双曲线 抛物线 解析几何综合',
'计数与概率':'排列组合 二项式定理 概率 随机变量及其分布',
'统计与推断':'抽样与统计 相关性与独立性',
'历史专题':'历史考点'}
topicindex={t:i for i,ts in enumerate(groups.values()) for t in ts.split()}
cards=[];ids=set();keys={};topics={};papers=[]
for l in lines('knowledge.txt')+lines('hist-keys.txt'):
    name,note,members=l.split('|')
    for cid in members.split():
        assert cid not in keys and name and note,cid
        keys[cid]=(name,note)
for f in sorted(data.glob('cards-*.txt')):
    for l in lines(f.name):
        cid,topic,name,cue,q,a,check,*methods=l.split('|')
        assert re.fullmatch('[a-zA-Z][a-zA-Z0-9_-]*',cid) and cid not in ids,cid
        ids.add(cid)
        assert len(methods)>=2 and all([topic,name,cue,q,a,check]),cid
        variants=[]
        for i,m in enumerate(methods):
            title,steps,pitfall,risks=m.split('~')
            steps=steps.split('^');risks=risks.split('、')
            assert all([title,*steps,pitfall,*risks]) and len(steps)>1,(cid,title)
            assert title not in [v['title'] for v in variants],cid
            variants.append(dict(title=title,steps=steps,pitfall=pitfall,risks=risks,key=cid+'-'+str(i)))
        variants.sort(key=lambda v:len(v['risks']))
        key,note=keys[cid]
        assert topics.setdefault(key,topic)==topic,(cid,key)
        cards.append(dict(legacy=f.name=="cards-history.txt",id=cid,g=topicindex[topic],topic=topic,name=name,key=key,note=note,cue=cue,q=q,a=a,check=check,methods=variants))
assert ids==set(keys),ids.symmetric_difference(keys)
cards.sort(key=lambda c:(list(topicindex).index(c['topic']),list(keys).index(c['id'])))
meta=json.loads((data/'papers.json').read_text('utf8'))
for line in lines('index.txt'):
    if line.startswith('@'):
        pid=line[1:]
        p=dict(id=pid,items=[],**meta[pid])
        papers.append(p);continue
    fields=line.split(' ')
    num=fields.pop(0);matches=[]
    while fields and fields[0] in ids:matches.append(fields.pop(0))
    assert fields and matches and not re.match(r'^[a-zA-Z][a-zA-Z0-9_-]*$',fields[0]),(pid,line)
    assert len(matches)==len(set(matches)),line
    assert re.match(r'^\d+',num),line
    p['items'].append([num,' '.join(fields),*matches])
assert len(papers)==len(meta)==len(set(p['id'] for p in papers))==len(set(p['url'] for p in papers))
for p in papers:
    assert p['url'].startswith('https://') and p['items'] and not (p['complete'] and p['extra']),p['id']
    n={int(re.match(r'\d+',item[0])[0]) for item in p['items']}
    if p['complete']:assert n==set(range(1,1+(22 if p['year']<2024 else 19))),(p['id'],n)
    assert len({i[0] for i in p['items']})==len(p['items']),p['id']
    if not p['extra']:
        assert p.get('big'),p['id']
        expect=[str(i) for i in sorted(n) if i>=(17 if p['year']<2024 else 15)]
        assert [row[0] for row in p['big']]==expect and all(all(r) and len(r)==5 for r in p['big']),p['id']
    print(p['id'],len(n),len(p['items']))

for p in papers:
    if p['kind']=='高考真题':p['track']='统一卷'
archive=json.loads((data/'archive.json').read_text('utf8'))
expected={f'h{y}{s}' for y in range(2000,2021) for s in ('u' if y<2007 else 'sw')}
assert {p['id'] for p in archive}==expected and len(archive)==35
for p in archive:
    k=p['id']; y=p['year']; name=p['name']; tr=p['track']
    assert k==f'h{y}'+{'理科':'s','文科':'w','统一卷':'u'}[tr]
    assert p['url'].startswith('https://') and p['coverage'] and len(p['breaks'])==3
    nums={int(re.match(r'\d+',it[0])[0]) for it in p['items']}
    assert nums==set(range(1,p['last']+1)) and len({it[0] for it in p['items']})==len(p['items']),k
    for num,desc,*refs in p['items']:
        assert desc and refs and len(refs)==len(set(refs)) and set(refs)<=ids,(k,num,set(refs)-ids)
    assert [int(r[0]) for r in p['big']]==list(range(p['breaks'][2]+1,p['last']+1)),k
    assert all(len(r)==5 and all(r) for r in p['big'])
    district='广东自主命题' if 2004<=y<=2015 else '全国Ⅰ卷' if y>=2016 else '早期广东适用卷'
    p.update(archive=True,kind='高考真题',complete=True,extra=False,featured=False,district=district,short=f'{y} · {name} {tr}',title=f'{y} 年普通高考数学 · {name}（{tr}）')
    papers.append(p)
assert len({p['url'] for p in papers})==len(papers)
genuine=[p for p in papers if p['kind']=='高考真题']
assert len(genuine)==41 and {p['year'] for p in genuine}==set(range(2000,2027))
for p in papers:
    if not p.get('archive'):
        assert not any(c.startswith('h') for row in p['items'] for c in row[2:])
print('历年真题',len(genuine),'题号',sum(len(set(re.match(r'\d+',r[0])[0] for r in p['items'])) for p in genuine),'分项',sum(len(p['items']) for p in genuine),'大题',sum(len(p['big']) for p in genuine))

papers.sort(key=lambda p:(not p['complete'],p['extra'],-p['year'],p['kind']!='高考真题',p['id']))
used={cid for p in papers for r in p['items'] for cid in r[2:]}
print('题型',len(ids),'有样本',len(used),'解法',sum(len(c['methods']) for c in cards),'知识点',len(topics),'卷',len(papers),'整卷',sum(p['complete'] for p in papers),'分项',sum(len(p['items']) for p in papers),'关联',sum(len(r)-2 for p in papers for r in p['items']))
print(Counter(c['g'] for c in cards))
practice=json.loads((data/'practice.json').read_text('utf8'))
assert len(set(q['title'] for q in practice))==len(practice)
for q in practice:
    assert all(q.get(k) for k in ('topic','title','stem','alt','risk')) and len(q['parts'])>=3
    for question,answer,cid in q['parts']:
        assert question and answer and cid in ids,(q['title'],cid)
print('综合题',len(practice),'小问',sum(len(q['parts']) for q in practice))
quick=json.loads((data/'quick.json').read_text('utf8'))
assert len(quick)==14
for j,(k,q,options,ans,why) in enumerate(quick):
    assert k in ids and q and why and ans
    if j<11:
        assert len(set(options))==4 and set(ans)<=set('ABCD') and ''.join(sorted(set(ans)))==ans
        assert (len(ans)==1)==(j<8)
    else:
        assert options==[] and ans.isdigit()
M=json.loads((data/'models.json').read_text('utf8'))
large={}
for p in papers:
    for r in p['items']:
        cutoff=(p.get('breaks') or [0,0,16 if p['year']<2024 else 14])[2]
        if p.get('formats',{}).get(r[0],'解答' if int(re.match(r'\d+',r[0])[0])>cutoff else '')=='解答':
            large[p['id']+':'+r[0]]=r
assert len(large)==681 and set(large)==set(M['byRow']),set(large)^set(M['byRow'])
for code,fields in M['defs'].items():
    assert re.fullmatch('[FGTNP][0-9]{2}',code) and len(fields)==5 and all(f.strip() for f in fields),code
for key,(codes,prompt) in M['byRow'].items():
    assert prompt.strip() and codes and len(codes)==len(set(codes)) and all(c in M['defs'] for c in codes),key
assert set(M['byCard'])=={cid for r in large.values() for cid in r[2:]}
for key,codes in M['byCard'].items():
    assert codes and len(codes)==len(set(codes)) and all(c in M['defs'] for c in codes),key
priorities=[]
for hist,expected in [(True,(486,235,79)),(False,(247,195,76))]:
    selected=[p for p in papers if (p['kind']=='高考真题' if hist else p['year']>=2023)]
    keys={p['id']+':'+r[0] for p in selected for r in p['items']}&large.keys()
    cats={cid for k in keys for cid in large[k][2:]}
    steps={v for k in keys for v in M['byRow'][k][0]}
    # Only display model links evidenced by a row in this collection.
    actual={cid:set() for cid in cats}
    for k in keys:
        codes=M['byRow'][k][0]
        actual[large[k][2]].add(codes[0])
        for cid in large[k][2:]:
            actual[cid].update(set(codes)&set(M['byCard'][cid]))
    assert all(actual.values()), [cid for cid,ks in actual.items() if not ks]
    assert steps==set.union(*actual.values()),steps-set.union(*actual.values())
    assert (len(keys),len(cats),len(steps))==expected
    print('解题模型', '真题' if hist else '备考',len(keys),'条',len(cats),'种考法',len(steps),'个模型')

    regular=[p for p in selected if p['complete']]
    units={p['id']:p['year'] if hist else p['id'] for p in regular}
    use={code:set() for code in steps}
    for k in keys:
        pid=k.split(':')[0]
        if pid in units:
            for code in M['byRow'][k][0]:use[code].add(units[pid])
    priorities.append({m for m,v in use.items() if len(v)*5>=len(set(units.values()))})
M['common']=sorted(set.intersection(*priorities))
assert [len(s) for s in priorities]+[len(M['common'])]==[40,34,27]

# One question contributes at most once. Retain the sequence of its indexed parts.
training=json.loads((data/'training.json').read_text('utf8'))
byq={}
for p in papers:
    if not p['complete']:continue
    for item in p['items']:
        no=item[0]
        k=p['id']+':'+no
        if k not in large:continue
        key=p['id']+':'+re.match(r'\d+',no)[0]
        byq.setdefault(key,[]).append(M['byRow'][k][0])
def qset(hist):
    names={p['id'] for p in papers if p['complete'] and (p['kind']=='高考真题' if hist else p['year']>=2023)}
    return {k:rr for k,rr in byq.items() if k.split(':')[0] in names}
assert set(training['switches'])==set(qset(False))
for k,triggers in training['switches'].items():
    assert len(triggers)==len(byq[k]) and all(t.strip() for t in triggers),k
assert len(training['drills'])==22 and len({d['stem'] for d in training['drills']})==22
for d in training['drills']:
    assert d['source'] in training['switches'] and len(d['parts'])>=2
    for q,route,trigger,start,answer in d['parts']:
        assert all(s.strip() for s in [q,route,trigger,start,answer]) and set(route.split())<=M['defs'].keys()
for k,(parents,*parts) in training['derive'].items():
    assert k in M['defs'] and parents and set(parents)<=M['defs'].keys() and len(parts)==5 and all(parts)
for i,mode in enumerate(['real','prep']):
    plan=training[mode]
    sample=qset(i==0)
    start,extra=set(plan['base']),set(plan['extra'])
    assert len(start)==len(plan['base'])==30 and not start&extra and len(extra)==len(plan['extra'])
    assert all(set(training['derive'][k][0])<=start for k in extra)
    targets=start|extra
    assert priorities[i]<=targets<=set.union(*[set(sum(rs,[])) for rs in sample.values()])
    def measure(mset,subset):
        return [sum(steps[0][0] in mset for steps in subset.values()),
                sum(set(steps[0])<=mset for steps in subset.values()),
                sum(set(sum(steps,[]))<=mset for steps in subset.values()),len(subset)]
    scores=[measure(ks,sample) for ks in (priorities[i],start,targets)]
    print('整题核算',mode, scores)
    if i==1:
        assert scores==[[39,35,28,46],[30,26,12,46],[41,38,37,46]]
        assert measure(targets,{k:r for k,r in sample.items() if k.startswith('n')})==[19,16,16,21]
        holes={k for k,r in sample.items() if not set(sum(r,[]))<=priorities[i]}
        assert len(holes)==18 and holes<={d['source'] for d in training['drills']}
        assert len([k for k in holes if len(set(sum(sample[k],[]))-priorities[i])==1])==12
print('逐问切换',sum(map(len,training['switches'].values())),'推导',len(training['derive']),'实战',len(training['drills']),'小问',sum(len(q['parts']) for q in training['drills']))


s=json.dumps(dict(training=training,models=M,quick=quick,practice=practice,cards=cards,papers=papers,groups=list(groups)),ensure_ascii=False,separators=(',',':'))
assert '</script' not in s.lower()
(root/'data.js').write_text('window.SZ='+s+';\n',encoding='utf-8')
