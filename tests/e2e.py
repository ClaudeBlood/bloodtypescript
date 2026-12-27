# Runs the built command on every case of the given files and compares the exit codes: 0 match, 1 no match.
import json,subprocess,sys,tempfile,os
exe=os.path.abspath(sys.argv[1]); bad=0; n=0; d=tempfile.mkdtemp(); os.chdir(d)
for f in sys.argv[2:]:
    for c in json.load(open(f)):
        open('t.ts','w').write(c['types']); open('d.json','w').write(c['json'])
        r=subprocess.run([exe,'check','d.json','--type','T','--from','t.ts'],capture_output=True,text=True); n+=1
        want=0 if c.get('ours',c['match']) else 1
        if r.returncode!=want: bad+=1; print('WRONG',c['name'],'|',c['types'],'|',c['json'],'| want',want,'got',r.returncode,(r.stdout+r.stderr)[:160],'| tsc:',c.get('why'))
print(n,'cases,',bad,'wrong')
