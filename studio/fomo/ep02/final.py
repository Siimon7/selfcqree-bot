import sys; sys.path.insert(0,'/home/claude/vo2')
from prep import *; from run1 import m; import json
tighten('algenib.wav','ep02_vo.wav',maxgap=.16,tempo=1.13)
w=m('ep02_vo'); json.dump(w,open('ep02_words.json','w')); print(sf.info('ep02_vo.wav').duration)
print(' '.join(f'{a}@{b}' for a,b in w))
