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
            assert not re.search(r'[0-9a-zA-Z)）]\^\(',steps), (cid,'use superscripts for powers')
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


# Validate compact plans against exact paper IDs, dependencies and the concrete solutions.
shortlists=json.loads((data/'shortlists.json').read_text('utf8'))
compact=json.loads((data/'decisions.json').read_text('utf8'))
leaf_paths=[]
def walk_choices(node,depth=0):
    if isinstance(node,str):
        assert node in M['defs'] and 2<=depth<=4,(node,depth)
        leaf_paths.append(node)
        return
    assert node['q'] and 2<=len(node['opts'])<=5
    for prompt,target in node['opts']:
        assert prompt and target
        walk_choices(target,depth+1)
for tree in compact['trees'].values():walk_choices(tree)
assert set(leaf_paths)==compact['cards'].keys()==M['defs'].keys()
assert all(len(v)==4 and all(v) for v in compact['cards'].values())
assert sorted(k for r in compact['moves'] for k in r[-1].split())==sorted(M['defs'])
assert set(k for r in compact['checks'] for k in r[-1].split())<=M['defs'].keys()
focus=shortlists['prep']['balance']['practice']['list']
assert len(focus)==12 and set(focus)==compact['fresh'].keys()==compact['routes'].keys()
for k,q in compact['fresh'].items():
    assert q['stem'] and len(q['parts'])>=2
    assert {v for part in q['parts'] for v in part[1].split()}==set(sum(byq[k],[])),k
    assert all(len(p)==4 and all(p) for p in q['parts'])
# Independently exclude any set cover with fewer questions, using only the standard library.
from functools import lru_cache
def smaller_possible(marks,sets,limit):
    if not marks:return limit>=0
    keys={k:1<<i for i,k in enumerate(sorted(marks))}
    masks={sum(keys[k] for k in marks & s) for s in sets}
    masks=sorted(masks-{0},key=lambda x:(-bin(x).count('1'),x))
    full=sum(keys.values())
    @lru_cache(None)
    def dfs(left,budget):
        if not left:return True
        if budget<=0:return False
        candidates=sorted({i&left for i in masks}-{0},key=lambda i:(-bin(i).count('1'),i))
        if not candidates or budget*bin(candidates[0]).count('1')<bin(left).count('1'):return False
        trim=[]
        for i in candidates:
            if all(i&v!=i for v in trim):trim.append(i)
        bybit=[[i for i in trim if i&bit] for bit in keys.values() if left&bit]
        bybit.sort(key=len)
        unavailable=set()
        bound=0
        for hit in bybit:
            if unavailable.isdisjoint(hit):
                bound+=1
                if bound>budget:return False
                unavailable.update(hit)
        return any(dfs(left^v,budget-1) for v in bybit[0])
    return dfs(full,limit)
for mode,plans in shortlists.items():
    group=qset(mode=='real')
    recent={p['id'] for p in papers if p['year']>=2023 and p['kind']=='高考真题'};truth={k for k in group if k.split(':')[0] in recent}
    assert len(truth)==21
    allsets={k:set(sum(x,[])) for k,x in group.items()}
    fullset=set(training[mode]['base']+training[mode]['extra'])
    for goal,plan in plans.items():
        main=set(plan['base']);extra=set(plan['via']);ms=main|extra
        assert len(ms)==len(plan['base'])+len(plan['via'])
        assert all(set(training['derive'][k][0])<=main for k in extra)
        assert (goal=='all' or ms<=fullset) and ms<=set.union(*allsets.values())
        stats=measure(ms,group)
        assert plan['metrics']==stats[:3]+measure(ms,{k:group[k] for k in truth})[:3:2],(goal,plan['metrics'],stats)
        for key in ['practice','clean']:
            sol=plan[key];short=sol['list']
            allowed={k:x for k,x in allsets.items() if key!='clean' or x<=ms}
            eligible=ms & set.union(*allowed.values())
            assert len(set(short))==len(short)==sol['bound'] and set(short)<=allowed.keys()
            assert ms-eligible==set(sol['missing']) and eligible<=set.union(*(allowed[k] for k in short))
            assert not smaller_possible(eligible,list(allowed.values()),sol['bound']-1),(mode,goal,key)
    print(mode,'六档代表题下界核验通过')
