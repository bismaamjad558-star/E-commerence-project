var ic = document.querySelector(".ic");
var box = document.querySelector(".box");
var shop = document.querySelector(".shop");
var card1 = document.getElementsByClassName("card1");
shop.addEventListener("click", () => {
    box.classList.add("box1");
})
ic.addEventListener("click", () => {
    box.classList.remove("box1");
})
for (var i = 0; i < card1.length; i++) {
    var btn = card1[i];
    btn.addEventListener("click", (e) => {
        var button = e.target;
        var parent = button.parentElement;
        var img1 = parent.getElementsByClassName("img")[0].src;
        var head = parent.getElementsByClassName("head")[0].innerText;
        var price = parent.getElementsByClassName("price")[0].innerText;

        var hw = document.getElementsByClassName("hw")[0];
        var titles = hw.getElementsByClassName("titles");

        // Duplicate check
        for (var j = 0; j < titles.length; j++) {
            if (titles[j].innerText == head) {
                alert("Item already in cart");
                return;
            }
        }
        f1(img1, head, price);
        f2();
    });
}

//add to cart
var f1 = (img1, head, price) => {
    var addi = document.createElement("div");
    addi.classList.add("box2");
    var c = `
                <img class="imgsrc" src="${img1}" alt="">
                <div class="inside">
                    <span class="titles" >${head}</span>
                    <span class="price" >${price}</span>
                    <input class="quantity" type="number" min = 1 value="1">
                </div>
                <i class="bi bi-trash3-fill ic2"></i>
                <div>
            <span class="sp"</span>
        </div>
           `
    addi.innerHTML = c;
    var hw = document.getElementsByClassName("hw")[0];
    hw.append(addi);

    var ic2 = addi.querySelector(".ic2");
    ic2.addEventListener("click", (e) => {
        var del = e.target;
        del.parentElement.remove();
        f2();
    })
}
var f2 = () =>{
    var two = document.getElementsByClassName("box2");
    var sum= 0;
    for(var i = 0; i<two.length; i++)
    {
         var item = two[i];
    var price = item.querySelector(".price").innerText;
    var quantity =item.querySelector(".quantity").value;
     sum = sum+ (price*quantity);
    }
    document.getElementById("tot").innerText="Total="+ sum;

}