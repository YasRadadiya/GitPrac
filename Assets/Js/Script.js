
 const message = document.getElementById("message");
 async function fetch_data_async(){
    try{
    message.innerHTML = "Loading...";   
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
    message.innerHTML = "";
    return data;
    }
    catch(error){
        console.error(error);
    }
}
let result;
 async function load_data_async (){
    result = await fetch_data_async();
    let i=1;
    result.forEach(element => {
           let text = document.getElementById(`pro-image${i}`); 
           text.setAttribute("src",element.image);
           let protitle = document.getElementById(`pro-title${i}`);
           protitle.innerHTML = element.title;
           let proprice = document.getElementById(`pro-price${i}`);
           proprice.innerHTML = `$${element.price}`;
           let procategory = document.getElementById(`pro-cat${i}`);
           procategory.innerHTML = element.category;
           let prodes = document.getElementById(`pro-des${i}`);
           prodes.innerHTML = element.description.slice(0,80);
           if(element.price>100)
           {
            proprice.style.fontSize = "18px";
            proprice.style.color = "blue";
           }
           i++;       
    });
}
document.getElementById("async").addEventListener("click",load_data_async);


function fetch_data_promise() {
    message.innerHTML = "Loading..."; 
    return fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        
        .catch(error => {
            console.error(error);
        });
}
function load_data_promise() {
    fetch_data_promise().then(result => {
        message.innerHTML = "";
        let i = 1;
        result.forEach(element => {
            document.getElementById(`pro-image${i}`).src = element.image;
            document.getElementById(`pro-title${i}`).innerHTML = element.title;
            document.getElementById(`pro-price${i}`).innerHTML = `$${element.price}`;
            document.getElementById(`pro-cat${i}`).innerHTML = element.category;
            document.getElementById(`pro-des${i}`).innerHTML = element.description.slice(0,80);
            if (element.price > 100) {
            document.getElementById(`pro-price${i}`).style.color = "blue";
            document.getElementById(`pro-price${i}`).style.fontSize = "18px";
            }

            
            i++;
        });
    });
}
document.getElementById("promise").addEventListener("click",load_data_promise);

function displayProducts(data) {
    let i = 1;

    data.forEach(element => {
        document.getElementById(`pro-image${i}`).src = element.image;
        document.getElementById(`pro-title${i}`).innerHTML = element.title;
        document.getElementById(`pro-price${i}`).innerHTML = `$${element.price}`;
        document.getElementById(`pro-cat${i}`).innerHTML = element.category;
        document.getElementById(`pro-des${i}`).innerHTML = element.description.slice(0, 80);

        if (element.price > 100) {
            document.getElementById(`pro-price${i}`).style.color = "blue";
            document.getElementById(`pro-price${i}`).style.fontSize = "18px";
        }
        else{
            document.getElementById(`pro-price${i}`).style.color = "cornflowerblue";
            document.getElementById(`pro-price${i}`).style.fontSize = "15px";
        }

        i++;
    });
}

const input = document.getElementById("input");


document.getElementById("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const filteredProducts = result.filter(element =>
        element.category.includes(input.value)
    );
    displayProducts(filteredProducts);
});