print('决策树',len(leaf_paths),'条路径',len(compact['cards']),'道小题','迁移练习',len(focus),'道',sum(len(q['parts']) for q in compact['fresh'].values()),'问')


# A second proof of the minimum for the two default plans, independent of the solver.
for mode,plans in shortlists.items():
    history=mode=='real'
    sample=qset(history)
    original=set(training[mode]['base']+training[mode]['extra'])
    recent={p['id'] for p in papers if p['kind']=='高考真题' and p['year']>=2023}
    required={q[0][0] for q in sample.values() if q[0][0] in original}
    for key,parts in sample.items():
        labels=set(sum(parts,[]))
        if key.split(':')[0] in recent and labels<=original:
            required.update(labels)
    for k in list(required):
        if k in training[mode]['extra']:
            required.update(training['derive'][k][0])
    def chosen(name):
        return set(plans[name]['base']+plans[name]['via'])
    assert required==chosen('start')|chosen('exam')
    assert required|{'N08'}==chosen('balance') and 'N08' not in required and 'N04' in required
    count=measure(required,sample)[2]
    minimum=147 if history else 32
    total=plans['balance']['metrics'][2]
    assert count<minimum<=total
    assert (len(required),count,total)==((43,144,151) if history else (35,30,32))
    print(mode, '独立验证必选项',len(required),'项，覆盖',count,'题，加入 N08 后',total,'题')
assert all(len(row)==6 and all(row) for row in compact['routes'].values())
assert sum(len(q['parts']) for q in compact['fresh'].values())==30
assert sum(q.split(':')[0] in recent for q in focus)==9


students=json.loads((data/'students.json').read_text('utf8'))
lesson_ids=[v for _,items in students['order'] for v in items.split()]
assert set(lesson_ids)==students['small'].keys()==compact['cards'].keys()
assert len(lesson_ids)==len(set(lesson_ids))
for name,*prompts in students['small'].values():
    assert name and len(prompts)==2 and all(len(z)==5 and z[1]!=z[2] and all(z) for z in prompts)
assert sorted(k for k,_ in students['big'])==sorted(compact['fresh'])
print('学生练习',len(lesson_ids),'题',len(lesson_ids)*2,'步','大题',len(students['big']))
# Match each paper and every indexed sub-question to its own worked entry.
review=json.loads((data/'review.json').read_text(encoding='utf8'))
official={p['id']+':'+r[0] for p in genuine for r in p['items']}
assert review['tips'].keys()==official-large.keys()
review['tips'].update({key:M['byRow'][key][1] for key in official & large.keys()})
review['tips']=dict(sorted(review['tips'].items()))
assert len(official)==1114 and official==review['tips'].keys()
assert sum(len({re.match(r'\d+',r[0])[0] for r in p['items']}) for p in genuine)==883
assert len(official & large.keys())==486
for rid,tip in review['tips'].items():
    assert len(tip.strip())>=8,rid
members=[k for family,*_ in review['methods'] for k in family]
assert len(set(members))==len(members) and set(members)<=ids
assert {c['id'] for c in cards if not c['legacy']}<=set(members)
assert all(len(m)==6 and all(m) for m in review['methods'])
assert all(len(m)==6 and all(m) and len(m[3])>=2 for m in review['extra'].values())
assert ids.isdisjoint(review['extra'])
referenced=set()
for unit,level,aim,outcome,entries in review['course']:
    assert all([unit,level,aim,outcome,entries])
    referenced.update(entries)
assert review['extra'].keys()<=referenced<=ids|review['extra'].keys()
print('原卷提示',len(official),'课标及拓展分支',len(review['course']),'补充练习',len(review['extra']),'合并后方法',len(review['methods']))

# Check the paper IDs, exact order of sub-questions and short practice links.
guide=json.loads((data/'path.json').read_text(encoding='utf8'))
worked=json.loads((data/'worked.json').read_text(encoding='utf8'))
recent_index={}
for p in genuine:
    if p['year']<2021:continue
    for row in p['items']:
        no=re.match(r'\d+',row[0])[0]
        recent_index.setdefault(p['id']+':'+no,[]).append(row[0])
