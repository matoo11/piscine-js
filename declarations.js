export const escapeStr = "`\\/, \"'";
export const arr=Object.freeze([4,'2']);
const obj=Object.freeze({
str:"matooq",
 num:1,
bool:true,
undef:undefined
});
console.log(obj)
const nested =Object.freeze( {
    arr: Object.freeze([4, undefined, '2']), 
    obj:Object.freeze( {
      str: "matooq", 
      num: 1,             
      bool: true          
    })
  });
console.log(nested)