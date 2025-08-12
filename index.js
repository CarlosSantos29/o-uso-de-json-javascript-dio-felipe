let invoice = 
{
    name: "Carlos",
    age: 21,
    products: ["mouse 2xwm", "teclado mecanico", "monitor"],
    productsValues: 
    {
        product0: ["mouse 2xwm", 29.9],
        product1: ["teclado mecanico", 129.9],
        product2: ["monitor", 899.9]
    }
    
}
/*
let name = "Carlos"
let age = 21
let products = ["mouse 2xwm", "teclado mecanico", "monitor"]
let productsValues = [29.9, 129.9, 899.9]*/

generateInvoice(invoice)
//generateInvoice(name, products, age)

//function generateInvoice(name, products, age)
function generateInvoice(invoice)
{
    console.log(`O comprador '${invoice.name}`)
    //console.log("O comprador é "+name)
    console.log(`A idade é ${invoice.age}`)
    //console.log("A idade é "+age)
    console.log("----------------")
    for(const index in invoice.products)
    {
        const productName = invoice.products[index];
        ///let [productName, productPrice] = invoice.products[index]
        const productInfo = invoice.productsValues['product' + index]; // array [nome, preço]
        productPrice = productInfo[1];
        console.log(`- ${productName}: R$ ${productPrice}`)    
    }
    
    //console.log("O produto é "+products[0])
    //console.log("O valor é "+productsValues[0])
}

/*
console.log(invoice)
console.log(invoice.name)
console.log(invoice.age)
console.log(invoice.products[0])*/
