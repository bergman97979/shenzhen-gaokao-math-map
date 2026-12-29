"""Reproduce exact lists and minimum representative sets from the compiled paper index.
Use Python 3.12 with highspy 1.16.1. No network access is used by the solver.
"""
import re,json,sys
from pathlib import Path
from collections import Counter
from highspy import Highs,HighsModelStatus
root=Path(__file__).resolve().parents[1]
s=json.loads((root/'data.js').read_text().split('=',1)[1].strip()[:-1])
t=s['training'];B=s['models']['byRow']
def new_solver():
 h=Highs()
 h.silent()
 for k,v in [('threads',1),('random_seed',37),('mip_rel_gap',0.),('mip_abs_gap',0.)]:h.setOptionValue(k,v)
 return h
def solve(h,goal):
 h.minimize(goal)
 info=h.getInfo()
 assert h.getModelStatus()==HighsModelStatus.kOptimal
 assert abs(info.objective_function_value-info.mip_dual_bound)<1e-4,(info.objective_function_value,info.mip_dual_bound)
 return round(info.objective_function_value)
def take(h,x):
 return {k for k,v in x.items() if h.val(v)>.5}
def merged(groups):return set().union(*groups)
def run(mode):
 papers=[p for p in s['papers'] if p['complete'] and (p['kind']=='高考真题' if mode=='real' else p['year']>=2023)]
 rows={};src={}
 for p in papers:
  for item in p['items']:
   row=p['id']+':'+item[0]
   if row not in B:continue
   q=p['id']+':'+re.match(r'\d+',item[0])[0]
   src[q]=p;rows.setdefault(q,[]).append((item[0],B[row][0]))
 qs={q:merged(ks for _,ks in rr) for q,rr in rows.items()};first={q:rr[0][1][0] for q,rr in rows.items()}
 exam={q for q,p in src.items() if p['kind']=='高考真题' and p['year']>=2023}
 base=set(t[mode]['base']);extra=set(t[mode]['extra']);univ=base|extra
 dep={k:set(t['derive'][k][0]) for k in extra}
 def close(ids):return ids|merged(dep.get(k,set()) for k in ids)
 def measures(a):
  return [sum(first[q] in a for q in qs),sum(set(rr[0][1])<=a for rr in rows.values()),sum(v<=a for v in qs.values()),sum(first[q] in a for q in exam),sum(qs[q]<=a for q in exam)]
 eligible=[q for q in qs if qs[q]<=univ]
 def minmap(style):
  # Preserving every eligible reference path forces its union, plus prerequisites.
  if style=='start':return close({k for k in first.values() if k in univ})
  if style=='exam':return close(merged(qs[q] for q in exam if q in eligible)|{first[q] for q in exam if first[q] in univ})
  if style=='full':return close(merged(qs[q] for q in eligible)|{k for k in first.values() if k in univ})
  if style=='all':return close(merged(qs.values()))
  h=new_solver()
  x={k:h.addBinary() for k in sorted(univ)}
  for k in sorted(dep):
   for parent in sorted(dep[k]):h.addConstr(x[k]<=x[parent])
  z={q:h.addBinary() for q in eligible}
  for q in eligible:
   for k in sorted(qs[q]):h.addConstr(z[q]<=x[k])
  nb=sum(x[k] for k in sorted(base));ne=sum(x[k] for k in sorted(extra))
  full=sum(z.values());true=sum(z[q] for q in eligible if q in exam)
  starts=sum(x[k] for k in first.values() if k in univ)
  if style=='cost':
   h.addConstr(nb<=20);h.addConstr(ne<=10)
   # Lexicographic whole-question coverage, recent real coverage, first steps, then size.
   for expr in [full,true,starts]:
    val=-solve(h,-expr);h.addConstr(expr==val)
  else:
   h.addConstr(starts==measures(univ)[0])
   h.addConstr(full>=(32 if mode=='prep' else 147))
   h.addConstr(true==measures(univ)[4])
   for q in sorted(exam):
    if first[q] in univ:h.addConstr(x[first[q]]==1)
  n=solve(h,nb+ne);h.addConstr(nb+ne==n)
  # Tie-break on coverage then number of basics.
  solve(h,nb-100*full)
  m=take(h,x);assert len(m)==n and m==close(m)
  return m
 def reps(target,onlyclean=False):
  # Universe of required labels is explicit. An uncovered prerequisite is never inferred.
  available=[q for q,v in qs.items() if v&target and (not onlyclean or v<=target)]
  attainable=merged(qs[q] for q in available)&target
  h=new_solver();x={q:h.addBinary() for q in available}
  for k in sorted(attainable):h.addConstr(sum(x[q] for q in available if k in qs[q])>=1)
  n=solve(h,sum(x.values()))
  h.addConstr(sum(x.values())==n)
  # At equal size, prefer self-contained tasks, then recent real papers and shorter routes.
  def cost(q):
   return 100000*len(qs[q]-target)+1000*(q not in exam)+20*(2026-src[q]['year'])+len(rows[q])
  solve(h,sum(cost(q)*x[q] for q in available))
  chosen=take(h,x)
  assert len(chosen)==n and (merged(qs[q] for q in chosen)&target)==attainable
  # Put new material in prerequisite order where possible. Order does not change the minimum.
  covered=set();ordered=[]
  while chosen:
   def rank(q):
    inc=(qs[q]&target)-covered
    need=merged(dep.get(k,set()) for k in inc)-covered-qs[q]
    return (len(need),len(qs[q]-target),-len(inc),cost(q),q)
   q=min(chosen,key=rank);ordered.append(q);chosen.remove(q);covered.update(qs[q]&target)
  return {'list':ordered,'bound':n,'missing':sorted(target-attainable)}
 out={}
 for style in ['start','exam','cost','balance','full','all']:
  m=minmap(style);assert m==close(m)
  direct=[k for k in t[mode]['base'] if k in m]+sorted(m-univ)
  derives=[k for k in t[mode]['extra'] if k in m]
  sol={'base':direct,'via':derives,'metrics':measures(m),'practice':reps(m),'clean':reps(m,True)}
  out[style]=sol
  print(mode,style,len(direct),len(derives),sol['metrics'],'practice',sol['practice']['bound'],sol['practice']['missing'],'clean',sol['clean']['bound'],sol['clean']['missing'],'bundled',sum(bool(qs[q]-m) for q in sol['practice']['list']),flush=True)
 return out
dest=root/'data/shortlists.json'
result={k:run(k) for k in ['prep','real']}
dest.write_text(json.dumps(result,ensure_ascii=False,indent=1)+'\n')
