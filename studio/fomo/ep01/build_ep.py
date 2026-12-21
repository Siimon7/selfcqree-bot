import json,sys,shutil,os
scene,caps,out=sys.argv[1:4]
if os.path.exists(out): shutil.rmtree(out)
shutil.copytree('work',out)
s=open(scene).read().replace('__CAPS__',open(caps).read())
h=open('kit_head.html').read()+'\n'+s
open(out+'/index.html','w').write(h.replace('__SPEC__','{}').replace('__DURATION__','41.000'))
