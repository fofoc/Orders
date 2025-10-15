let orderValue=150;
let isPrimeMember= true;
let isHeavyItem= false;
while(isHeavyItem!=true){
if(orderValue>=200){
    console.log("مؤهل للشحن المجاني");
}
else if(orderValue>=100 && isPrimeMember==true){
    console.log("مؤهل للشحن المجاني عضو مميز");
}
else{
    console.log("العميل غير مؤهل للشحن المجاني يجب أن تكون القيمة >= 100 او <=200")
}
}