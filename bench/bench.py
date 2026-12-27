# Alternating runs of the same check on the same file: wall seconds, median and range.
import subprocess,time,statistics,sys
C={'bloodtype':['../m/bloodtype','check','users.jsonl','--type','User','--from','types.ts'],'bloodtype, one core':['../m/bloodtype','check','users.jsonl','--type','User','--from','types.ts','--single-thread'],
'typia':['node','js/typia.mjs','users.jsonl'],'Ajv':['node','js/ajv.mjs','users.jsonl'],'hand-written in Node':['node','parse.mjs']}
T={k:[] for k in C}
for r in range(9):
    for k,c in C.items():
        t=time.perf_counter(); p=subprocess.run(c,capture_output=True,text=True); T[k].append(time.perf_counter()-t)
        o=p.stdout.strip().split('\n')[-1]
        if '392803' not in o or ' 2' not in o: sys.exit(k+': '+p.stdout[-300:]+p.stderr[-500:])
for k,v in T.items(): print(f'{k:22} {statistics.median(v):.3f} s  ({min(v):.3f}-{max(v):.3f})')