assert len(recent_index)==123
assert set(worked)==set(recent_index),set(worked)^set(recent_index)
for key,q in worked.items():
    assert q['title'] and q['given'] and [v['no'] for v in q['parts']]==recent_index[key],key
    multi=int(key[1:3])<24
    choose=int(key.split(':')[1])<=(12 if multi else 11)
    assert len(q.get('options',[]))==(4 if choose else 0),key
    for v in q['parts']:
        assert all(v.get(k) for k in ['ask','signal','first','lines','answer','check']) and len(v['lines'])>=2,(key,v['no'])
    if len(q['parts'])==1:
        assert q['parts'][0]['first']==q['parts'][0]['lines'][0],key
    if choose:
        a=re.match(r'[A-D]+',q['parts'][0]['answer'])[0]
        assert a==''.join(sorted(set(a))) and (len(a)==1)==(int(key.split(':')[1])<=8),key
assert sum(len(q['parts']) for q in worked.values())==166
assert sum(len(q['parts'])>1 for q in worked.values())==33
entries=[m for g in guide['groups'] for m in g['lessons']]
assert len(guide['groups'])==6 and len(entries)==18
for m in entries:
    assert len(m['pair'])==2 and all(v['q'] and v['steps'] and v['a'] for v in m['pair'])
    for ref in m['refs']:
        key,part=ref.split('.')
        assert key in recent_index and 1<=int(part)<=len(recent_index[key]),ref
target=[r['refs'][0].split('.')[0] for r in entries]+[r[0] for r in guide['hard']]
assert len(set(target))==len(target)==25 and set(target)<=set(recent_index)
assert sum(len(worked[k]['parts'])>1 for k in target)==24
print('大题路线',len(entries),'题型',len(target),'例题','真题详解',len(worked),'题',sum(len(r['parts']) for r in worked.values()),'条')



# Content checks for the step-by-step guidance, writing tests and city papers.
coach=json.loads((data/'coach.json').read_text(encoding='utf8'))
large={k for k,q in worked.items() if len(q['parts'])>1}
required={k+'.'+str(i+1):p for k in large for i,p in enumerate(worked[k]['parts'])}
assert set(coach['hinges'])==set(required)
for k,notes in coach['hinges'].items():
    assert len(notes['route'])==3 and len(notes['check'])>=2 and notes['why']
    assert all(1<=int(no)<=len(required[k]['lines']) and reason for no,reason in notes['why'].items()),k
for k in ['bridges','transfer','delayed']:
    assert len(coach[k])==18
    for entry in coach[k]:
        assert entry['q'] and len(entry['lines'])>=3 and entry['check']
        if k=='bridges':
            assert len(entry['choices'])==len(entry['reasons'])==len(set(entry['choices']))==3
        else:
            assert len(entry['check'])>=2 and re.fullmatch(r'-?\d+(/\d+)?',entry['a'])
            assert not entry['a'].endswith('/0')
assert len({q['q'] for t in ('bridges','transfer','delayed') for q in coach[t]})==54
assert len(coach['shared'])==6
for t in coach['shared']:
    assert len(t['cases'])==3 and all(1<=a<=18 for a in t['methods'])
    for ref in t['cases']:
        k,i=ref['ref'].split('.')
        assert k in worked and 1<=int(i)<=len(worked[k]['parts'])
smalls=[k for group in coach['short'] for branch in group['nodes'] for k in branch['keys']]
assert len(smalls)==90 and set(smalls)==set(worked)-large
cityrows={}
for p in papers:
    if p['id'] not in ['s241','s242','s251','s252','s261']:continue
    for row in p['items']:
        no=re.match(r'\d+',row[0])[0]
        if int(no)<15:continue
        cityrows.setdefault(p['id']+':'+no,[]).append(row[0])
assert len(cityrows)==25 and len(coach['gaps'])==8 and set(coach['gaps'])<=set(cityrows)
assert set(coach['city'])==set(cityrows)
for k,q in coach['city'].items():
    assert k not in worked and q['given'] and q['title']
    assert [v['no'] for v in q['parts']]==cityrows[k],k
    for v in q['parts']:
        assert v['first']==v['lines'][0] and len(v['lines'])>=2 and v['answer'] and v['check'] and v['ask'] and v['signal'],k
