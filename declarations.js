export const escapeStr = "`\\/, \"'";
export const arr=[4,'2'];
const obj={
str:"matooq",
 num:1,
bool:true,
undef:undefined
};
Object.freeze(obj);
console.log(obj)
const nested = {
    arr: [4, undefined, '2'], 
    obj: {
      str: "matooq", 
      num: 1,             
      bool: true          
    }
  };
Object.freeze(nested);
console.log(nested)