# what is ts
- ts stands for typescripts.
- We can say typescript is superset or advanced veriosn of js. 
- We can define data type through the variables which is very helpful for dev.
- Only defined data typed value will be acceptable.

# tools required to run ts
1. node
2. ts compiler

# Installation of ts
- Globally: ``` npm install -g typescript```
- Within a project: `` npm install typescript --save-dev ``

# how can compile and run ts code
``note: tsc stands for type script compiler``
- npx tsc ``<file name>``

``After compilation, it'll generate .js file ``

But we need to run above command again & again so we need to use ``--watch`` flag to compile automatically on each change.


``Datatypes in ts``
1. Primitive - It is prefefined datatypes
 - number i.e. 1,2,3,4,5
 - string i.e. 'name'
 - boolean i.e. true, false
 - null i.e. ""
 - undefined i.e. 'value can be define'
 - bigint i.e. 11111111
 - 