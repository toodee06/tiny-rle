f=require('fs');p='/input/';i=f.readdirSync(p)[0]
f.writeFileSync('/output/'+i,(f.readFileSync(p+i)+'').replace(/.*\n/,'').replace(/(.)\1*/g,(m,g)=>m.length+g))