# Limit this check to labels on the teacher's reference paths. It does not
# estimate a student's ability to solve a problem or the time they will take.
tags={k:set().union(*(set(M['byRow'][k.split(':')[0]+':'+p['no']][0]) for p in worked[k]['parts'])) for k in large}
tierkeys=[row[0] for row in coach['tiers']]
assert len(tierkeys)==len(set(tierkeys))==22 and set(tierkeys)<large
fullset=set().union(*tags.values())
assert len(fullset)==53 and set().union(*(tags[k] for k in tierkeys))==fullset
from itertools import combinations
fixed={k for k in large if set().union(*(tags[q] for q in large-{k}))!=fullset}
unseen=fullset-set().union(*(tags[k] for k in fixed))
usable={q for q in large-fixed if tags[q]&unseen}
assert len(fixed)==17 and len(usable)>=4
assert not any(unseen<=set().union(*(tags[k] for k in xs)) for xs in combinations(sorted(usable),21-len(fixed)))
print('逐行提示',sum(len(e['why']) for e in coach['hinges'].values()),'选填导图',len(smalls),'深圳大题',len(cityrows),'参考路线标签',len(fullset),'最少整题',len(tierkeys))


focus=json.loads((data/'focus.json').read_text(encoding='utf8'))
atlas=focus['atlas']
assert len(atlas)==7 and all(len(g['items'])==4 for g in atlas)
twigs=[x for g in atlas for x in g['items']]
assert [x['id'] for x in twigs]==list(range(1,29))
assert sorted(x['lesson'] for x in twigs if x['lesson'])==list(range(1,19))
for item in twigs:
    assert item['refs'] and item['sample']['steps'] and re.fullmatch(r'-?\d+(/\d+)?',item['sample']['a'])
    for r in item['refs']:
        k,i=r.split('.')
        assert k in worked and 0<int(i)<=len(worked[k]['parts'])
refs=[r for t in twigs for r in t['refs']]
assert len(refs)==len(set(refs))==80 and set(required)<=set(refs)
tests={**required,**{k+'.'+str(i+1):v for k,q in coach['city'].items() for i,v in enumerate(q['parts'])}}
assert set(focus['probes'])==set(tests)
assert set(focus['fast'])==set(smalls)
for r,exercise in focus['probes'].items():
    assert 0<exercise['line']<=len(tests[r]['lines']) and exercise['ask'] and exercise['pen'],r
    assert len(exercise['picks'])==len(set(exercise['picks']))==len(exercise['why'])==3
    assert all(exercise['picks']+exercise['why'])
for k,note in focus['fast'].items():
    assert note['trap'] and note['fast'] and len(note['options'])==len(worked[k].get('options',[])),k
    assert all(note['options'])
print('导图',len(atlas),len(twigs),'关键步',len(focus['probes']),'选择填空精讲',len(focus['fast']),'逐项说明',sum(len(a['options']) for a in focus['fast'].values()))

assert set(focus['revisit'])=={str(i)for i in range(1,29)}
assert len(set(x['q']for x in focus['revisit'].values()))==28
for k,x in focus['revisit'].items():
    assert x['why'] and x['answer'] and x['mistake'] and len(x['lines'])>=4 and all(x['lines']) and len(x['check'])>=2 and all(x['check']),k
print('隔天复测卷面题',len(focus['revisit']))
assert set(focus['hard'])==set(q[0] for q in guide['hard'])
for k,x in focus['hard'].items():
    assert x['given'] and x['title'] and x['transfer'] and len(x['parts'])==3,k
    assert all(p['ask'] and p['why'] and p['answer'] and p['check'] and len(p['lines'])>=3 for p in x['parts']),k

compass=json.loads((data/'compass.json').read_text(encoding='utf8'))
bulk=compass['sets']
additional=compass['extra']
assert len(additional)==16 and not set(additional)&ids
assert set(bulk)=={c['topic']for c in cards if c['g']!=8}
listed=[t for ms in bulk.values()for m in ms for t in m[3].split()]
assert len(set(listed))==len(listed)
assert set(listed)==set(additional)|{c['id']for c in cards if c['g']!=8}
for top,ms in bulk.items():
    assert all(len(m)==4 and all(m)for m in ms)
    assert set(t for m in ms for t in m[3].split() if t not in additional)=={c['id']for c in cards if c['topic']==top}
