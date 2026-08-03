// ===============================
// GET RECEIPT DATA
// ===============================

let receiptData = JSON.parse(localStorage.getItem("receiptData"));



const peso = (number) => {

    return "₱" + Number(number).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

};




// ===============================
// DISPLAY CUSTOMER ORDERS
// ===============================

let receiptItems = document.getElementById("receiptItems");



if (receiptData) {


    receiptData.items.forEach(item => {


        let itemTotal = item.product_price * item.quantity;



        receiptItems.innerHTML += `

        <tr>

            <td>
                ${item.product_name}
            </td>


            <td align="center">
                ${item.quantity}
            </td>


            <td align="right">
                ${peso(itemTotal)}
            </td>


        </tr>

    `;


    });





    // ===============================
    // DISPLAY TOTALS
    // ===============================


    document.getElementById("receiptSubtotal").innerHTML =
        peso(receiptData.subtotal);



    document.getElementById("receiptDiscount").innerHTML =
        peso(receiptData.discount);



    document.getElementById("receiptTotal").innerHTML =
        peso(receiptData.total_amount);




    // ===============================
    // PAYMENT AND CHANGE
    // ===============================


    document.getElementById("receiptPaid").innerHTML =
        peso(receiptData.payment);



    document.getElementById("receiptChange").innerHTML =
        peso(receiptData.change);




    // ===============================
    // CUSTOMER INFO
    // ===============================


    document.getElementById("customerName").innerHTML =
        receiptData.customer_name;



    document.getElementById("transactionID").innerHTML =
        receiptData.transaction_id;



    // ===============================
    // DATE AND TIME
    // ===============================


    let date = new Date(receiptData.date);



    document.getElementById("receiptDate").innerHTML =
        date.toLocaleDateString();



    document.getElementById("receiptTime").innerHTML =
        date.toLocaleTimeString();



}