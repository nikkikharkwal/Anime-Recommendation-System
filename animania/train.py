"""Build sparse item cosine similarities from the Cooper Union rating.csv ZIP."""
from collections import defaultdict, Counter
from itertools import combinations
import json,sys,zipfile,math
ids={a['id'] for a in json.load(open('catalog.json'))}
users=defaultdict(set)
with zipfile.ZipFile(sys.argv[1]).open('rating.csv') as rows:
 next(rows)
 for row in rows:
  u,i,r=row.split(b',')
  if int(i) in ids and int(r)>=8: users[u].add(int(i))
def train(groups):
 counts,pairs=Counter(),Counter()
 for items in groups:
  counts.update(items)
  pairs.update(combinations(sorted(items),2))
 return {f'{i}-{j}':round(n/math.sqrt(counts[i]*counts[j]),6) for (i,j),n in sorted(pairs.items()) if n>=10}
test={u:s for u,s in users.items() if int(u)%5==0 and len(s)>=3}
model=train(s for u,s in users.items() if u not in test)
freq=Counter(i for u,s in users.items() if u not in test for i in s)
popular=sorted(ids,key=lambda i:(-freq[i],i))
hits=base=0
for u,s in test.items():
 target=sorted(s)[int(u)%len(s)]
 seen=s-{target}
 choices=ids-seen
 def score(i):return sum(model.get(f'{min(i,j)}-{max(i,j)}',0) for j in sorted(seen))
 hits+=target in sorted(choices,key=lambda i:(-score(i),i))[:10]
 base+=target in [i for i in popular if i in choices][:10]
print('Held-out users',len(test),'Recall@10',hits/len(test),'Precision@10',hits/len(test)/10,'Popularity recall',base/len(test))
json.dump(train(users.values()),open('pairs.json','w'),indent=1)