tri=compass['examples']
assert len(tri)==70 and set(tri)=={k for name,ms in bulk.items()if topicindex[name]==2 for m in ms for k in m[3].split()}
for item in tri.values():
    assert all(item[x]for x in ('q','idea','eq','action','answer','trap'))and len(item['lines'])>=3 and all(item['lines'])
assert set(compass['transfer'])==set(tri)
assert len(set(c['q'] for c in compass['transfer'].values())) == len(tri)
for cid,v in compass['transfer'].items():
    assert v['q'] != tri[cid]['q'] and all(v[x] for x in ('q','same','answer','trap')) and len(v['lines'])>=2 and all(v['lines']),cid
print('全科分图',len(bulk),'解法组',sum(map(len,bulk.values())),'主图考法',len(listed),'三角例题',len(tri))
writing=json.loads((data/'writing.json').read_text(encoding='utf8'))
assert set(writing['choices'])==set(listed)-set(tri)
for card in cards:
    key=card['id']
    if key in writing['choices']:
        choices=writing['choices'][key]
        assert len(choices)==len(card['methods']) and all(choices),key
assert set(writing['trig'])==set(tri)
for key,item in writing['trig'].items():
    assert all(item[v] for v in ('main','use','start','checks','others')),key
    for other in item['others']:
        assert all(other[v] for v in ('alt','when','lines','guard'))and len(other['lines'])>=2,key
expected={k+'.'+str(i+1) for k,x in {**worked,**coach['city']}.items() if len(x['parts'])>1 for i in range(len(x['parts']))}
assert len(expected)==134 and set(writing['proofs'])==expected
all_units={k+'.'+str(i+1) for k,q in {**worked,**coach['city']}.items() for i in range(len(q['parts']))}
assert len(all_units)==224 and set(writing['paths'])==all_units
for code,(cue,hrefs) in writing['paths'].items():
    assert cue and hrefs
    for href in hrefs:
        tag,pick=href.split('/')
        assert tag in listed
        if pick.startswith('turn'):
            assert 1<=int(pick[4:])<=len(writing['turns'][tag]),href
        else:
            assert pick.startswith('method')
            available=len(writing['choices'][tag]) if tag not in tri else 1+len(writing['trig'][tag]['others'])
            assert 1<=int(pick[6:])<=available,href
for key,item in writing['proofs'].items():
    assert all(item[v] for v in ('main','use','alt','when','lines','start','guard','checks')),key
    assert min(len(item['checks']),len(item['lines']))>=2 and all(item['lines']) and all(item['checks']),key
for card_id,changes in writing['turns'].items():
    assert card_id in listed
    for change in changes:
        assert change['condition'] and change['name'] and len(change['steps'])==3 and all(change['steps'])
assert len(writing['grades'])==34 and sum(map(len,writing['grades'].values()))==164
for pid,(marks,url) in writing['points'].items():
    assert sum(marks)==(70 if pid<'n24' else 77) and url.startswith('https://')
    assert len(marks)==sum(1 for k,x in {**worked,**coach['city']}.items() if k.startswith(pid+':') and len(x['parts'])>1)
    if pid.startswith('s'):
        for no,total in enumerate(marks,15):
            code=pid+':'+str(no)
            checkpoint=0
            for i,_ in enumerate(coach['city'][code]['parts'],1):
                rows=writing['grades'][code+'.'+str(i)]
                for cumulative,tip,page in rows:
                    assert checkpoint<cumulative<=total and tip and page>0,(code,checkpoint,cumulative)
                    checkpoint=cumulative
            assert checkpoint==total,code
print('答卷备选',len(expected),'主图写法',sum(map(len,writing['choices'].values()))+sum(1+len(t['others']) for t in writing['trig'].values()))
s=json.dumps(dict(writing=writing,compass=compass,focus=focus,coach=coach,worked=worked,guide=guide,review=review,students=students,shortlists=shortlists,compact=compact,training=training,models=M,quick=quick,practice=practice,cards=cards,papers=papers,groups=list(groups)),ensure_ascii=False,separators=(',',':'))
assert '</script' not in s.lower()
(root/'data.js').write_text('window.SZ='+s+';\n',encoding='utf-8')
