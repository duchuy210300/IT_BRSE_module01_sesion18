let products = [
    { id: 1, name: 'Milk', count: 100 },
    { id: 2, name: 'Orange', count: 100 },
    { id: 3, name: 'Butter', count: 100 },
];
for(let i of products){
    i.expiry = undefined;
};

let indexForId2 = products.findIndex(function(product){
    return product.id === 2;
})
if(indexForId2 !== -1){
    products.splice(indexForId2, 1);
}
let indexForId3 = products.find(function(product){
    return product.id === 3;
});
if(indexForId3){
    indexForId3.count = 0;
}
let key = "Butter";
let indexForkey = products.find(function(product){
    return product.id === key;
});
if(indexForkey){
    console.log(indexForkey);
}else{
    console.log("Không có dữ liệu bạn tìm kiếm")
}
console.log(products)